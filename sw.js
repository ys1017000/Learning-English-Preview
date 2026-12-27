/* オフライン対応（v87〜：ネットワーク優先）
   自サイトのファイルは、まずネットから最新版を取りに行く（cache: 'no-cache'）。
   3秒以内に返ってこない・オフラインのときだけ、保存済み（キャッシュ）を使う。
   取れたファイルはキャッシュにも保存して、オフラインでも動くようにしておく。
   ※ アップデートのたびに CACHE 名と common.js の APP_VERSION を必ず一緒に上げる */
const CACHE = 'english-app-v197-p52';
const ASSETS = ['./', 'index.html', 'menu.html', 'course.html', 'learning-course.html', 'learning-flash.html', 'learning-flash.js', 'learning-flash-data.js', 'learning-course-data.js', 'learning-course-expansion.js', 'learning-course-more.js', 'learning-course-kit.js','learning-course-u02.js', 'learning-course-scenes.js', 'learning-course-explain.js', 'learning-course-engine.js', 'learning-ledger.js', 'learning-plan.js', 'drill.html', 'drill.js', 'drill-func.js', 'drill-verbs.js', 'drill-build.js', 'drill-talk.js', 'drill-ladder.js', 'hear.js', 'reply-data.js', 'reply.js', 'hear-data.js', 'drill-engine.js', 'deep-list.html', 'deep.html', 'deep.js', 'deep.css', 'deep-data.js', 'deep-engine.js', 'deep-home.js', 'learning-next.js', 'learning-progress.html', 'learning-ai-core.js', 'learning-ai-mock.js', 'learning-ai-link.js', 'learning-ai-words.js', 'learning-ai-record.js', 'ai-review.html', 'ai-check.html', 'ai-talk.html', 'course-unit.html', 'course-voice.js', 'course-steps-data.js', 'course-progress-data.js', 'course-test-data.js', 'course-contrast-data.js', 'course-context-data.js', 'course-review-data.js', 'pattern-review-data.js', 'course-production-data.js', 'course-application-data.js', 'course-fluency.html', 'course-fluency-data.js', 'course-dialogue.html', 'course-response-data.js', 'course-transform-data.js', 'course-tone-data.js', 'course-exercises.html', 'course-exercises-data.js', 'curriculum-data.js', 'curriculum-map.js', 'settings.html', 'quiz.html', 'writing.html', 'speaking.html', 'translator.html', 'recap.html',
  'scenes.html', 'plan.html', 'roleplay.html', 'mylist.html', 'topics.html', 'keepsake.html', 'dmnote.html', 'dm-data.js', 'usage-data.js', 'talk.html', 'talk-data.js', 'answer.html', 'letter.html', 'nihongo.html', 'diary.html', 'report.html', 'roadmap.html', 'roadmap-data.js', 'grammar.html', 'grammar-data.js', 'pattern.html', 'pattern-data.js', 'sukima.html', 'chunk.html', 'kudaki.html', 'kudaki-data.js', 'chunk-data.js', 'frame-data.js', 'nuance-data.js', 'swap-data.js', 'wordfam-data.js', 'chunkcard-data.js', 'katamari.html', 'iikae.html', 'iikae-data.js', 'tatenaoshi.html', 'tatenaoshi-data.js', 'grammar-tips-data.js', 'nuance-quiz-data.js', 'nuancequiz.html', 'listen.html', 'search.html', 'reading.html', 'longlisten.html', 'rephrase.html', 'kana-data.js', 'rephrase-data.js', 'reading-data.js', 'word-data.js', 'content.js', 'addword.html', 'phrases.html', 'common.js', 'common.css', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'ui-icons-core.webp', 'ui-icons-extra.webp', 'ui-icons-tools.webp', 'fuu-character.webp', 'achievement-medals.webp'];
const TIMEOUT = 3000;

// install：ASSETS を1つずつ入れる（1つ取れなくても止まらない）。古い保存を使わないよう cache: 'reload'
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async a => {
      try {
        const res = await fetch(new Request(a, { cache: 'reload' }));
        if (res && res.ok) await cache.put(new URL(a, self.registration.scope).href, res);
      } catch (err) { /* 取れなかったファイルは、使うときにネットから取る */ }
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// 自サイトのファイルだけ対象（翻訳・辞書などの外部APIは SW を通さない）
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const key = url.origin + url.pathname;          // ?v= などのクエリは無視して保存
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const fromNet = fetch(req, { cache: 'no-cache' }).then(res => {
      if (res && res.ok) { const copy = res.clone(); cache.put(key, copy).catch(() => {}); }
      return res;
    });
    try {
      // ネット優先。3秒たっても返ってこなければキャッシュへ
      const res = await Promise.race([fromNet, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), TIMEOUT))]);
      if (res && res.ok) return res;
      const cached = await cache.match(key);
      return cached || res;
    } catch (err) {
      e.waitUntil(fromNet.catch(() => {}));   // 遅れて届いたら保存だけしておく
      const cached = await cache.match(key);
      if (cached) return cached;
      if (req.mode === 'navigate') { const home = await cache.match(new URL('index.html', self.registration.scope).href); if (home) return home; }
      try { return await fromNet; } catch (e2) { return Response.error(); }
    }
  })());
});
