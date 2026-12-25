/* 新しく覚える表現（設計 C-38）。会話のAIの発言から、本人が選んだものだけを、前からある「マイ単語帳」に入れる。
   記録の形は変えない：[分類, 英文, 意味（使い方）, 例文〔AI会話・種類〕]。いちばん後ろの印で、あとから種類ごとに取り出せる（list）。
   苦手（learning-ai-record.js）とは別のもの。苦手・教材・マイ単語帳にあるものは、もう一度入れない */
(function (w) {
  'use strict';
  const KINDS = { word: '単語', idiom: '熟語', collocation: 'コロケーション', pattern: '文型', nuance: 'ニュアンス', own: '自分で選んだ' }, TAG = /〔AI会話・([^〕]+)〕\s*$/;
  const norm = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  // 語の形のちがい（plans / planning）を、ゆるくそろえる
  const stem = x => x.length < 5 ? x : x.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/([b-df-hj-np-tv-z])\1$/, '$1').replace(/e$/, '');
  const FILL = new Set(['someone', 'somebody', 'something', 'somewhere', 'doing', 'do', 'to', 'a', 'an', 'the', 'be']);
  // 表現の芯：前と後ろの「someone・something・doing」などを外す
  function core(en) { const t = norm(en).split(' ').filter(Boolean); let a = 0, b = t.length; while (b - a > 1 && ['someone', 'somebody', 'something', 'somewhere', 'doing', 'do'].includes(t[b - 1])) b--; while (b - a > 1 && FILL.has(t[a])) a++; return t.slice(a, b); }
  const line = s => ' ' + norm(s).split(' ').map(stem).join(' ') + ' ';
  // 途中の「someone・something」は1〜3語、my・your などは持ち主の語ならどれでも合う
  const OWN = ['my', 'your', 'his', 'her', 'our', 'their', "one's"], SLOT = ['someone', 'somebody', 'something', 'somewhere'], res = new Map();
  function has(sentence, en) { const c = core(en); if (!c.length) return false; const k = c.join(' '); if (!res.has(k)) res.set(k, new RegExp(' ' + c.map(x => SLOT.includes(x) ? '(?:\\S+ ){1,3}' : OWN.includes(x) ? '(?:' + OWN.join('|') + ') ' : stem(x) + ' ').join(''))); return res.get(k).test(line(sentence)); }
  const same = (a, b) => core(a).map(stem).join(' ') === core(b).map(stem).join(' ');
  // 教材の英文：全部のカード、ユニット01、瞬発カード
  let book = null;
  function books() {
    if (book) return book; const out = [], add = (en, where) => { if (typeof en === 'string' && /[a-z]/i.test(en)) out.push([en, where]); }, D = w.LEARNING_COURSE_DATA, F = w.LEARNING_FLASH_DATA;
    ((w.EA && w.EA.BASE_PHRASES) || []).forEach(p => add(p[1], '表現集'));
    ((D && D.targets) || []).forEach(t => { add(String(t.en).replace(/[^\x20-\x7e].*$/, ''), 'ユニット01'); t.examples.forEach(x => add(x.en, 'ユニット01')); });
    if (F) { F.COLLOCS.forEach(x => { add(x.chunk[0], '瞬発カード'); x.ex.forEach(q => add(q[1], '瞬発カード')); }); F.PATTERNS.forEach(x => { add(x.model[1], '瞬発カード'); x.qs.forEach(q => add(q[1], '瞬発カード')); }); }
    return book = out;
  }
  const mine = () => w.EA.getCustomPhrases();
  /* もうあるか：mine＝マイ単語帳 / weak＝苦手 / have＝教材 / new＝新しい。1語だけのもの・ニュアンスは、教材と丸ごと同じときだけ「ある」とする */
  function look(item, weak) {
    const m = mine().find(p => same(p[1], item.en)); if (m) return { state: 'mine', en: m[1], where: 'マイ単語帳' };
    const k = Object.values((weak && weak.weak) || {}).find(x => x.st === 'on' && (same(x.better, item.en) || core(item.en).length > 1 && has(x.better, item.en))); if (k) return { state: 'weak', en: k.better, where: '苦手' };
    const t = w.LEARNING_AI_RECORD && w.LEARNING_COURSE_DATA && item.kind !== 'nuance' && w.LEARNING_AI_RECORD.findTarget(item.en, w.LEARNING_COURSE_DATA); if (t) return { state: 'have', en: w.LEARNING_COURSE_DATA.byId(t).en, where: 'ユニット01' };
    const part = core(item.en).length > 1 && item.kind !== 'nuance', b = books().find(x => same(x[0], item.en)) || (part && books().find(x => has(x[0], item.en))); if (b) return { state: 'have', en: b[0], where: b[1] };
    return { state: 'new' };
  }
  const flat = s => String(s || '').replace(/[（(]/g, '「').replace(/[）)]/g, '」').replace(/〔|〕/g, '').replace(/\s+/g, ' ').trim();   // 補足のかっこは1組だけにする
  function row(x) { const ex = same(x.en, x.example || '') ? '' : [x.example, x.exampleJa ? flat(x.exampleJa) : ''].filter(Boolean).join(' '); return [w.EA.CUSTOM_CAT, x.en.trim(), flat(x.ja) + (x.why ? '（' + flat(x.why) + '）' : ''), (ex ? ex + ' ' : '') + '〔AI会話・' + (KINDS[x.kind] || KINDS.own) + '〕']; }
  function add(x) { if (!x || !/[a-z]/i.test(x.en || '') || !String(x.ja || '').trim()) return false; const l = mine(); if (l.some(p => norm(p[1]) === norm(x.en))) return false; l.unshift(row(x)); return w.EA.saveCustomPhrases(l) !== false; }
  // 取り消し：この印が付いたものだけを消す（前から本人が入れていたものは消さない）
  function remove(en) { const l = mine(), i = l.findIndex(p => p[1] === en && TAG.test(p[3] || '')); if (i < 0) return false; l.splice(i, 1); return w.EA.saveCustomPhrases(l) !== false; }
  // 会話から入れたものの一覧。瞬発カードや共通の復習とつなぐときの入口（いまは、まだつながない）
  function list() { return mine().map(p => { const m = TAG.exec(p[3] || ''); return m ? { en: p[1], ja: w.EA.splitJa(p[2]).main, why: w.EA.splitJa(p[2]).note, example: p[3].replace(TAG, '').trim(), kind: Object.keys(KINDS).find(k => KINDS[k] === m[1]) || 'own' } : null; }).filter(Boolean); }
  w.LEARNING_AI_WORDS = { KINDS, core, has, same, look, row, add, remove, list };
})(typeof window !== 'undefined' ? window : globalThis);
