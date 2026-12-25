/* ユニットの教材を入れる共通の口（v197-p35）。
   後のユニットは、教材のファイル（例：learning-course-u02.js）に中身を書くだけで、
   表現力7段階・発話力5段階・聞き取り・関連表現・瞬発カード・復習・ユニットテストに出る。画面や出題の処理は書き足さない。
   書き方の決まりは docs/UNIT-KIT.md。 */
(function () {
  'use strict';
  const w = typeof window !== 'undefined' ? window : globalThis, D = w.LEARNING_COURSE_DATA;
  if (!D || !D.units || !D.addAnswerRef || D.install) return;
  const fail = m => { throw Error('教材のまちがい：' + m); };
  /* ユニットの状態：plain＝増やした段階を出さない / trial＝試作（いつもの学習に混ぜない）/ ledger＝記録帳（力ごとの記録）の対象。
     ledger は、記録の対象が変わるので、承認を受けてから true にする */
  D.units[0].ledger = true;
  D.readyUnits = () => D.units.filter(u => !u.plain && !u.trial);
  D.ledgerUnits = () => D.units.filter(u => u.ledger);
  D.unitName = u => u.label || u.id.slice(1);
  D.addUnit = u => { if (D.units.some(x => x.id === u.id)) fail('同じユニット ' + u.id); D.units.push(Object.assign({ targets: [] }, u)); return D.units[D.units.length - 1]; };
  D.addTarget = (unitId, t) => {
    const u = D.units.find(x => x.id === unitId) || fail('ユニットがない ' + unitId); if (D.byId(t.id)) fail('同じ表現 ' + t.id); if (!/^[a-z][a-z-]*$/.test(t.id)) fail('表現の名前 ' + t.id);
    const x = Object.assign({ examples: [], note: '' }, t, { unit: unitId }); u.targets.push(x); D.targets.push(x); if (!D.byId(t.id)) fail('表現を登録できない ' + t.id); return x;
  };
  D.install = (id, c) => {
    const T = D.byId(id) || fail('表現がない ' + id), norm = D.normalise, seen = new Set(D.targets.flatMap(t => t.examples.map(q => norm(q.en))));
    const push = q => {
      if (!q.en || !q.ja) fail('英文か和訳がない ' + JSON.stringify(q)); if (seen.has(norm(q.en))) fail('同じ英文 ' + q.en); seen.add(norm(q.en));
      q.slot = T.examples.length; q.target = id; q.id = id + '-' + q.slot; q.added = true; T.examples.push(q); D.addAnswerRef(q.en, id + ':example:' + q.slot); return q.slot;
    };
    const gapIn = (en, gap) => { if (!gap || !en.includes(gap)) fail('空欄が英文にない ' + en); }, three = (ja, x, y) => { if (new Set([ja, x, y]).size !== 3) fail('選択肢が同じ ' + ja); };
    // もとになる文：[場面, 和訳, 英文]。思い出す文だけ空欄が付く
    ['base', 'recall', 'fast', 'check'].forEach(role => (c[role] || []).forEach(([scene, ja, en, gap]) => { if (role === 'recall') gapIn(en, gap); push({ role, scene, ja, en, ...(gap ? { gap } : {}) }); }));
    // 組み合わせ：基本文 [場面, 和訳, 英文, 空欄]、応用文 [場面, 和訳, 英文]、card＝瞬発カードの表（英語・日本語・種類）、old＝もうある文 [番号, 空欄]
    (c.groups || []).forEach(({ id: slug, en, ja, card, old = [], basic = [], applied = [] }) => {
      const gid = id + '-' + slug, g = { id: gid, target: id, en, ja, slots: [], basic: [], applied: [] }; if (D.coreById(gid)) fail('同じ組み合わせ ' + gid);
      old.forEach(([slot, gap]) => { const q = T.examples[slot]; gapIn(q.en, gap); q.coreId = gid; q.coreGap = gap; g.basic.push(slot); });
      basic.forEach(([scene, j, e, gap]) => { gapIn(e, gap); g.basic.push(push({ role: 'related', level: 'basic', scene, ja: j, en: e, focus: en, coreId: gid, coreGap: gap })); });
      applied.forEach(([scene, j, e]) => g.applied.push(push({ role: 'related', level: 'applied', scene, ja: j, en: e, focus: en, coreId: gid })));
      if (card) { g.chunk = card.slice(0, 2); g.tags = card[2] || ['collocation']; }
      g.slots = g.basic.slice(); g.all = g.basic.concat(g.applied); D.coreGroups.push(g);
    });
    (c.orders || []).forEach(([chunks, alts]) => { const q = T.examples.find(x => x.en === chunks.join(' ')) || fail('並び替えの文がない ' + chunks.join(' ')); q.chunks = chunks; q.alts = alts || []; });
    const bank = (k, q) => { D[k] = D[k] || []; q.target = id; q.slot = D[k].filter(x => x.target === id).length; D[k].push(q); return q.slot; };
    (c.means || []).forEach(([scene, en, ja, x, y, note]) => { three(ja, x, y); bank('means', { scene, en, ja, note, distractors: [x, y] }); });
    // 音：[種類の名前, 見出し, 説明, [場面, 英文（[ ]で囲むと穴うめ）, 正解, ほか1, ほか2, 聞こえ方]…]、group＝弱い音 weak / つながる音 link / 消える音 drop
    (c.sounds || []).forEach(({ feature, group, name, note, items }) => items.forEach(([scene, text, ja, x, y, hear]) => { three(ja, x, y); const m = text.match(/\[(.+?)\]/); bank('sounds', { feature, group, name, note, scene, en: m ? text.replace(m[0], m[1]) : text, ja, hear, distractors: [x, y], ...(m ? { word: m[1], cloze: text.replace(m[0], '＿＿＿') } : {}) }); }));
    (c.contrasts || []).forEach(([scene, goal, options]) => {
      if (!options.some(o => o[3])) fail('正解がない ' + goal);
      const slot = bank('contrasts', { scene, goal, options: options.map(([en, ja, note, ok]) => ({ en, ja, note, correct: !!ok })) }); D.contrasts[D.contrasts.length - 1].id = id + '-contrast-' + slot;
      options.filter(o => o[3]).forEach(o => D.addAnswerRef(o[0], id + ':contrast:' + slot));
    });
    (c.nuances || []).forEach(([scene, goal, en, ja, alt, altJa, note]) => { D.nuances.push({ target: id, scene, goal, en, ja, alt, altJa, note }); D.addAnswerRef(en, id + ':nuance:' + (D.nuances.filter(x => x.target === id).length - 1)); });
    (c.listens || []).forEach(([scene, en, ja, x, y, tip]) => { three(ja, x, y); push({ role: 'listen', scene, en, ja, distractors: [x, y], tip }); });
    (c.reacts || []).forEach(([scene, audio, audioJa, en, ja]) => push({ role: 'react', scene, audio, audioJa, en, ja }));
    (c.transfers || []).forEach(([scene, goal, en, ja, tip, related]) => (related && !D.byId(related) ? fail('合わせる表現がない ' + related) : 0) || push({ role: 'transfer', scene, goal, en, ja, tip, related }));
    (c.multi || []).forEach(([scene, goal, partner, partnerJa, en, ja, other, tip]) => push({ role: 'transfer', scene, goal: '次のことを、2文以上で伝えよう。', points: goal.split('／'), partner, partnerJa, en, ja, other, tip }));
    ['combine', 'extend'].forEach(role => (c[role] || []).forEach(([scene, focus, wordHint, j1, e1, j2, e2, tip, en, ja]) => push({ role, scene, focus, wordHint, parts: [{ ja: j1, en: e1 }, { ja: j2, en: e2 }], en: en || e1 + ' ' + e2, ja: ja || j1 + ' ' + j2, tip })));
    if (c.explain) (w.LEARNING_COURSE_EXPLAIN = w.LEARNING_COURSE_EXPLAIN || {})[id] = c.explain;
    if (c.hint) T.hint = c.hint; if (c.word) T.word = c.word;
    return T;
  };
})();
