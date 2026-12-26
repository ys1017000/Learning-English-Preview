/* 入れかえ練習の進み方と記録（新設計 v0.28）。
   記録は deep-engine.js と同じ考え：瞬発カードと同じ場所・同じ形（english_app_flash_v1）に、番号の頭「d.」で足す。新しい保存の形は作らない。
   型（d.f.組.番号）と部品（d.p.組.番号）を別に記録する。復習では、同じ文をくり返さず、ちがう組み合わせで出す */
(function (w) {
  'use strict';
  const S = w.DRILL_DATA, X = w.DRILL_EXTRA || [], F = w.LEARNING_FLASH; if (!S || !F) return;
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1), set = id => S.find(x => x.id === id), xset = id => X.find(x => x.id === id), xid = x => 'd.x.' + x.id;
  const fid = (s, k) => 'd.f.' + s.id + '.' + k, pid = (s, n) => 'd.p.' + s.id + '.' + n;
  // 型 k × 部品 n の文
  function make(s, k, n) {
    const f = s.frames[k], p = s.pieces[n].slice(), ing = f[1].includes('{ing}');
    if (Array.isArray(p[0])) p[0] = p[0][k]; // 型によって部品の形が変わるとき（some help → any help）
    return { set: s.id, k, n, frame: f[0], tag: f[3], piece: ing ? p[1] : p[0], en: cap(f[1].replace('{ing}', p[1]).replace('{}', p[0])), ja: f[2].replace(/\{(\d)\}/g, (_, i) => p[2 + +i]) };
  }
  // 2割・1割の表現 x × 部品 n の文
  const makeX = (x, n, o) => Object.assign(make(x, 0, n), { x: x.id, tier: x.tier }, o);
  const ids = c => c.g ? (c.gid ? [c.gid] : []) : c.part ? [] : c.build ? ['d.b.' + c.set] : c.read || c.talk ? [] : c.x ? [xid(xset(c.x))] : [fid(set(c.set), c.k), pid(set(c.set), c.n)];
  /* 1回の中身は 7：2：1（問題数の目安）。いちばん使う動詞の列のうしろに、必ず知っておきたい表現1つ（2問）と、知っておくと便利な表現1つ（1問）
     まだ見ていないものから。全部見たら、復習の近いもの */
  function pickX(st, tier, r) { const a = X.filter(x => x.tier === tier); return a.find(x => !has(st, xid(x))) || a.slice().sort((p, q) => st.cards[xid(p)].due - st.cards[xid(q)].due)[0]; }
  function extras(st, r = Math.random) {
    const out = [], m = pickX(st, 2, r), n = pickX(st, 1, r), ns = shuffle([0, 1, 2], r), fresh = x => !has(st, xid(x));
    if (m) { const f = fresh(m); out.push(makeX(m, f ? 0 : ns[0], f ? { show: true, kana: true } : {}), makeX(m, f ? 1 : ns[1], f ? { show: true } : {})); }
    if (n) { const f = fresh(n); out.push(makeX(n, f ? 0 : ns[0], f ? { show: true, kana: true } : {})); }
    return out;
  }
  /* 会話で使う：相手の一言に、自分のことで「答える → もう一言 → 聞き返す」。教材は drill-talk.js。
     正解がないので、記録には入れない。3回目は1回目と同じ一言に、ちがう答えで */
  const K = w.DRILL_TALK || {};
  const talk = (s, i, o) => K[s.id] && K[s.id][i] ? Object.assign({ talk: true, set: s.id, i, line: K[s.id][i][0], ja: K[s.id][i][1], parts: K[s.id][i].slice(2), key: s.verb || s.frames[0][0] }, o) : null;
  /* つないで言えるまで（drill-ladder.js のある組だけ。D案）：組み立ての3問の代わりに、短い部品 → つなぐ → 部品を変える。
     3日分（stage）。まだの日から順に出す。記録は d.g.組.日（その日の、つないだ文の最初の答え） */
  const L = w.DRILL_LADDER || {}, gid = (s, n) => 'd.g.' + s.id + '.' + n;
  const stageOf = (st, s) => { let n = 1; while (n <= 3 && has(st, gid(s, n))) n++; return n; };
  function rung(s, x, o) { const en = x[1].split('|'), ja = x[3] ? x[3].split('|') : null; return Object.assign({ g: x[0], set: s.id, en: en.join(''), ja: x[2], blocks: en.map((t, i) => [t, ja ? ja[i] : '', i]), show: !!ja && (x[0] === 'j' || x[0] === 'o'), kana: x[0] === 'p' || x[0] === 'j' || x[0] === 'o' }, o); }
  // 英語の部品 → 訳（チップのある文と、短い部品から引く）
  function back(sid, t) { const k = z => z.toLowerCase().replace(/^[,. ]*(but )?|[.]$/g, ''), a = [...L[sid].stage.flat(), ...L[sid].check]; for (const x of a) { const en = x[1].split('|'), ja = x[3] ? x[3].split('|') : x[0] === 'p' ? [x[2]] : null; if (ja) for (let i = 0; i < en.length; i++) if (k(en[i]) === k(t)) return ja[i]; } return ''; }
  function ladder(s, n) { const a = L[s.id].stage[n - 1], at = a.findIndex(x => x[0] !== 'p'); return a.map((x, i) => rung(s, x, i === at ? { gid: gid(s, n) } : {})); }
  const ltalk = (s, o) => { const t = L[s.id].talk; return Object.assign({ talk: true, set: s.id, i: 9, line: t[0], ja: t[1], parts: t.slice(2), key: s.verb || s.frames[0][0] }, o); };
  // 型と部品はもう済んでいて、つなぐ練習だけが残っているときは、前半を短くする
  const light = (st, s, r) => shuffle([0, 1, 2], r).map((k, i) => Object.assign(make(s, k, shuffle([0, 1, 2, 3], r)[i]), {}));
  function lesson(st, s, t, r = Math.random) {
    const old = talk(s, t === 2 ? 1 : 0, { other: t === 3 }); if (!L[s.id]) return queue(st, s, t, r).concat(builds(s, t), extras(st, r), old || []);
    const n = stageOf(st, s), g = n > 3 ? t : n; return (n <= 3 && base(st, s, t) ? light(st, s, r) : queue(st, s, t, r)).concat(ladder(s, g), extras(st, r), g === 2 ? old || [] : ltalk(s, { other: g === 3 }));
  }
  /* 組み立てる：土台 ＋ つなぐ言葉 ＋ 部品。how：1＝1つ足す、2＝2つ足す、3＝足す部品を入れかえる
     show＝日本語の部品を、英語の順番で見せる。記録は d.b.組 */
  const B = w.DRILL_BUILD || {};
  function build(s, how, o) {
    const b = B[s.id]; if (!b) return null; const add = how === 1 ? [b[2]] : how === 2 ? [b[2], b[3]] : [b[4]];
    const en = b[0] + add.map(x => (x[0][0] === ',' ? '' : ' ') + x[0] + ' ' + x[2]).join(''), ja = b[4 + how];
    return Object.assign({ build: how, set: s.id, blocks: [[b[0], b[1], 0], ...add.flatMap((x, i) => [[x[0], x[1], -1], [x[2], x[3], i + 1]])], en: en + (/？$/.test(ja) ? '?' : '.'), ja }, o);
  }
  const builds = (s, t) => (t === 1 ? [build(s, 1, { show: true }), build(s, 2, { show: true }), build(s, 3, { show: true })] : t === 2 ? [build(s, 3, { show: true }), build(s, 1, {})] : [build(s, 3, {}), build(s, 2, {})]).filter(Boolean);
  /* やさしすぎるときの近道：最初の2つで「言えた」を押し、詰まらなければ、同じ型はくり返さず、残りの型2つ（部品も新しいもの）へ。2回目も飛ばす。
     このとき1回の中身は、1文4・組み立て3・必ず2・便利1で、ちょうど 7：2：1 */
  const jump = s => [[1, 3], [2, 0]].map(([k, n], i) => Object.assign(make(s, k, n), { show: true, jump: i + 1 }));
  // 1つの組は3回（1回 約2分）：1つの型で部品を入れかえる → 部品はそのまま、型を入れかえる → 新しい部品で、全部まぜる
  const TIMES = [{ id: 1, name: '部品を入れかえる' }, { id: 2, name: '型を入れかえる' }, { id: 3, name: '全部まぜる' }];
  const load = () => F.load(), has = (st, id) => !!st.cards[id];
  const doneTime = (st, s, t) => base(st, s, t) && (!L[s.id] || stageOf(st, s) > t);
  const base = (st, s, t) => t === 1 ? has(st, fid(s, 0)) && [0, 1, 2, 3].every(n => has(st, pid(s, n))) : t === 2 ? [1, 2].every(k => has(st, fid(s, k))) : [4, 5].every(n => has(st, pid(s, n)));
  function progress(st, s) { const d = TIMES.map(t => doneTime(st, s, t.id)), i = d.indexOf(false); return { done: d, at: i < 0 ? 3 : i, time: i < 0 ? null : TIMES[i], all: i < 0, started: base(st, s, 1) }; }
  const next = st => { const s = S.find(x => !progress(st, x).all); return s ? { set: s, time: progress(st, s).time } : null; };
  const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 同じ部品・同じ型が続きすぎないように並べる
  function spread(a, key) { const out = [], rest = a.slice(); while (rest.length) { const l = out[out.length - 1]; let i = rest.findIndex(x => !l || x[key] !== l[key]); if (i < 0) i = 0; out.push(rest.splice(i, 1)[0]); } return out; }
  /* 1回分の列。入れる部品は見せない（見えていると、写すだけになる）。
     show＝型だけ見せる（最初のうち）。kana＝答えにカタカナを出す（最初のうち。あとは、押すと出る）
     read＝読む問題：カタカナありで読む → なしで読む → 音で確かめる。思い出す力とは別なので、記録には入れない */
  function queue(st, s, t, r = Math.random) {
    const Q = (k, n, o) => Object.assign(make(s, k, n), o), four = [0, 1, 2, 3], N = { show: true, kana: true }, R = { read: true };
    if (t === 1) return [Q(0, 1, N), Q(0, 2, N), Q(0, 2, R), Q(0, 3, { show: true, kana: true, gate: true }), Q(0, 0, N), Q(0, 3, R), ...spread(shuffle(four, r).map(n => Q(0, n, {})), 'n')];
    if (t === 2) return [...[0, 1, 2].map(k => Q(k, 0, N)), Q(1, 0, R), Q(2, 0, R), ...[0, 1, 2].map(k => Q(k, 1, { show: true })), ...spread(shuffle([0, 1, 2].map(k => Q(k, 2 + k % 2, {})), r), 'k')];
    const i = S.indexOf(s), old = S.slice(0, i).filter(x => progress(st, x).started), mix = old.length ? shuffle(old, r).slice(0, 2).map(x => Object.assign(make(x, Math.floor(r() * 3), Math.floor(r() * 4)), { old: true })) : [];
    return [Q(0, 4, N), Q(1, 5, N), Q(1, 5, R), ...spread(shuffle([Q(2, 4, {}), Q(0, 5, {}), Q(1, 4, {}), Q(2, 5, {}), ...mix], r), 'k')];
  }
  /* 「まだ」は、2つあとにもう一度。そのときは型だけ見せる。言えたら、さらに最後にもう一度、何も見せずに。読む問題は、2つあとにもう一度だけ */
  function after(q, ok) { const [c, ...rest] = q;
    if (c.part) return rest;
    // つないだ文で詰まったら、短い部品に戻ってから、もう一度
    if (c.g && c.g !== 'p' && !ok) return [...c.blocks.map(b => ({ g: 'p', part: true, set: c.set, en: b[0].replace(/^[,. ]+|[.]$/g, ''), ja: b[1] || back(c.set, b[0]), blocks: [[b[0].replace(/^[,. ]+|[.]$/g, ''), '', b[2]]] })).filter(x => x.ja), Object.assign({}, c, { again: true, kana: true }), ...rest];
    if (c.g && ok) return rest;
    // 組み立てで詰まったら、足した部品だけに戻ってから、もう一度
    if (!ok && c.build) { const b = c.blocks[c.blocks.length - 1]; return [{ build: c.build, part: true, set: c.set, blocks: [b], en: b[0], ja: b[1] }, Object.assign({}, c, { show: true, again: true }), ...rest]; }
    if (!ok) rest.splice(Math.min(2, rest.length), 0, Object.assign({}, c, { show: true, kana: true, again: true })); else if (c.again && !c.read) rest.push(Object.assign({}, c, { show: false, kana: false, again: false, last: true })); return rest; }

  // 期限の来た型は、ちがう部品2つで。期限の来た部品は、ちがう型で。約2分ぶん（1問 約10秒）まで
  function reviewCore(st, day, r, max) {
    const due = [], all = Object.keys(st.cards).filter(id => /^d\.[fp]\./.test(id) && st.cards[id].due <= day).map(id => { const [, a, sid, n] = id.split('.'), s = set(sid); return s && { id, a, s, n: +n, r: st.cards[id] }; }).filter(Boolean).sort((x, y) => Number(y.r.weak === true) - Number(x.r.weak === true) || x.r.due - y.r.due);
    const used = new Set(), put = (s, k, n) => { const key = s.id + k + '-' + n; if (used.has(key)) return false; used.add(key); due.push(Object.assign(make(s, k, n), { review: true })); return true; };
    for (const x of all) {
      if (due.length >= max) break; const ps = x.s.pieces.map((_, n) => n).filter(n => has(st, pid(x.s, n))), ks = [0, 1, 2].filter(k => has(st, fid(x.s, k)));
      if (x.a === 'f') { let c = 0; for (const n of shuffle(ps, r).sort((a, b) => Number(st.cards[pid(x.s, b)].due <= day) - Number(st.cards[pid(x.s, a)].due <= day))) if (c < 2 && due.length < max && put(x.s, x.n, n)) c++; }
      else if (!due.some(q => q.set === x.s.id && q.n === x.n)) for (const k of shuffle(ks, r)) if (put(x.s, k, x.n)) break;
    }
    return due;
  }
  // 復習も 9：2：1 をめやすに。どれかが足りないときは、ほかで埋める
  function review(st, day, r = Math.random, max = 12) {
    const xs = t => X.filter(x => x.tier === t && has(st, xid(x)) && st.cards[xid(x)].due <= day).sort((p, q) => st.cards[xid(p)].due - st.cards[xid(q)].due).map(x => makeX(x, Math.floor(r() * 3), { review: true }));
    // つないだ文は1回に1つ。ゴールか、まだ練習していない部品に変えた文を、ヒントなしで
    const gd = Object.keys(st.cards).filter(id => /^d\.g\./.test(id) && st.cards[id].due <= day && L[id.split('.')[2]]).sort((p, q) => st.cards[p].due - st.cards[q].due), goal = gd.slice(0, 1).map(id => { const s = set(id.split('.')[2]), a = L[s.id].check; return rung(s, a[Math.floor(r() * a.length)], { gid: id, review: true, show: false, kana: false }); });
    max -= goal.length; const core = reviewCore(st, day, r, max), must = xs(2), nice = xs(1), n1 = Math.min(1, nice.length), n2 = Math.min(2, must.length), nc = Math.min(core.length, max - n1 - n2);
    const list = [...core.slice(0, nc), ...must.slice(0, n2), ...nice.slice(0, n1)], more = [...must.slice(n2), ...nice.slice(n1)];
    list.push(...more.slice(0, Math.max(0, max - list.length)));
    return { list: spread(list.concat(goal), 'set'), total: core.length + must.length + nice.length + gd.length };
  }
  // 記録：型と部品の両方に、その回の最初の答えだけ
  // soft＝何も押さずに進んだ。「言えた」とは言いきれないので、復習の間隔は3日より長くしない（すでに長いものは、そのまま）
  function record(id, ok, day, soft) { const st = load(), old = st.cards[id], was = old && Number.isInteger(old.iv) ? old.iv : -1, r = F.answer(st, id, !!ok, day, 'c', null); if (ok && soft && Number.isInteger(r.iv) && r.iv > Math.max(1, was)) { r.iv = Math.max(1, was); r.due = day + F.GAPS[r.iv]; r.sg = r.due; } return F.save(st); }
  const nextDay = (st, s) => { const a = [0, 1, 2].map(k => st.cards[fid(s, k)]).filter(Boolean).map(r => r.due); return a.length ? Math.min(...a) : null; };
  w.DRILL = { S, X, K, B, L, gid, stageOf, ladder, rung, base, build, builds, talk, jump, ids, xid, extras, lesson, TIMES, set, fid, pid, make, load, progress, next, queue, after, review, record, nextDay };
})(typeof window !== 'undefined' ? window : globalThis);
