/* AIサーバーにつなぐ部分（設計 C-35、Phase 1-B の試作）。鍵は持たない。つなぐ設定をするまで、どこにも通信しない。
   保存するもの：サーバーの住所と、この端末のパスキーの番号だけ。入場券（15分）は画面を閉じると消える。会話の文字は、本人が「残す」を選んだときだけ、この端末に残す */
(function (w) {
  'use strict';
  const KEY = 'learning-ai-link.v1', TALKS = 'learning-ai-talks.v1', KEEP = 30;
  const read = k => { try { return JSON.parse(w.localStorage.getItem(k)); } catch (e) { return null; } }, write = (k, v) => { try { w.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const WHY = { nocode: 'サーバーに、登録用の合言葉（12文字以上）がまだ入っていません。', code: '合言葉がちがいます。', used: 'この合言葉は、もう使われています。もう1台足すときは、Cloudflare で新しい合言葉に変えてください。', locked: 'まちがいが続いたので止めました。Cloudflare で合言葉を変えると、また登録できます。', challenge: '時間がたちすぎました。もう一度押してください。', check: '本人の確認ができませんでした。', unknown: 'この端末のパスキーは、サーバーに登録されていません。', nokey: 'サーバーに、OpenAI の鍵がまだ入っていません。', auth: '本人の確認の期限が切れました。もう一度押してください。', budget: '今月のAIの上限に近づいたので、AIだけ止めました。ほかの学習は、いつもどおり使えます。', many: '続けて使いすぎました。1分ほど待ってください。', running: '前の会話がまだ終わっていません。少し待ってください。', provider: 'AIの側で問題が起きました。少し待って、もう一度試してください。', timeout: '返事に時間がかかりすぎています。もう一度試してください。', badkey: 'OpenAI の鍵が正しくありません。Cloudflare で、鍵を入れ直してください。', credit: 'OpenAI の残高がありません。OpenAI の Billing で、残高と、鍵を作った組織が同じかを確かめてください。', model: 'この鍵では、このAIを使えません。鍵の権限か、OpenAI のアカウントの段階を確かめる必要があります。', limit: 'OpenAI の側で決めた上限に達しました。OpenAI の Limits を確かめてください。', busy: 'OpenAI が混んでいるか、使える回数をこえました。少し待ってください。', shape: 'AIの答えの形がおかしかったので、使いませんでした。', offline: 'つながりませんでした。インターネットと、サーバーの住所を確かめてください。', cancel: '確認をやめました。', nopass: 'このブラウザでは、パスキーを使えません。', mic: 'マイクを使えません。ブラウザの設定で、マイクを許可してください。', url: 'サーバーの住所は https://〜.workers.dev の形で入れてください。', lost: '会話が切れました。受け取った分は残してあります。' };
  const fail = (c, i) => { if (c === 'busy' && /credit|quota|billing/.test(i || '')) c = 'credit'; return Object.assign(Error((WHY[c] || WHY.provider) + (i ? '（確認用：' + i + '）' : '')), { code: c }); };
  let pass = null;   // 入場券。画面の中だけ
  const conf = () => { const c = read(KEY); return c && typeof c.url === 'string' && typeof c.id === 'string' ? c : null; };
  function clean(u) { let x; try { x = new URL(String(u).trim()); } catch (e) { return null; } const local = x.hostname === 'localhost' && w.location.hostname === 'localhost'; return x.protocol === 'https:' && /^[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(x.hostname) || local ? x.origin : null; }
  async function send(url, path, body, o) {
    let r; try { r = await fetch(url + path, { method: body === undefined ? 'GET' : 'POST', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...(pass ? { authorization: 'Bearer ' + pass.t } : {}) }, ...(body === undefined ? {} : { body: JSON.stringify(body) }), ...(o || {}) }); } catch (e) { throw fail('offline'); }
    let j = null; try { j = await r.json(); } catch (e) {} if (!j) throw fail('offline'); if (j.err) { if (j.err === 'auth') pass = null; throw fail(WHY[j.err] ? j.err : 'provider', typeof j.info === 'string' ? j.info.slice(0, 150) : /^\w{1,20}$/.test(j.err) && !WHY[j.err] ? j.err : ''); } return j;
  }
  const keep = r => { pass = { t: r.ticket, e: r.until }; return true; }, ask = async f => { try { const c = await f(); if (!c) throw 0; return c; } catch (e) { throw fail(e && e.name === 'NotSupportedError' ? 'nopass' : 'cancel'); } };
  async function register(u, code) {
    const url = clean(u); if (!url) throw fail('url'); if (!w.PublicKeyCredential || !navigator.credentials) throw fail('nopass');
    const o = await send(url, '/auth/options', {}), c = await ask(() => navigator.credentials.create({ publicKey: { rp: { id: o.rpId, name: '心をつなぐ英語表現（AI）' }, user: { id: crypto.getRandomValues(new Uint8Array(16)), name: '英語アプリのAI', displayName: '英語アプリのAI' }, challenge: un(o.challenge), pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { residentKey: 'preferred', userVerification: 'required' }, attestation: 'none', timeout: 120000 } })), r = c.response;
    if (!r.getPublicKey || !r.getAuthenticatorData) throw fail('nopass');
    keep(await send(url, '/auth/register', { code, challenge: o.challenge, id: b64(c.rawId), alg: r.getPublicKeyAlgorithm(), key: b64(r.getPublicKey()), clientData: b64(r.clientDataJSON), authData: b64(r.getAuthenticatorData()) }));
    return write(KEY, { url, id: b64(c.rawId) });
  }
  async function login() {
    const c = conf(); if (!c) throw fail('unknown'); if (pass && pass.e > Date.now() + 60000) return true;
    const o = await send(c.url, '/auth/options', {}), k = await ask(() => navigator.credentials.get({ publicKey: { rpId: o.rpId, challenge: un(o.challenge), allowCredentials: [{ type: 'public-key', id: un(c.id) }], userVerification: 'required', timeout: 120000 } }));
    return keep(await send(c.url, '/auth/login', { challenge: o.challenge, id: b64(k.rawId), clientData: b64(k.response.clientDataJSON), authData: b64(k.response.authenticatorData), sig: b64(k.response.signature) }));
  }
  // 会話や試験の間、スマホの画面が自動で消えないようにする。ほかのアプリから戻ったときは、もう一度たのむ。使えない機種では何もしない
  let awake = false, lock = null, asking = false;
  async function hold() { if (!awake || lock || asking || !navigator.wakeLock || document.visibilityState !== 'visible') return; asking = true; try { const l = await navigator.wakeLock.request('screen'); if (!awake) l.release().catch(() => {}); else { lock = l; l.addEventListener('release', () => { if (lock === l) lock = null; }); } } catch (e) {} asking = false; }
  function stay(on) { awake = !!on; if (awake) hold(); else if (lock) { const l = lock; lock = null; l.release().catch(() => {}); } }
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', hold);
  const newId = p => p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  // 通信が切れたときは、同じ番号でもう一度だけ聞く（二重に課金されない）
  async function run(job, input) {
    await login(); const id = newId(job), url = conf().url; let cut = false;
    for (let n = 0; ; n++) try { return (await send(url, '/run', { job, id, input })).value; } catch (e) {   // running＝切れた1回目を、サーバーがまだ処理している
      if (!(e.code === 'offline' && !cut || cut && e.code === 'running' && n < 9)) throw e; cut = true; await new Promise(r => setTimeout(r, n ? 4000 : 1500)); }
  }
  async function usage() { await login(); return send(conf().url, '/usage'); }
  async function evalset() { await login(); return (await send(conf().url, '/evalset')).list; }
  async function evaltalk() { await login(); const r = await send(conf().url, '/evalset'); return { talk: r.talk ? [r.talk] : [], fresh: r.fresh || [] }; }
  /* 音声の会話。h = { state(文字), turn(すべての発言), end(理由) }。声はスマホとOpenAIの間を直接流れる。録音はしない */
  async function talk(o, h) {
    await login(); const url = conf().url, id = newId('talk'); let mic, pc = null, dc = null, au = null, done = false, timer = 0, started = false; const turns = [];
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { throw fail('mic'); }
    const tidy = () => { stay(false); clearTimeout(timer); mic.getTracks().forEach(t => t.stop()); try { dc && dc.close(); } catch (e) {} try { pc && pc.close(); } catch (e) {} if (au) au.srcObject = null; w.removeEventListener('pagehide', leave); };
    const stop = async why => { if (done) return; done = true; mic.getTracks().forEach(t => { t.enabled = false; }); h.state('終えています…'); let r = null; try { r = await send(url, '/talk/end', { id }); } catch (e) { try { dc.send(JSON.stringify({ type: 'session.close' })); } catch (x) {} } tidy(); h.end(why, r && r.seconds); };
    const leave = () => { if (done) return; done = true; send(url, '/talk/end', { id }, { keepalive: true }).catch(() => {}); tidy(); };
    /* 発言のまとめ方。話している途中にAIの相づちが入ると、1つの文が2つに切れて届く。
       小文字や記号で始まる続きで、前の自分の発言から4秒以内なら、前の発言につなぐ */
    const ends = {}, put = (who, text, a, b) => { if (!text) return; const last = turns[turns.length - 1], z = ends[who], mark = t => { ends[who] = { t, b: Number.isFinite(b) ? b : null }; };
      if (last && last.who !== who && z && z.t.text.length + text.length < 1900 && /^\s*[a-z0-9,.'’!?-]/.test(text) && !/^\s*i\b/.test(text) && !/[.?!]\s*$/.test(z.t.text) && (z.b === null || !Number.isFinite(a) || a - z.b <= 4000)) { z.t.text += (/\s$/.test(z.t.text) || /^[\s,.'’!?-]/.test(text) ? '' : ' ') + text; mark(z.t); h.turn(turns); return; } if (last && last.who === who && last.text.length + text.length < 1900) last.text += text; else turns.push({ id: id + '-' + (turns.length + 1), who, text }); mark(turns[turns.length - 1]); h.turn(turns); };
    stay(true);
    try {
      h.state('つないでいます…'); pc = new RTCPeerConnection(); au = new Audio(); au.autoplay = true; au.setAttribute('playsinline', ''); pc.ontrack = e => { au.srcObject = e.streams[0] || new MediaStream([e.track]); const p = au.play(); if (p) p.catch(() => {}); };
      mic.getTracks().forEach(t => pc.addTrack(t, mic)); dc = pc.createDataChannel('oai-events'); const seen = new Set();
      dc.onmessage = m => { let e; try { e = JSON.parse(m.data); } catch (x) { return; } if (e.event_id) { if (seen.has(e.event_id)) return; seen.add(e.event_id); }
        if (e.type === 'session.started') { started = true; h.state('話せます。Hi! と声をかけてみましょう'); } else if (e.type === 'session.input_transcript.delta') put('me', e.delta, e.start_ms, e.end_ms); else if (e.type === 'session.output_transcript.delta') put('ai', e.delta, e.start_ms, e.end_ms); else if (e.type === 'session.closed') stop(e.reason === 'close_requested' || e.reason === 'expired' ? 'time' : 'lost'); };
      pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') stop('lost'); };
      await pc.setLocalDescription(await pc.createOffer());
      if (pc.iceGatheringState !== 'complete') await new Promise(r => { const t = setTimeout(r, 10000); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }); });
      w.addEventListener('pagehide', leave);
      const r = await send(url, '/talk/start', { id, min: o.min, mode: o.mode, level: o.level, focus: o.focus, sdp: pc.localDescription.sdp });
      await pc.setRemoteDescription({ type: 'answer', sdp: r.sdp }); timer = setTimeout(() => stop('time'), Math.max(1000, o.min * 60000 - 2000)); setTimeout(() => { if (done || started || turns.length) return; if (pc.connectionState === 'connected') h.state('話せます。Hi! と声をかけてみましょう'); else stop('lost'); }, 20000);   // 合図が届かなくても、線がつながっていれば続ける
    } catch (e) { if (!done) { done = true; send(url, '/talk/end', { id }).catch(() => {}); tidy(); } throw e.code ? e : fail('offline'); }
    return { id, stop: () => stop('me'), mute: on => { mic.getTracks().forEach(t => { t.enabled = !on; }); }, get turns() { return turns; } };
  }
  const saved = () => { const a = read(TALKS); return Array.isArray(a) ? a.filter(t => t && Array.isArray(t.turns)) : []; };
  w.LEARNING_AI_LINK = { KEY, TALKS, WHY, conf, clean, register, login, run, usage, evalset, evaltalk, stay, talk, saved,
    save: t => write(TALKS, saved().filter(x => x.id !== t.id).concat([{ id: t.id, at: Date.now(), mode: t.mode, turns: t.turns, evals: t.evals }]).slice(-KEEP)), remove: id => write(TALKS, saved().filter(x => x.id !== id)), unlink: () => { pass = null; try { w.localStorage.removeItem(KEY); } catch (e) {} } };
})(window);
