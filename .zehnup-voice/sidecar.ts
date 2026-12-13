import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Router } from '../src/router';
import { HttpError, errorResponse, preflight } from '../src/http';
import { joinVoiceRoom, listVoiceReports, putVoiceBlock, reportVoiceUser, resolveVoiceReport, voiceBlocks, voiceStatus } from '../src/voiceRooms';
import type { Env } from '../src/types';

const db = new DatabaseSync(join(process.env.STATE_DIRECTORY!, 'voice.sqlite'));
db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY);');
db.exec(readFileSync(new URL('./voice.sql', import.meta.url), 'utf8'));
const storage = {
  prepare(sql: string) {
    const bind = (...values: string[]) => {
      const args: string[] = [];
      const st = db.prepare(sql.replace(/\?(\d+)/g, (_, i) => { args.push(values[Number(i) - 1]); return '?'; }));
      return { first: async () => st.get(...args) ?? null, all: async () => ({ results: st.all(...args) }), run: async () => ({ meta: st.run(...args) }) };
    };
    return { bind, all: () => bind().all() };
  },
};
const env = { ...process.env, DB: storage, VOICE_AUTH_ORIGIN: 'http://127.0.0.1:8788' } as unknown as Env;
const router = new Router()
  .on('GET', '/voice/status', voiceStatus)
  .on('GET', '/voice/blocks', voiceBlocks)
  .on('PUT', '/voice/blocks/:user', putVoiceBlock)
  .on('DELETE', '/voice/blocks/:user', putVoiceBlock)
  .on('POST', '/voice/rooms/:id/join', joinVoiceRoom)
  .on('POST', '/voice/rooms/:id/reports', reportVoiceUser)
  .on('GET', '/admin/voice/reports', listVoiceReports)
  .on('POST', '/admin/voice/reports/:id/resolve', resolveVoiceReport);

createServer(async (incoming, outgoing) => {
  let response: Response;
  try {
    const url = new URL(incoming.url ?? '/', 'http://localhost');
    const method = incoming.method ?? 'GET';
    const route = router.match(method, url.pathname);
    if (method === 'OPTIONS') response = preflight();
    else if (route.kind !== 'ok') response = errorResponse(route.kind === 'method' ? 405 : 404, 'Manzil topilmadi');
    else {
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of incoming) {
        size += chunk.length;
        if (size > 16384) throw new HttpError(413, 'So‘rov juda katta');
        chunks.push(chunk);
      }
      const headers = new Headers();
      for (const [name, value] of Object.entries(incoming.headers)) {
        if (value !== undefined) headers.set(name, Array.isArray(value) ? value.join(', ') : value);
      }
      const req = new Request(url, { method, headers, body: chunks.length ? Buffer.concat(chunks).toString('utf8') : undefined });
      response = await route.handler({ req, url, env, params: route.params, ctx: { waitUntil: () => {} } });
    }
  } catch (error) {
    if (!(error instanceof HttpError)) console.error('Unhandled voice API error', error instanceof Error ? error.name : 'unknown');
    response = error instanceof HttpError ? errorResponse(error.status, error.message) : errorResponse(500, 'Ovoz serverida xatolik');
  }
  outgoing.writeHead(response.status, Object.fromEntries(response.headers.entries()));
  outgoing.end(Buffer.from(await response.arrayBuffer()));
}).listen(8790, '127.0.0.1');
