/* 新しく覚える表現（設計 C-38）。会話のAIの発言から、本人が選んだものだけを、前からある「マイ単語帳」に入れる。
   記録の形は変えない：[分類, 英文, 意味（使い方）, 例文〔AI会話・種類〕]。いちばん後ろの印で、あとから種類ごとに取り出せる（list）。
   苦手（learning-ai-record.js）とは別のもの。苦手・教材・マイ単語帳にあるものは、もう一度入れない */
(function (w) {
  'use strict';
  const KINDS = { word: '単語', idiom: '熟語', collocation: 'コロケーション', pattern: '文型', nuance: 'ニュアンス', own: '自分で選んだ' }, TAG = /〔AI会話・([^〕]+)〕\s*$/;
  const norm = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  // 語の形：s・ed・ing の元の形の候補。interested と interesting のように、意味が分かれる ed と ing は同じにしない
  const kindOf = x => /ing$/.test(x) ? 'ing' : /ed$/.test(x) ? 'ed' : '', un = x => [x, x + 'e'].concat(/([b-df-hj-np-tv-z])\1$/.test(x) ? x.slice(0, -1) : []);
  const memo = new Map(), WHOLE = new Set(['news', 'evening', 'morning', 'during', 'wedding', 'building', 'meeting', 'clothes', 'glasses', 'thanks', 'customs', 'goods', 'wicked', 'hundred']);   // 形は似ているが、もとの語とは別の語
  function bases(x) { if (!memo.has(x)) { const r = new Set([x]), add = a => a.forEach(v => v.length > 1 && r.add(v)); if (x.length > 3 && !WHOLE.has(x)) { if (/ies$|ied$/.test(x)) add([x.slice(0, -3) + 'y']); if (/[^s]s$/.test(x)) add([x.slice(0, -1)]); if (/(s|x|z|ch|sh|o)es$/.test(x)) add([x.slice(0, -2)]); if (/ed$/.test(x)) add(un(x.slice(0, -2))); if (/ing$/.test(x)) add(un(x.slice(0, -3))); } memo.set(x, r); } return memo.get(x); }
  function sameWord(a, b) { if (a === b) return true; const k = kindOf(a), q = kindOf(b); if (k && q && k !== q) return false; const x = bases(a), y = bases(b); for (const v of x) if (y.has(v)) return true; return false; }
  const SLOT = new Set(['someone', 'somebody', 'something', 'somewhere']), END = new Set([...SLOT, 'doing', 'do']), HEAD = new Set([...SLOT, 'to', 'a', 'an', 'the', 'be']), OWN = new Set(['my', 'your', 'his', 'her', 'our', 'their', "one's"]);
  // 表現の芯：前と後ろの「someone・something・doing」などを外す。be used to（慣れている）は、used to（昔は〜した）と分けるため be を残す
  function core(en) { const t = norm(en).split(' ').filter(Boolean); let a = 0, b = t.length; while (b - a > 1 && END.has(t[b - 1])) b--; while (b - a > 1 && HEAD.has(t[a]) && !(t[a] === 'be' && t[a + 1] === 'used')) a++; return t.slice(a, b); }
  const tok = (p, w) => p === w || OWN.has(p) && OWN.has(w) || sameWord(p, w);
  // 文の中に、その表現が続けて出ているか。途中の someone・something は1〜3語
  function has(sentence, en) { const c = core(en), t = norm(sentence).split(' '); if (!c.length) return false; const go = (i, j) => { if (i === c.length) return true; if (j >= t.length) return false; if (SLOT.has(c[i])) return [1, 2, 3].some(n => j + n <= t.length && go(i + 1, j + n)); return tok(c[i], t[j]) && go(i + 1, j + 1); }; if (c.join(' ') === 'used to' && /\b(am|is|are|was|were|be|been|get|gets|getting|got|i'm|you're|he's|she's|we're|they're) (not |so |really )?used to\b/.test(norm(sentence))) return false; return t.some((_, j) => go(0, j)); }
  const same = (a, b) => { const x = core(a), y = core(b); return x.length > 0 && x.length === y.length && x.every((v, i) => SLOT.has(v) && SLOT.has(y[i]) || tok(v, y[i])); };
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
  /* もうあるか。確かなものだけを重複とし、似ているだけのものは出して知らせる
     mine＝マイ単語帳 / weak＝苦手 / have＝教材に、同じ表現がある → 出さない
     near＝教材の文の中に出てくる・入れた表現の一部と重なる → 出して、どこにあるかを添える（意味がちがうことがあるので、本人が決める） / new＝新しい */
  function look(item, weak) {
    const many = core(item.en).length > 1, L = mine(), m = L.find(p => same(p[1], item.en)); if (m) return { state: 'mine', en: m[1], where: 'マイ単語帳' };
    const W = Object.values((weak && weak.weak) || {}).filter(x => x.st === 'on'), k = W.find(x => same(x.better, item.en)); if (k) return { state: 'weak', en: k.better, where: '苦手' };
    const b = books().find(x => same(x[0], item.en)); if (b) return { state: 'have', en: b[0], where: b[1] };
    const w1 = many && W.find(x => has(x.better, item.en)), p = L.find(p => many && has(p[1], item.en) || core(p[1]).length > 1 && has(item.en, p[1])), c = many && books().find(x => has(x[0], item.en));
    return w1 ? { state: 'near', en: w1.better, where: '苦手の文' } : p ? { state: 'near', en: p[1], where: 'マイ単語帳' } : c ? { state: 'near', en: c[0], where: c[1] + 'の文' } : { state: 'new' };
  }
  const flat = s => String(s || '').replace(/[（(]/g, '「').replace(/[）)]/g, '」').replace(/〔|〕/g, '').replace(/\s+/g, ' ').trim();   // 補足のかっこは1組だけにする
  function row(x) { const ex = same(x.en, x.example || '') ? '' : [x.example, x.exampleJa ? flat(x.exampleJa) : ''].filter(Boolean).join(' '); return [w.EA.CUSTOM_CAT, x.en.trim(), flat(x.ja) + (x.why ? '（' + flat(x.why) + '）' : ''), (ex ? ex + ' ' : '') + '〔AI会話・' + (KINDS[x.kind] || KINDS.own) + '〕']; }
  function add(x) { if (!x || !/[a-z]/i.test(x.en || '') || !String(x.ja || '').trim()) return false; const l = mine(); if (l.some(p => same(p[1], x.en))) return false; l.unshift(row(x)); return w.EA.saveCustomPhrases(l) !== false; }
  // 取り消し：この印が付いたものだけを消す（前から本人が入れていたものは消さない）
  function remove(en) { const l = mine(), i = l.findIndex(p => p[1] === en && TAG.test(p[3] || '')); if (i < 0) return false; l.splice(i, 1); return w.EA.saveCustomPhrases(l) !== false; }
  // 会話から入れたものの一覧。瞬発カードや共通の復習とつなぐときの入口（いまは、まだつながない）
  function list() { return mine().map(p => { const m = TAG.exec(p[3] || ''); return m ? { en: p[1], ja: w.EA.splitJa(p[2]).main, why: w.EA.splitJa(p[2]).note, example: p[3].replace(TAG, '').trim(), kind: Object.keys(KINDS).find(k => KINDS[k] === m[1]) || 'own' } : null; }).filter(Boolean); }
  const known = () => { const D = w.LEARNING_COURSE_DATA, F = w.LEARNING_FLASH_DATA; return Array.from(new Set(((D && D.targets) || []).map(t => t.en).concat(F ? F.COLLOCS.map(x => x.chunk[0]).concat(F.PATTERNS.map(x => x.label)) : []))).slice(0, 80); };
  w.LEARNING_AI_WORDS = { KINDS, known, core, has, same, look, row, add, remove, list };
})(typeof window !== 'undefined' ? window : globalThis);
