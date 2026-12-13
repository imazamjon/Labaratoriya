import { strict as assert } from 'node:assert';
import { generateKeyPairSync } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { createRequire } from 'node:module';
const root = process.argv[2];
const require = createRequire(join(root, 'server/package.json'));
const { build } = require('esbuild');
const { outputFiles } = await build({ stdin: { contents: "export * from './playBilling'; export { publicSmsStatus } from './auth'; export { signJwt } from './jwt'; export { myPurchases } from './payments';", resolveDir: join(root, 'server/src') }, bundle: true, write: false, format: 'esm' });
writeFileSync(new URL('./smoke-bundle.mjs', import.meta.url), outputFiles[0].text);
const { playCatalog, publicSmsStatus, signJwt, verifyPlayPurchase, myPurchases } = await import('./smoke-bundle.mjs');
const db = new DatabaseSync(':memory:');
for (const f of ['0001_init.sql','0002_content_b2b.sql','0003_payments.sql','0004_firebase_auth.sql','0005_english_cards_01_50.sql','0006_play_billing.sql']) db.exec(readFileSync(join(root,'server/migrations',f),'utf8'));
db.exec("INSERT INTO users (id,phone,name,avatar,code,created_at) VALUES ('alice','+998911111111','Alice','blue','AAAAAA',1), ('bob','+998922222222','Bob','blue','BBBBBB',1); INSERT OR IGNORE INTO content_languages(code,name,short,label,ord) VALUES ('en','English','EN','English',1);");
db.exec("INSERT INTO content_stages (id,lang,ord,title,free,price,created_at,updated_at) VALUES ('stage-a','en',100,'Paid',0,1000,1,1), ('stage-b','en',101,'Free',1,0,1,1);");
const env = {
  ENVIRONMENT: 'production',
  JWT_SECRET:'local-payment-smoke-test',
  PLAY_BILLING_PRODUCTS: '{"test_paid":"stage-a","test_free":"stage-b"}',
  PLAY_BILLING_SERVICE_ACCOUNT: JSON.stringify({
    client_email:'test@example.invalid',
    private_key:generateKeyPairSync('rsa',{modulusLength:2048,privateKeyEncoding:{type:'pkcs8',format:'pem'},publicKeyEncoding:{type:'spki',format:'pem'}}).privateKey
  }),
  DB: {
    prepare(sql) {
      function bind(...values) {
        const args = [];
        const statement = db.prepare(sql.replace(/\?(\d+)/g, (_, i) => { args.push(values[Number(i)-1]); return '?'; }));
        return { first: async () => statement.get(...args) ?? null, all: async () => ({results:statement.all(...args)}), run: async () => statement.run(...args) };
      }
      return { bind, all: () => bind().all() };
    },
  },
};
async function ctx(user, body) {
  const auth=await signJwt({sub:user,phone:'+998911111111'}, env.JWT_SECRET);
  return {env,req:new Request('https://app.example.invalid/action',{method:body?'POST':'GET',headers:{Authorization:'Bearer '+auth},body:body? JSON.stringify(body):undefined})};
}
assert.deepEqual(await (await publicSmsStatus({env})).json(),{available:false});
assert.deepEqual(await (await publicSmsStatus({env:{...env,ESKIZ_EMAIL:'test@example.invalid',ESKIZ_PASSWORD:'mock'}})).json(),{available:true});
const {accountId,products}=await (await playCatalog(await ctx('alice'))).json();
assert.deepEqual(products,[{id:'test_paid',item:'stage-a'}]);
let state=2, acknowledged=0, rejectAck=false;
globalThis.fetch = async (url, options) => {
  if (String(url)==='https://oauth2.googleapis.com/token') return Response.json({access_token:'mock',expires_in:3600});
  assert.match(url,/\/test_paid\/tokens\/tok(?:[:]|$)/);
  if (options.method==='POST') {
    assert.equal(db.prepare("select user_id from play_purchases where token='tok'").get().user_id,'alice');
    if (rejectAck) return new Response(null,{status:503});
    acknowledged++;
    return new Response(null,{status:204});
  }
  return Response.json({purchaseState:state,consumptionState:0,acknowledgementState:acknowledged?1:0,obfuscatedExternalAccountId:accountId,productId:'test_paid'});
};
const verify = async (user) => (await verifyPlayPurchase(await ctx(user,{productId:'test_paid',purchaseToken:'tok'}))).json();
const owned = async (user) => (await myPurchases(await ctx(user))).json();
assert.deepEqual(await verify('alice'),{state:'pending'});
assert.deepEqual(await owned('alice'),{items:[]});
await assert.rejects(verify('bob'),{status:409});
state=0;
rejectAck=true;
await assert.rejects(verify('alice'),{status:503});
assert.deepEqual(await owned('alice'),{items:[]});
rejectAck=false;
assert.deepEqual(await verify('alice'),{state:'active',item:'stage-a'});
assert.deepEqual(await verify('alice'),{state:'active',item:'stage-a'});
assert.equal(acknowledged,1);
assert.deepEqual(await owned('alice'),{items:['stage-a']});
assert.deepEqual(await owned('bob'),{items:[]});
db.exec('UPDATE play_purchases SET checked_at=0');
state=1;
assert.deepEqual(await owned('alice'),{items:[]});
console.log('SMS availability, paid catalog, pending purchases, account binding, acknowledgement retries, duplicate verification and refunds passed.');
