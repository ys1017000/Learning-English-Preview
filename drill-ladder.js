/* つないで言えるまで（D案。T-28、本人の承認 2026-12-26 20:54）。まず4組だけ。書き方は docs/DRILL-KIT.md
   前からある文か、新しい文かでは分けない。今の段階に合う文を置き、足りない所だけ新しく書く。
   1つの文：[種類, 英文（| で部品に分ける）, 日本語（文）, 英語の順の部品（| で分ける。1つなら省く）, 出どころ [ファイル, 文字] か 0（新しい文）]
   種類：p＝短い部品、j＝つなぐ（ゴールの文）、s＝部品を変える、o＝前に習った部品で別の文、r＝ヒントなしでゴール
   stage は3日分。check は復習で出す文（ゴールと、まだ練習していない部品）。talk は drill-talk.js と同じ形で、相手の一言は前からある文 */
(function (w) {
  'use strict';
  w.DRILL_LADDER = {
    getting: {
      stage: [[
        ['p', 'if you get tired', 'あなたが疲れたら', '', 0],
        ['p', 'if you get hungry', 'あなたがおなかすいたら', '', 0],
        ['p', 'just let me know', '遠慮なく言ってね', '', 0],
        ['j', 'If you get tired|, just let me know.', '疲れたら言ってね。', 'あなたが疲れたら|遠慮なく言ってね', ['pattern-data.js', "id: 'if-you-get'"]],
        ['s', 'If you get hungry|, just let me know.', 'おなかがすいたら言ってね。', 'おなかがすいたら|遠慮なく言ってね', ['pattern-data.js', "id: 'if-you-get'"]]
      ], [
        ['r', 'If you get tired|, just let me know.', '疲れたら言ってね。', '', ['pattern-data.js', "id: 'if-you-get'"]],
        ['o', 'If you get cold|, you can use my scarf.', '寒くなったら、私のマフラーを使っていいよ。', '寒くなったら|私のマフラーを使っていいよ', ['pattern-data.js', 'If you get cold, you can use my scarf.']]
      ], [
        ['o', "If I get tired|, I'll take a break.", '疲れたら、休むね。', '私が疲れたら|休むね', ['common.js', "If I get tired, I'll take a break."]],
        ['s', 'If you get sleepy|, just let me know.', '眠くなったら言ってね。', '眠くなったら|遠慮なく言ってね', ['pattern-data.js', "id: 'if-you-get'"]]
      ]],
      check: [
        ['r', 'If you get tired|, just let me know.', '疲れたら言ってね。', '', ['pattern-data.js', "id: 'if-you-get'"]],
        ['s', 'If you get bored|, just let me know.', '退屈になったら言ってね。', '退屈になったら|遠慮なく言ってね', ['pattern-data.js', "id: 'if-you-get'"]],
        ['s', 'If you get cold|, just let me know.', '寒くなったら言ってね。', '寒くなったら|遠慮なく言ってね', ['pattern-data.js', "id: 'if-you-get'"]]
      ],
      talk: ['Are you getting tired? Do you want to take a break?', '疲れてない？ちょっと休憩する？', ["I'm okay for now.", '今のところ大丈夫。'], ["If I get tired, I'll let you know.", '疲れたら言うね。'], ['Are you getting tired too?', 'あなたも疲れてきた？']], talkSrc: ['content.js', 'Are you getting tired? Do you want to take a break?']
    },
    havething: {
      stage: [[
        ['p', "I'd love to go", 'すごく行きたいんだけど', '', 0],
        ['p', 'but I have work tomorrow', 'でも、明日は仕事がある', '', 0],
        ['p', 'but I have plans tonight', 'でも、今夜は予定がある', '', 0],
        ['j', "I'd love to go|, but I have work tomorrow.", '行きたいんだけど、明日仕事なんだ。', '行きたいんだけど|明日は仕事がある', ['usage-data.js', "I'd love to go, but I have work tomorrow."]],
        ['s', "I'd love to go|, but I have plans tonight.", '行きたいんだけど、今夜は予定があるんだ。', '行きたいんだけど|今夜は予定がある', 0]
      ], [
        ['r', "I'd love to go|, but I have work tomorrow.", '行きたいんだけど、明日仕事なんだ。', '', ['usage-data.js', "I'd love to go, but I have work tomorrow."]],
        ['o', "Sorry, I already have plans that day.| How about Sunday?", 'ごめん、その日はもう予定があるんだ。日曜はどう？', 'ごめん、その日はもう予定がある|日曜はどう？', ['usage-data.js', 'Sorry, I already have plans that day. How about Sunday?']]
      ], [
        ['o', "I don't have time right now.| Can we talk after lunch?", '今は時間がないんだ。昼食の後に話せる？', '今は時間がない|昼食の後に話せる？', ['learning-course-expansion.js', "I don't have time right now. Can we talk after lunch?"]],
        ['s', "I'd love to go|, but I have a meeting today.", '行きたいんだけど、今日は会議があるんだ。', '行きたいんだけど|今日は会議がある', 0]
      ]],
      check: [
        ['r', "I'd love to go|, but I have work tomorrow.", '行きたいんだけど、明日仕事なんだ。', '', ['usage-data.js', "I'd love to go, but I have work tomorrow."]],
        ['s', "I'd love to come|, but I have work tomorrow.", 'そちらに行きたいんだけど、明日は仕事があるんだ。', 'そちらに行きたいんだけど|明日は仕事がある', 0],
        ['s', "I'd love to go|, but I don't have time.", '行きたいんだけど、時間がないんだ。', '行きたいんだけど|時間がない', 0]
      ],
      talk: ['Do you have time for a quick coffee?', 'さっとコーヒーを飲む時間はある？', ["I'd love to, but I have a meeting soon.", 'すごく行きたいんだけど、もうすぐ会議があるんだ。'], ["I'm free after five.", '5時からは空いてるよ。'], ['How about then?', 'そのころはどう？']], talkSrc: ['usage-data.js', 'Do you have time for a quick coffee?']
    },
    usual: {
      stage: [[
        ['p', 'I usually make breakfast', 'ふだんは朝食を作る', '', 0],
        ['p', 'I want to eat out', '外で食べたい', '', 0],
        ['p', 'but I want to eat out today', 'でも、今日は外で食べたい', '', 0],
        ['j', 'I usually make breakfast|, but I want to eat out today.', 'ふだんは朝食を作るけど、今日は外で食べたい。', 'ふだんは朝食を作る|でも、今日は外で食べたい', ['learning-course-expansion.js', 'I usually make breakfast, but I want to eat out today.']],
        ['s', 'I usually cook at home|, but I want to eat out today.', 'ふだんは家で料理するけど、今日は外で食べたい。', 'ふだんは家で料理する|でも、今日は外で食べたい', 0]
      ], [
        ['r', 'I usually make breakfast|, but I want to eat out today.', 'ふだんは朝食を作るけど、今日は外で食べたい。', '', ['learning-course-expansion.js', 'I usually make breakfast, but I want to eat out today.']],
        ['o', "I usually buy coffee|, but today I'll make it at home.", 'ふだんはコーヒーを買うけど、今日は家でいれるよ。', 'ふだんはコーヒーを買う|でも、今日は家でいれる', ['learning-course-expansion.js', "I usually buy coffee, but today I'll make it at home."]]
      ], [
        ['o', "I usually cook at home|, but I eat out when I'm short on time.", 'ふだんは家で料理するけど、時間がないときは外で食べる。', 'ふだんは家で料理する|でも、時間がないときは外で食べる', ['course-application-data.js', "I usually cook at home, but I eat out when I'm short on time."]],
        ['s', 'I usually walk to work|, but I want to take the train today.', 'ふだんは歩いて仕事に行くけど、今日は電車に乗りたい。', 'ふだんは歩いて仕事に行く|でも、今日は電車に乗りたい', 0]
      ]],
      check: [
        ['r', 'I usually make breakfast|, but I want to eat out today.', 'ふだんは朝食を作るけど、今日は外で食べたい。', '', ['learning-course-expansion.js', 'I usually make breakfast, but I want to eat out today.']],
        ['s', 'I usually get up early|, but I want to sleep in today.', 'ふだんは早起きするけど、今日は遅くまで寝ていたい。', 'ふだんは早起きする|でも、今日は遅くまで寝ていたい', 0],
        ['s', 'I usually drink coffee|, but I want some tea today.', 'ふだんはコーヒーを飲むけど、今日はお茶がいいな。', 'ふだんはコーヒーを飲む|でも、今日はお茶がいい', 0]
      ],
      talk: ['What do you usually do on weekends?', '週末はたいてい何してるの？', ['I usually go to cafes on weekends.', '週末はたいていカフェに行く。'], ['But I want to stay home this weekend.', 'でも、今週末は家にいたいな。'], ['What about you?', 'あなたは？']], talkSrc: ['grammar-data.js', 'What do you usually do on weekends?']
    },
    makething: {
      stage: [[
        ['p', 'before you get here', 'あなたが着くまでに', '', 0],
        ['p', 'before you get home', 'あなたが家に着くまでに', '', 0],
        ['p', "I'll make dinner", '夕食を作っておくね', '', ['learning-course-more.js', "I'll make dinner"]],
        ['j', "I'll make dinner| before you get here.", 'あなたが着くまでに、夕食を作っておくね。', '夕食を作っておくね|あなたが着くまでに', ['learning-course-more.js', "I'll make dinner before you get here."]],
        ['s', "I'll make some coffee| before you get here.", 'あなたが着くまでに、コーヒーをいれておくね。', 'コーヒーをいれておくね|あなたが着くまでに', 0]
      ], [
        ['r', "I'll make dinner| before you get here.", 'あなたが着くまでに、夕食を作っておくね。', '', ['learning-course-more.js', "I'll make dinner before you get here."]],
        ['o', "I'll make dinner| if you do the dishes.", 'お皿を洗ってくれるなら、私が夕食を作るよ。', '私が夕食を作るよ|お皿を洗ってくれるなら', ['learning-course-more.js', "I'll make dinner if you do the dishes."]]
      ], [
        ['o', "I'm making dinner tonight.| Is there anything you can't eat?", '今夜は夕食を作るよ。食べられないものはある？', '今夜は夕食を作るよ|食べられないものはある？', ['learning-course-more.js', "I'm making dinner tonight. Is there anything you can't eat?"]],
        ['s', "I'll make a reservation| before you get here.", 'あなたが着くまでに、予約しておくね。', '予約しておくね|あなたが着くまでに', 0]
      ]],
      check: [
        ['r', "I'll make dinner| before you get here.", 'あなたが着くまでに、夕食を作っておくね。', '', ['learning-course-more.js', "I'll make dinner before you get here."]],
        ['s', "I'll make a cake| before you get home.", 'あなたが家に着くまでに、ケーキを作っておくね。', 'ケーキを作っておくね|あなたが家に着くまでに', 0],
        ['s', "I'll make a list| before you get here.", 'あなたが着くまでに、リストを作っておくね。', 'リストを作っておくね|あなたが着くまでに', 0]
      ],
      talk: ['Can you make dinner tonight?', '今夜、夕食を作ってくれる？', ["Sure. I'll make dinner before you get home.", 'いいよ。あなたが家に着くまでに作っておくね。'], ['I bought some vegetables yesterday.', '昨日、野菜を買ったんだ。'], ['What time will you be back?', '何時ごろ帰る？']], talkSrc: ['learning-flash-data.js', 'Can you make dinner tonight?']
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
