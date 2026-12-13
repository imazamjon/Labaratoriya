import { readFileSync, readdirSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const [root,out] = process.argv.slice(2);
const {splitSql} = await import(pathToFileURL(join(root,'server/deploy/build-vps.mjs')));
const prev=JSON.parse(readFileSync(join(out,'vps-current-sql.json'),'utf8'));
const migrations=readdirSync(join(root,'server/migrations')).filter(f=>f.endsWith('.sql')).sort().map(f=>[f,splitSql(readFileSync(join(root,'server/migrations',f),'utf8'))]);
const newMap=new Map(migrations);
for (const [id,sql] of prev.migrations) {
 if (!newMap.has(id)) throw new Error('Missing applied migration ' + id);
 newMap.set(id,sql);
}
const newIds=migrations.filter(([id])=>!prev.migrations.some(([old])=>old===id)).map(([id])=>id);
const release=join(out,'release');
mkdirSync(release,{recursive:true});
const bundle=readdirSync(join(out,'vps-worker')).find(f=>f.endsWith('.js')||f.endsWith('.mjs'));
copyFileSync(join(out,'vps-worker',bundle),join(release,'worker.mjs'));
for (const [source,target] of [['deploy/vps.mjs','vps.mjs'],['public/privacy/index.html','privacy.html'],['public/terms/index.html','terms.html']]) copyFileSync(join(root,'server',source),join(release,target));
writeFileSync(join(release,'sql.json'),JSON.stringify({migrations:[...newMap],seed:prev.seed}));
console.log('Prepared release. Existing seed retained. New migrations:',newIds.join(', '));
