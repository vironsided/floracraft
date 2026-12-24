// Связь с сервером (server/schema.sql). Ошибки приходят коротким кодом: taken, changed, bad_phone, net…
window.Net = (() => {
const C = window.FC_SERVER || {}, S = { on: !!C.url, shops: null, pct: 20, sms: false, wa: '', tick: C.tick || 1 };   // tick: проверки ускоряют опрос
S.call = async (f, a) => {
  const c = new AbortController(), k = setTimeout(() => c.abort(), 15000);
  try { const r = await fetch(`${C.url}/rpc/${f}`, { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'application/json', ...(C.key ? { apikey: C.key } : {}) }, body: JSON.stringify(a || {}) }), j = await r.json(); if (r.ok) return j; throw Object.assign(Error('api'), { fc: /^[a-z_]{2,20}$/.test(j?.message) ? j.message : 'net' }) }
  catch (e) { throw e.fc ? e : Object.assign(Error('net'), { fc: 'net' }) } finally { clearTimeout(k) } };
S.info = async () => { if (!S.on) return; try { const i = await S.call('fc_info'); S.shops = i.shops; S.pct = i.pct; S.sms = !!i.sms; S.wa = i.wa || '' } catch { S.shops = null } };
S.gate = () => S.sms || !!S.wa;   // номер нужно подтверждать
// WhatsApp: ссылка с готовым сообщением и ожидание, пока сервер его увидит. done(r): r.login = подтверждён, r.err = что не так
S.waUrl = (r, text) => `https://wa.me/${r.num}?text=${encodeURIComponent(text)}`;
S.waWait = (r, done) => { let k = 0, off = false, was = ''; const stop = () => { off = true; clearTimeout(k); document.removeEventListener('visibilitychange', see) }, go = async () => { clearTimeout(k); let x = {}; try { x = await S.call('fc_wa_check', { t: r.tok }) } catch {} if (off) return; if (x.login || x.err === 'code_old') stop(); else k = setTimeout(go, 2500 * S.tick); if (x.login || (x.err && x.err !== was)) done(x); was = x.err || '' }, see = () => { if (!document.hidden) go() }; document.addEventListener('visibilitychange', see); go(); return stop };
S.key = () => [...crypto.getRandomValues(new Uint8Array(32))].map(b => b.toString(16).padStart(2, '0')).join('');
return S })();
