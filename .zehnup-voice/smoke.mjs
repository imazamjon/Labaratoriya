import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { DatabaseSync } from 'node:sqlite';
const root = process.argv[2];
const require = createRequire(join(root, 'server/package.json'));
const { outputFiles } = await require('esbuild').build({ stdin: { contents: "export * from './voiceRooms'; export { signJwt } from './jwt';", resolveDir: join(root,'server/src') }, bundle:true, write:false, format:'esm' });
writeFileSync(new URL('./smoke-bundle.mjs',import.meta.url),outputFiles[0].text);
const { voiceStatus, joinVoiceRoom, voiceBlocks, putVoiceBlock, reportVoiceUser, signJwt } = await import('./smoke-bundle.mjs');
const db = new DatabaseSync(':memory:');
for(const file of ['0001_init.sql','0007_voice_rooms.sql']) db.exec(readFileSync(join(root,'server/migrations',file),'utf8'));
db.exec("INSERT INTO users (id,phone,name,avatar,code,created_at) VALUES ('one','+998911111111','One','blue','AAAAAA',1), ('two','+998922222222','Two','blue','BBBBBB',1);");
const env = {
  ENVIRONMENT:'production', JWT_SECRET:'mock-zehnup',
  VOICE_ROOMS_ENABLED:'1', LIVEKIT_URL:'wss://test.example.invalid', LIVEKIT_API_KEY:'local-test', LIVEKIT_API_SECRET:'mock-livekit',
  DB:{
    prepare(sql) {
      function bind(...values) {
        const args=[];
        const st=db.prepare(sql.replace(/\?(\d+)/g,(_,i)=>{args.push(values[Number(i)-1]);return '?';}));
        return {first:async()=>st.get(...args)??null,all:async()=>({results:st.all(...args)}),run:async()=>({meta:st.run(...args)})};
      }
      return {bind,all:()=>bind().all()};
    }
  }
};
async function ctx(user, body, method = body ? 'POST' : 'GET', params = { id: 'first-steps' }) {
  const token = await signJwt({sub:user,phone:''},env.JWT_SECRET);
  return { env, params, req:new Request('https://test.example.invalid/voice',{method,body:body?JSON.stringify(body):undefined,headers:{Authorization:'Bearer '+token}}) };
}
assert.deepEqual(await (await voiceStatus({env:{...env,VOICE_ROOMS_ENABLED:'0'}})).json(),{available:false});
assert.deepEqual(await (await voiceStatus({env})).json(),{available:true});
await assert.rejects(joinVoiceRoom(await ctx('one',{})),{status:400});
await assert.rejects(joinVoiceRoom(await ctx('one',{acceptRules:true},'POST',{id:'custom'})),{status:404});
const ticket=await (await joinVoiceRoom(await ctx('one',{acceptRules:true}))).json();
const [h,p,s]=ticket.token.split('.');
assert.equal(createHmac('sha256',env.LIVEKIT_API_SECRET).update(h+'.'+p).digest('base64url'),s);
const claims=JSON.parse(Buffer.from(p,'base64url').toString());
assert.equal(claims.sub,'one');
assert.equal(claims.video.room,'zehnup-en-first-steps');
assert.deepEqual(claims.video.canPublishSources,['microphone']);
assert.equal(claims.video.canPublishData,false);
assert.equal(claims.exp-claims.iat,120);
await putVoiceBlock(await ctx('one',null,'PUT',{user:'two'}));
assert.deepEqual(await (await voiceBlocks(await ctx('one'))).json(),{mine:['two'],excluded:['two']});
assert.deepEqual(await (await voiceBlocks(await ctx('two'))).json(),{mine:[],excluded:['one']});
await putVoiceBlock(await ctx('one',null,'DELETE',{user:'two'}));
assert.deepEqual(await (await voiceBlocks(await ctx('two'))).json(),{mine:[],excluded:[]});
const report=await reportVoiceUser(await ctx('one',{userId:'two',reason:'harassment'}));
assert.equal(report.status,201);
assert.equal(db.prepare('SELECT room FROM voice_reports').get().room,'first-steps');
db.exec("INSERT INTO voice_bans VALUES ('two')");
await assert.rejects(joinVoiceRoom(await ctx('two',{acceptRules:true})),{status:403});
console.log('Voice room configuration, consent, microphone-only tokens, blocks, reports, and suspensions passed.');
