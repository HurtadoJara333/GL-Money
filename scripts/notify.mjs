// Envía una notificación push a todos los teléfonos que la activaron en Ajustes.
// Uso:  node scripts/notify.mjs "Título" "Mensaje"
// Lee los secretos de ../.env (VAPID_PRIVATE_KEY, VAPID_SUBJECT, SUPABASE_SECRET_KEY).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const webpush = require('web-push');

const root = new URL('../', import.meta.url);
const env = Object.fromEntries(readFileSync(new URL('.env', root), 'utf8').split(/\r?\n/)
  .filter(l => /^\s*[A-Z_]+=/.test(l)).map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
const cfg = readFileSync(new URL('config.js', root), 'utf8');
const pick = k => (cfg.match(new RegExp(k + "\\s*=\\s*'([^']+)'")) || [])[1];
const URL_ = pick('NEXT_PUBLIC_SUPABASE_URL'), PUB = pick('VAPID_PUBLIC_KEY');

const [title, body] = process.argv.slice(2);
if (!title) { console.error('Uso: node scripts/notify.mjs "Título" "Mensaje"'); process.exit(1); }
for (const k of ['VAPID_PRIVATE_KEY', 'VAPID_SUBJECT', 'SUPABASE_SECRET_KEY']) if (!env[k]) { console.error(`Falta ${k} en .env`); process.exit(1); }
webpush.setVapidDetails(env.VAPID_SUBJECT, PUB, env.VAPID_PRIVATE_KEY);

const key = env.SUPABASE_SECRET_KEY;
const H = { apikey: key, 'Content-Type': 'application/json', ...(key.startsWith('sb_') ? {} : { Authorization: 'Bearer ' + key }) };
const r = await fetch(`${URL_}/rest/v1/gl_docs?select=user_id,id,data&store=eq.push&deleted=eq.false`, { headers: H });
if (!r.ok) { console.error('Supabase:', r.status, await r.text()); process.exit(1); }
const subs = (await r.json()).filter(s => s.data && s.data.endpoint);
if (!subs.length) { console.log('Nadie ha activado las notificaciones todavía.'); process.exit(0); }

const payload = JSON.stringify({ title, body: body || '', url: './' });
let ok = 0, gone = 0, fail = 0;
for (const s of subs) {
  try { await webpush.sendNotification({ endpoint: s.data.endpoint, keys: s.data.keys }, payload, { TTL: 86400 }); ok++; }
  catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) {
      gone++; // suscripción vencida: se marca como borrada
      await fetch(`${URL_}/rest/v1/gl_docs?user_id=eq.${s.user_id}&store=eq.push&id=eq.${s.id}`, { method: 'PATCH', headers: H, body: JSON.stringify({ deleted: true, updated_at: new Date().toISOString() }) });
    } else { fail++; console.error('Error', e.statusCode || '', e.body || e.message); }
  }
}
console.log(`Enviadas: ${ok} · vencidas: ${gone} · con error: ${fail}`);
