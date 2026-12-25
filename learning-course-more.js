/* ユニット01の追加教材（v197-p3）。もとの教材の番号・記録は変えず、うしろに足すだけ。
   1. コロケーション21個の「基本文5・応用文10」。もとからある文は番号で割り当て、足りない分だけ新しい文を足す
   2. 意味を確かめる問題　3. 弱い音・つながる音の聞き取り　4. 複数の文で答える問題（「初めての場面で応用」に入る）
   英文は Claude が作成・確認。英語の母語話者の確認はまだ。弱い音が実際に弱く読まれるかは、実機で確かめる。 */
(function () {
  'use strict';
  const w = typeof window !== 'undefined' ? window : globalThis, D = w.LEARNING_COURSE_DATA;
  if (!D || !D.coreById || !D.addAnswerRef) return;
  // [組み合わせのID, 今ある基本文の番号, 今ある応用文の番号, [段階 b＝基本 / a＝応用, 場面, 和訳, 英文, 空欄（基本文だけ）]]
  const PHRASES = [
    ["make-food-coffee", [2,5,16], [26], [
      ["b","来客に、今コーヒーを淹れている途中だと伝える。","今コーヒーを淹れているところ。","I'm making coffee right now.","making coffee"],
      ["b","朝、まだ寝ている相手に、キッチンから声をかける。","コーヒーを淹れたよ。","I made some coffee.","made some coffee"],
      ["a","起きてきた相手に。もう用意してある。","コーヒーを淹れたから、好きに飲んでね。","I made some coffee, so help yourself."],
      ["a","眠そうな相手に、先に何かしてあげたい。","君が着替えている間にコーヒーを淹れるね。","I'll make some coffee while you get dressed."],
      ["a","朝のいつもの習慣を聞かれて。","起きたらまずコーヒーを淹れる。","I make coffee as soon as I get up."],
      ["a","相手も飲むなら、ついでに作りたい。","君も飲むなら、コーヒーを淹れるよ。","I'll make some coffee if you want some too."],
      ["a","コーヒーを頼まれたが、豆がない。","コーヒーを淹れたいけど、豆を切らしているんだ。","I want to make coffee, but we're out of beans."],
      ["a","夜おそく。相手が眠れなくなるのが心配。","コーヒーを淹れようか？ それとも、もう遅すぎる？","Should I make some coffee, or is it too late?"],
      ["a","家に来た友人に、好みを聞く。","コーヒーを淹れるね。ミルクは入れる？","I'll make some coffee. Do you take milk?"],
      ["a","朝、急いで家を出た理由を話す。","寝坊したから、コーヒーを淹れる時間がなかった。","I didn't have time to make coffee because I overslept."],
      ["a","相手が淹れてくれたコーヒーがおいしかった。","君が淹れてくれるコーヒーは、お店のよりおいしい。","The coffee you make is better than the coffee at the café."]
    ]],
    ["make-food-dinner", [7,17,24], [], [
      ["b","電話に出られなかった理由を、今の様子で伝える。","今、夕食を作っているところ。","I'm making dinner right now.","making dinner"],
      ["b","今夜の予定を聞かれた。","今夜は僕が夕食を作るよ。","I'm making dinner tonight.","making dinner"],
      ["a","仕事帰りの相手に、着いたらすぐ食べられると伝える。","君が着くまでに夕食を作っておくね。","I'll make dinner before you get here."],
      ["a","家事を分けたい。自分が作る代わりに頼む。","お皿を洗ってくれるなら、僕が夕食を作るよ。","I'll make dinner if you do the dishes."],
      ["a","二人とも疲れている。作らない提案をする。","疲れすぎて夕食を作れないよ。何か頼もう。","I'm too tired to make dinner. Let's order something."],
      ["a","家での時間の過ごし方を提案する。","一緒に夕食を作って、そのあと映画を見よう。","Let's make dinner together and then watch a movie."],
      ["a","帰りが遅くなり、相手が作ってくれていた。","夕食を作ってくれてありがとう。すごくおなかがすいていたんだ。","Thank you for making dinner. I was so hungry."],
      ["a","ふだんの家事の分担を聞かれて。","平日は僕が夕食を作って、週末は彼女が作る。","I make dinner on weekdays, and she makes it on weekends."],
      ["a","相手の好き嫌いを先に知りたい。","今夜は夕食を作るよ。食べられないものはある？","I'm making dinner tonight. Is there anything you can't eat?"],
      ["a","夕方、電話に気づかなかった。","電話をくれたとき、夕食を作っていたんだ。","I was making dinner when you called."],
      ["a","相手が夕食を作ると言ってくれたが、冷蔵庫が空。","夕食を作る前に、買い物に行かないと。","We need to go shopping before we make dinner."],
      ["a","料理が苦手だと正直に言いつつ、やる気を見せる。","料理は得意じゃないけど、今夜は僕が夕食を作りたい。","I'm not a great cook, but I want to make dinner tonight."]
    ]],
    ["make-person-drink", [1,18,24], [14,26], [
      ["b","来たばかりの友人に、のどがかわいていないか気づかう。","何か飲み物を作ろうか？","Can I make you a drink?","make you a drink"],
      ["b","パーティーで、友人が親切にしてくれた。","彼女が飲み物を作ってくれた。","She made me a drink.","made me a drink"],
      ["a","外から帰ってきた相手。寒そうにしている。","温かい飲み物を作るから、座ってて。","Sit down and I'll make you a hot drink."],
      ["a","キッチンに立ったついでに。","お茶を淹れているところ。君の分も淹れようか？","I'm making some tea. Can I make you some too?"],
      ["a","のどが痛いと言う相手に。","のどが痛いなら、はちみつ入りのお茶を淹れるよ。","If your throat hurts, I'll make you some tea with honey."],
      ["a","パーティーで、もてなす側の自分が忙しい。","みんなに飲み物を作っていて、まだ何も食べていない。","I've been making drinks for everyone, so I haven't eaten yet."],
      ["a","お酒を飲めない友人に気づかう。","お酒の入っていない飲み物を作ってあげられるよ。","I can make you a drink without any alcohol in it."],
      ["a","仕事で落ちこんでいた日に、家族がしてくれたこと。","仕事から帰ったら、姉がココアを作ってくれた。","My sister made me some cocoa when I got home from work."],
      ["a","飲み物を頼まれたが、手が離せない。","飲み物を作ってあげたいけど、今は手が離せないんだ。","I'd make you a drink, but I'm in the middle of something."],
      ["a","初めて作る飲み物の感想を聞きたい。","君に飲み物を作ったよ。甘すぎたら言ってね。","I made you a drink. Tell me if it's too sweet."]
    ]],
    ["buy-for-ticket", [2,5,10,21], [14], [
      ["b","駅に着いたが、まだ電車に乗れない。","まず切符を買わないと。","I need to buy a ticket first.","buy a ticket"],
      ["a","人気のライブ。相手がのんびりしている。","売り切れる前にチケットを買ったほうがいいよ。","You should buy a ticket before they sell out."],
      ["a","待ち合わせに少し遅れる相手へ。","先に君のチケットも買っておくから、急がなくていいよ。","I'll buy your ticket too, so don't rush."],
      ["a","当日でも入れるか、美術館の人に聞く。","チケットは今日ここで買えますか？ それとも予約が必要ですか？","Can I buy a ticket here today, or do I need a reservation?"],
      ["a","安く行けた理由を話す。","早めにチケットを買ったから、安かったんだ。","I bought my ticket early, so it was cheap."],
      ["a","行きたいが、休みが取れるか分からない。","休みが取れたら、チケットを買うよ。","I'll buy a ticket if I can get the day off."],
      ["a","チケットを二枚買ったが、友人が来られなくなった。","チケットを二枚買ったけど、友達が来られなくなった。一緒に行かない？","I bought two tickets, but my friend can't make it. Do you want to come?"],
      ["a","改札前で、買い方が分からない様子の旅行者に。","切符を買うのを手伝いましょうか？ あの機械で買えますよ。","Do you need help buying a ticket? You can use that machine."],
      ["a","映画の前に、席の希望を聞く。","今チケットを買うところ。前と後ろ、どっちがいい？","I'm buying the tickets now. Do you want to sit in the front or the back?"],
      ["a","電車の時間がせまっている。相手は先に行ける。","切符を買ってくるから、先に行ってて。","I'll go buy a ticket. You can go ahead."]
    ]],
    ["buy-for-drink", [20,24,25], [27,28], [
      ["b","自動販売機の前で。友人の分も買うつもり。","飲み物を買ってあげるよ。","Let me buy you a drink.","buy you a drink"],
      ["b","暑い日に、駅でしたことを話す。","駅で飲み物を買った。","I bought a drink at the station.","bought a drink"],
      ["a","映画が始まるまで少し時間がある。","映画が始まる前に、飲み物を買おう。","Let's buy a drink before the movie starts."],
      ["a","手伝ってくれた友人にお礼がしたい。","すごく助かったよ。飲み物をおごらせて。","You helped me a lot. Let me buy you a drink."],
      ["a","前におごってもらったので、今度は自分の番。","前回は君が払ってくれたから、今日は僕が飲み物を買うね。","You paid last time, so I'll buy the drinks today."],
      ["a","財布を忘れたことに気づいた。","財布を忘れたんだ。飲み物を買ってもらってもいい？","I forgot my wallet. Could you buy me a drink?"],
      ["a","散歩の途中。相手が疲れてきた様子。","飲み物を買って、あそこに座ろうよ。","Let's buy some drinks and sit over there."],
      ["a","飲み物を買いに行くが、相手の好みが分からない。","飲み物を買ってくるね。冷たいのと温かいの、どっちがいい？","I'm going to buy some drinks. Do you want something hot or cold?"],
      ["a","水筒を持ってきた理由を話す。","いつも飲み物を買うとお金がかかるから、水筒を持ってきた。","I brought a water bottle because buying drinks every day is expensive."],
      ["a","会場の中は高いと知っている。","中は高いから、ここで飲み物を買ったほうがいいよ。","We should buy our drinks here because they're expensive inside."]
    ]],
    ["give-hand-hand", [0,1,2,3,5], [13,14,26,28,29], [
      ["a","相手が料理中。自分は今の用事がもうすぐ終わる。","これが終わったら手伝うよ。","I'll give you a hand when I finish this."],
      ["a","引っ越しの日、友人が来てくれたおかげで早く終わった。","君が手伝ってくれなかったら、まだ終わっていなかったよ。","If you hadn't given me a hand, I'd still be working."],
      ["a","手伝いたいが、やり方を知らない。","手伝いたいんだけど、何をすればいいか分からないんだ。","I'd like to give you a hand, but I don't know what to do."],
      ["a","重い荷物を一人で運ぼうとしている相手に。","一人で運ばないで。今手伝うから。","Don't carry that alone. I'll give you a hand."],
      ["a","前に手伝ってもらった友人が、今度は困っている。","前に手伝ってくれたから、今度は僕が手伝うよ。","You gave me a hand last time, so it's my turn now."]
    ]],
    ["give-hand-help-with", [25], [], [
      ["b","家族の夜の様子を聞かれて。","弟の宿題を手伝っているところ。","I'm helping my brother with his homework.","helping my brother with his homework"],
      ["b","昨日の夜、何をしていたか聞かれて。","昨日、娘の宿題を手伝った。","I helped my daughter with her homework yesterday.","helped my daughter with her homework"],
      ["b","友人が日本語の宿題で困っている。","宿題を手伝おうか？","Can I help you with your homework?","help you with your homework"],
      ["b","子どものころの話。","父がよく宿題を手伝ってくれた。","My dad often helped me with my homework.","helped me with my homework"],
      ["a","相手の宿題は、自分の得意な科目だった。","日本語の宿題なら手伝えるよ。","I can help you with your homework if it's Japanese."],
      ["a","宿題を手伝うが、答えは教えたくない。","宿題は手伝うけど、答えは教えないよ。","I'll help you with your homework, but I won't give you the answers."],
      ["a","電話を切りたい。子どもが待っている。","もう行かないと。息子の宿題を手伝うって約束したんだ。","I have to go. I promised to help my son with his homework."],
      ["a","宿題を手伝ってもらい、よく分かるようになった。","宿題を手伝ってくれてありがとう。やっと分かったよ。","Thanks for helping me with my homework. I finally get it."],
      ["a","夕食の準備と宿題。二人で分けたい。","僕が夕食を作る間、宿題を手伝ってあげてくれる？","Can you help her with her homework while I make dinner?"],
      ["a","手伝いたかったが、難しすぎた。","数学の宿題を手伝おうとしたけど、難しすぎた。","I tried to help him with his math homework, but it was too hard."],
      ["a","オンラインで宿題を見てほしい。","今夜時間があったら、英語の宿題を手伝ってくれる？","If you have time tonight, could you help me with my English homework?"],
      ["a","留学中の友人が毎晩遅くまで勉強している理由。","宿題を手伝ってくれる人がいないから、大変なんだって。","It's hard for her because nobody can help her with her homework."],
      ["a","宿題を手伝うのは、食事のあとにしたい。","先に食べよう。そのあと宿題を手伝うよ。","Let's eat first. I'll help you with your homework after that."],
      ["a","宿題を手伝いながら、自分も勉強になった話。","妹の宿題を手伝うと、僕も勉強になる。","When I help my sister with her homework, I learn something too."]
    ]],
    ["send-message", [29], [16,28], [
      ["b","返事がまだ来ない友人のことを話す。","昨日、彼にメッセージを送った。","I sent him a message yesterday.","sent him a message"],
      ["b","別れぎわ。このあとの連絡のしかたを伝える。","あとでメッセージを送るね。","I'll send you a message later.","send you a message"],
      ["b","連絡が来たか確かめたい。","僕にメッセージを送った？","Did you send me a message?","send me a message"],
      ["b","まだ知らせていないことに気づいた。","彼女にまだメッセージを送っていない。","I haven't sent her a message yet.","sent her a message"],
      ["a","電話に出られない時間がある。","仕事中は電話に出られないから、メッセージを送って。","I can't answer the phone at work, so send me a message."],
      ["a","返信がおそくなったことを謝る。","返事が遅くてごめん。メッセージを送ってくれたとき、寝ていたんだ。","Sorry for the late reply. I was asleep when you sent me that message."],
      ["a","夜おそくに連絡してよかったか気になる。","こんなに遅くにメッセージを送ってごめん。起こしちゃった？","Sorry for sending you a message so late. Did I wake you up?"],
      ["a","一日の終わりに、相手からの連絡がうれしい。","君がメッセージを送ってくれると、元気が出る。","I feel better when you send me a message."],
      ["a","まちがった相手に送ってしまった。","ちがう人にメッセージを送っちゃった。はずかしい。","I sent a message to the wrong person. I'm so embarrassed."],
      ["a","言いたいことを英語でうまく書けなかった。","君にメッセージを送りたかったけど、何て書けばいいか分からなかった。","I wanted to send you a message, but I didn't know what to say."],
      ["a","約束の時間に来ない友人について相談する。","メッセージを送ったけど、返事がないんだ。電話したほうがいいかな？","I sent her a message, but she hasn't replied. Should I call her?"],
      ["a","忙しい相手に、急がなくていいと伝える。","時間があるときにメッセージを送って。急がないよ。","Send me a message when you have time. There's no rush."]
    ]],
    ["send-email", [17,30,31], [35], [
      ["b","相手に、店への連絡を頼みたい。","お店にメールを送ってくれる？","Can you send the restaurant an email?","send the restaurant an email"],
      ["b","もう連絡したかと聞かれた。","昨日、彼女にメールを送ったよ。","I sent her an email yesterday.","sent her an email"],
      ["a","ホテルから返事が来ない。","ホテルにメールを送ったけど、まだ返事が来ない。","I sent the hotel an email, but they haven't replied yet."],
      ["a","電話が苦手なので、別の方法にしたい。","電話は苦手だから、メールを送るよ。","I don't like calling people, so I'll send them an email."],
      ["a","くわしいことは長くなる。","話すと長いから、今夜メールを送るね。","It's a long story, so I'll send you an email tonight."],
      ["a","席を予約したいが、サイトが動かない。","サイトが動かないなら、お店にメールを送ってみたら？","If the website isn't working, why don't you send them an email?"],
      ["a","メールが届いたか確かめたい。","さっきメールを送ったんだ。届いたか見てくれる？","I just sent you an email. Can you check if you got it?"],
      ["a","送る前に、英語を見てほしい。","このメールを送る前に、英語を見てもらえる？","Could you check my English before I send this email?"],
      ["a","送ったあとで、まちがいに気づいた。","メールを送ったあとに、まちがいに気づいた。","I noticed a mistake after I sent the email."],
      ["a","仕事のあと、すぐに帰れない理由。","帰る前に、あと一通メールを送らないといけない。","I have to send one more email before I go home."],
      ["a","休みの日にも仕事のメールが来る。","上司は週末でもメールを送ってくる。ちょっとつかれるよ。","My boss sends me emails even on weekends. It's a little tiring."]
    ]],
    ["send-photo", [2,9,12,18], [14,37], [
      ["b","相手の旅行のようすが見たい。","写真を何枚か送って。","Send me some photos.","Send me some photos"],
      ["a","きれいな景色を見て、相手を思い出した。","君が好きそうだと思って、この写真を送ったよ。","I sent you this photo because I thought you'd like it."],
      ["a","旅行に行く相手に。ようすを知りたい。","着いたら写真を送ってね。","Send me a photo when you get there."],
      ["a","二人でとった写真を、自分も持っていたい。","さっき撮った写真を送ってくれる？ すごく気に入ったんだ。","Could you send me the photo we just took? I love it."],
      ["a","店で、どちらを買うか迷っている。","写真を二枚送るね。どっちがいいか教えて。","I'll send you two photos. Tell me which one you like."],
      ["a","電波が悪く、写真が送れなかった。","写真を送ろうとしたけど、電波が悪かった。","I tried to send you a photo, but the connection was bad."],
      ["a","料理の写真をほめられた。","作ったものの写真を母に送ったら、おどろいていた。","When I sent my mom a photo of my cooking, she was surprised."],
      ["a","写真を人に送る前に、許可をもらう。","この写真を友達に送ってもいい？ 君も写っているから。","Can I send this photo to my friend? You're in it too."],
      ["a","前に送った写真の場所をたずねられた。","先週送った写真、覚えてる？ ここがその場所だよ。","Remember the photo I sent you last week? This is the place."]
    ]],
    ["send-link", [0,19,32], [], [
      ["b","おもしろい動画の話になった。","その動画のリンクを送って。","Send me the link to the video.","Send me the link"],
      ["b","まちがえたことに気づいた。","ちがうリンクを送っちゃった。","I sent you the wrong link.","sent you the wrong link"],
      ["a","店の名前を思い出せない。","店の名前を忘れたから、あとでリンクを送るね。","I forgot the name of the place, so I'll send you the link later."],
      ["a","リンクを送ってもらったが、開けない。","君が送ってくれたリンクが開かないんだ。","The link you sent me doesn't work."],
      ["a","レストランを二つ見つけた。相手に選んでほしい。","リンクを二つ送るね。好きなほうを選んで。","I'll send you two links. Pick the one you like."],
      ["a","オンラインで会う約束。始まる前に送る。","始まる五分前にリンクを送るね。","I'll send you the link five minutes before we start."],
      ["a","相手が探しものをしている。見つけたら教えたい。","いいのを見つけたら、リンクを送るよ。","If I find a good one, I'll send you the link."],
      ["a","前に送ったリンクが見つからない。","リンクをもう一回送ってくれる？ 見つからないんだ。","Could you send me the link again? I can't find it."],
      ["a","曲をすすめたい。感想も聞きたい。","好きな曲のリンクを送ったよ。どう思うか教えて。","I sent you a link to a song I like. Tell me what you think."],
      ["a","友人にも同じ情報を知らせたい。","君がくれたリンクを妹にも送ったら、よろこんでいた。","I sent my sister the link you gave me, and she loved it."],
      ["a","相手はもう予約をすませたと思っていた。","リンクは送ったけど、彼はまだ予約していない。","I sent him the link, but he hasn't booked it yet."],
      ["a","言葉で道を説明するのがむずかしい。","説明しにくいから、地図のリンクを送るね。","It's hard to explain, so I'll send you a link to the map."]
    ]],
    ["send-file", [1,20,33], [], [
      ["b","相手がファイルを待っている。","今すぐファイルを送るよ。","I'll send you the file right now.","send you the file"],
      ["b","相手が、資料をまだ持っていないと言う。","昨日、君にファイルを送ったよ。","I sent you the file yesterday.","sent you the file"],
      ["a","大きすぎて、メールで送れない。","ファイルが大きすぎて、メールで送れなかった。","I couldn't send the file by email because it was too big."],
      ["a","送ったあとに、古いものだと気づいた。","古いファイルを送ってしまった。すぐに新しいのを送るね。","I sent you the old file. I'll send the new one right away."],
      ["a","会議の前に目を通してほしい。","会議の前に読めるように、ファイルを送っておくね。","I'll send you the file so you can read it before the meeting."],
      ["a","外にいて、パソコンがない。","家に着いたらファイルを送るね。今、外にいるんだ。","I'll send you the file when I get home. I'm out right now."],
      ["a","送ってもらったファイルが開けない。","送ってくれたファイルが開けないんだ。写真で送ってくれる？","I can't open the file you sent me. Could you send a photo instead?"],
      ["a","同僚に急ぎで頼む。理由もつける。","今日中に必要なので、ファイルを送ってもらえますか？","Could you send me the file? I need it by the end of the day."],
      ["a","だれに送ればよいか分からない。","このファイルをだれに送ればいいか分かる？","Do you know who I should send this file to?"],
      ["a","まだ完成していないが、先に見せたい。","まだ終わっていないけど、今あるファイルを送るね。","It's not finished yet, but I'll send you the file I have."],
      ["a","相手から何も連絡がない。届いたか心配。","月曜にファイルを送ったんだけど、届いた？","I sent you the file on Monday. Did you get it?"],
      ["a","送る前に、中身を確かめたい。","ファイルを送る前に、もう一度確認させて。","Let me check it again before I send you the file."]
    ]],
    ["tell-let-know", [], [19,28,29,31], [
      ["b","まだ予定が決まっていない。","明日知らせるね。","I'll let you know tomorrow.","let you know"],
      ["b","来週の都合を教えてほしい。","金曜までに知らせてね。","Please let me know by Friday.","let me know"],
      ["b","変更を、まだ相手に伝えていない。","彼にまだ知らせていない。","I haven't let him know yet.","let him know"],
      ["b","知らせてくれたことにお礼を言う。","知らせてくれてありがとう。","Thanks for letting me know.","letting me know"],
      ["b","自分から店に連絡するつもり。","お店には僕が知らせるよ。","I'll let the restaurant know.","let the restaurant know"],
      ["a","仕事が何時に終わるか、まだ分からない。","仕事が終わったらすぐ知らせるね。","I'll let you know as soon as I finish work."],
      ["a","相手が、一人で遠くまで帰る。","心配だから、家に着いたら知らせてね。","Let me know when you get home so I don't worry."],
      ["a","手伝いを断られたが、気にかけている。","今は大丈夫でも、手伝いが必要になったら知らせて。","You may be fine now, but let me know if you need help."],
      ["a","料理を出した。味が心配。","からすぎたら教えてね。別のものを作れるから。","Let me know if it's too spicy. I can make something else."],
      ["a","旅行の日を決めたい。まだ休みが分からない。","休みの日が分かったら、知らせるね。","I'll let you know when I find out my days off."],
      ["a","友人が、急に来られなくなった。連絡がなかった。","来られないなら、もっと早く知らせてほしかった。","I wish you had let me know earlier that you couldn't come."]
    ]],
    ["say-again", [17,24,25], [], [
      ["b","相手の話を聞きのがした。名前だけもう一度。","名前をもう一度言ってもらえますか？","Could you say your name again?","say your name again"],
      ["b","何度も言われて、少しうんざりしている。","それ、もう言わないで。","Don't say that again.","say that again"],
      ["a","早口で聞き取れなかった。","もう少しゆっくり、もう一度言ってくれる？ 聞き取れなかった。","Could you say that again a little slower? I didn't catch it."],
      ["a","まわりがうるさい店の中で。","ここはうるさいね。もう一度言ってくれる？","It's really noisy in here. Can you say that again?"],
      ["a","発音をまねしたい。","その言葉をもう一度言ってくれる？ 発音を練習したいんだ。","Can you say that word again? I want to practice it."],
      ["a","うれしいことを言われた。もう一度聞きたい。","もう一度言って。うれしかったから。","Say that again. It made me happy."],
      ["a","電話の声がとぎれた。","音が切れちゃった。最後に言ったことを、もう一度言ってくれる？","You cut out for a second. Can you say the last thing again?"],
      ["a","何回も聞き返して、申し訳なく思っている。","何度もごめんね。もう一度言ってもらえる？","I'm sorry to keep asking, but could you say it again?"],
      ["a","相手が気づくまで、くり返した話。","彼に聞こえていなかったから、もう一度言った。","I said it again because he didn't hear me."],
      ["a","相手が、また夜おそくまで仕事をしている。前にも声をかけた。","前にも言ったけど、もう一度言うね。無理しないで。","I've said this before, but I'll say it again. Don't push yourself too hard."],
      ["a","相手の国の言葉を教えてもらっている。","「おはよう」をもう一度言って。そのあと、まねしてみる。","Say \"good morning\" again, and I'll try to copy you."],
      ["a","相手がじょうだんを言ったのか分からない。","もう一度言ってくれる？ じょうだんなのか分からなくて。","Can you say that again? I'm not sure if you're joking."]
    ]],
    ["ask-for", [16], [], [
      ["b","家族の外出前。用事を頼まれた。","母が僕に頼みごとをしてきた。","My mom asked me for a favor.","asked me for a favor"],
      ["b","人に頼るのが苦手だと話す。","人に頼みごとをするのは苦手なんだ。","I don't like asking people for favors.","asking people for favors"],
      ["b","今日したことを話す。","隣の人に頼みごとをした。","I asked my neighbor for a favor.","asked my neighbor for a favor"],
      ["b","友人が、めずらしく自分を頼ってきた。","彼が僕に頼みごとをするのはめずらしい。","He rarely asks me for favors.","asks me for favors"],
      ["a","大きな頼みではないと、先に伝える。","頼みごとをしてもいい？ 五分で終わるから。","Can I ask you for a favor? It'll only take five minutes."],
      ["a","相手が忙しそう。じゃまにならないか気になる。","忙しくなければ、頼みごとをしてもいい？","If you're not busy, can I ask you for a favor?"],
      ["a","今週末、車が必要になった。","頼みごとがあるんだ。土曜に車を貸してもらえる？","I need to ask you for a favor. Could I borrow your car on Saturday?"],
      ["a","断られてもかまわないと伝えたい。","頼みごとをしたいんだけど、無理なら断ってね。","I want to ask you for a favor, but you can say no."],
      ["a","前に助けたので、今度は頼みやすい。","前に手伝ってあげたから、彼に頼みごとをしてみるよ。","I helped him before, so I'll ask him for a favor."],
      ["a","旅行の前。留守の間、植物をどうするのか聞かれた。","お隣さんに頼みごとをしたんだ。留守の間、植物に水をやってくれるって。","I asked my neighbor for a favor. She'll water my plants while I'm away."],
      ["a","頼みごとをした相手が、すぐに引き受けてくれた。","彼女に頼みごとをしたら、すぐに「いいよ」と言ってくれた。","When I asked her for a favor, she said yes right away."],
      ["a","いつも頼ってばかりだと気づいた。","君に頼みごとばかりしてるね。今度は僕が何かするよ。","I'm always asking you for favors. Let me do something for you."],
      ["a","困っている相手に、遠慮しないでほしい。","いつでも頼みごとをしてね。全然かまわないから。","You can always ask me for a favor. I don't mind at all."],
      ["a","頼みごとをしたかったが、言い出せなかった。","彼に頼みごとをしたかったけど、つかれているように見えた。","I wanted to ask him for a favor, but he looked tired."]
    ]],
    ["bring-document", [21,24,25], [], [
      ["b","受付で、足りないものに気づいた。","書類を持ってくるのを忘れた。","I forgot to bring the document.","bring the document"],
      ["b","窓口に行く前に、必要なものを聞く。","どの書類を持っていけばいいですか？","Which documents should I bring?","documents should I bring"],
      ["a","手続きの日。二つとも必要。","書類とパスポートを持ってきてください。","Please bring the documents and your passport."],
      ["a","印刷したものが必要か聞く。","書類を持っていったほうがいい？ それともメールで送ればいい？","Should I bring the document, or can I just email it?"],
      ["a","会うときに、直接わたしたい。","明日会うときに書類を持っていくね。","I'll bring the document when I see you tomorrow."],
      ["a","忘れたので、手続きが進まなかった。","書類を持ってこなかったから、また来ないといけない。","I didn't bring the documents, so I have to come back."],
      ["a","相手が書類を忘れたと言っている。","書類を持ってこなくても大丈夫。写しがあるから。","It's fine if you didn't bring the document. I have a copy."],
      ["a","役所の入口に着いた。中に入る前に、相手に確かめる。","書類、持ってきた？ 入る前に確認しよう。","Did you bring the documents? Let's check before we go in."],
      ["a","会議で、同僚が助けてくれた。","僕が忘れたから、同僚が書類を持ってきてくれた。","I forgot, so my coworker brought the document for me."],
      ["a","何を持っていくか、念のため多めにする。","どれが必要か分からなかったから、書類を全部持ってきた。","I brought all the documents because I didn't know which ones I needed."],
      ["a","会ってすぐ。持ってきた書類に、相手のサインがほしい。","書類を持ってきたよ。ここにサインしてくれる？","I brought the document. Could you sign here?"],
      ["a","相手に、サインをしてもらう書類をわたした。終わったら持ってきてほしい。","サインが終わったら、書類を持ってきてもらえますか？","Could you bring me the document when you've signed it?"]
    ]],
    ["bring-umbrella", [26], [17,27], [
      ["b","空がくもってきた。出かける相手に。","傘を持っていったほうがいいよ。","You should take an umbrella.","take an umbrella"],
      ["b","出かけるところ。空を見て決めた。","傘を持っていくね。","I'll take an umbrella.","take an umbrella"],
      ["b","相手が手ぶらで出ようとしている。","傘を持っていかないの？","Aren't you taking an umbrella?","taking an umbrella"],
      ["b","いつもの習慣を話す。","いつも傘を持っていく。","I always take an umbrella with me.","take an umbrella"],
      ["a","天気予報を見て伝える。","午後から雨みたいだから、傘を持っていって。","It's going to rain this afternoon, so take an umbrella."],
      ["a","荷物をへらしたい。","晴れているなら、傘は持っていかなくていいよね。","If it's sunny, we don't need to take an umbrella."],
      ["a","傘を持っていったのに、雨がふらなかった。","傘を持っていったけど、結局雨はふらなかった。","I took an umbrella, but it didn't rain after all."],
      ["a","ぬれて帰ってきた理由。","傘を持っていくのを忘れて、びしょぬれになった。","I forgot to take an umbrella and got soaked."],
      ["a","傘が一本しかない。二人で入ればいい。","傘を一本持っていって、二人で使おう。","Let's take one umbrella and share it."],
      ["a","急に雨がふってきた。自分は家にいる。","僕の傘を持っていって。今日はもう出かけないから。","Take my umbrella. I'm not going out again today."],
      ["a","出かけた家族のことが心配。","外は大雨なのに、彼女は傘を持っていかなかった。","It's raining hard, but she didn't take an umbrella."],
      ["a","明日の観光の準備。","明日は歩き回るから、軽い傘を持っていこう。","We'll be walking around tomorrow, so let's take a light umbrella."]
    ]],
    ["pick-up-person", [0,1,2,3,5], [11,12,13,14,23,26,27,28,29], [
      ["a","電車が遅れるかもしれない相手に。","電車が遅れても心配しないで。何時でも迎えに行くよ。","Don't worry if your train is late. I'll pick you up anytime."]
    ]],
    ["pick-up-drop-off", [18,24,25], [27], [
      ["b","車で送ってもらっている。降りたい場所を伝える。","ここで降ろしてもらえる？","Can you drop me off here?","drop me off"],
      ["b","今朝したことを話す。","今朝、彼女を職場まで送った。","I dropped her off at work this morning.","dropped her off"],
      ["a","駅は帰り道の途中にある。","帰り道だから、駅で降ろしてあげるよ。","The station is on my way home, so I'll drop you off there."],
      ["a","雨がひどい。入口の近くまで行きたい。","ぬれないように、入口の前で降ろすね。","I'll drop you off by the entrance so you don't get wet."],
      ["a","先に友人を送ってから、自分も向かう。","友達を家に送ってから、そっちに行くね。","I'll drop my friend off at home and then come over."],
      ["a","駐車場が見つからない。","先に君を降ろして、駐車場を探すよ。","I'll drop you off first and look for parking."],
      ["a","朝の予定が合わないか聞く。","仕事に行く途中で、僕を駅で降ろしてもらえる？","Could you drop me off at the station on your way to work?"],
      ["a","送ってもらったお礼。もう家に着いた。","家まで送ってくれてありがとう。気をつけて帰ってね。","Thanks for dropping me off. Get home safe."],
      ["a","遅れた理由。先に家族を送っていた。","息子を学校に送っていたから、遅れたんだ。","I'm late because I had to drop my son off at school."],
      ["a","時間が早すぎないか気にしている。","九時に降ろしたら、早すぎる？","Is it too early if I drop you off at nine?"],
      ["a","送ると言ってくれたが、近いので歩ける。","ここで降ろしてくれれば大丈夫。あとは歩けるから。","You can drop me off here. I can walk the rest of the way."]
    ]],
    ["care-person", [0,1,2,3,6], [5,13,14,23,25], [
      ["a","体調が悪い相手に。家のことは気にしないでほしい。","ゆっくり休んで。夕食は僕がやるから。","Get some rest. I'll take care of dinner."],
      ["a","忙しそうな相手。仕事を一つ引き受ける。","忙しいなら、それは僕がやっておくよ。","If you're busy, I can take care of that for you."],
      ["a","かぜをひいたとき、相手がそばにいてくれた。","病気のとき、世話をしてくれてありがとう。","Thank you for taking care of me when I was sick."],
      ["a","働きすぎの相手が心配。","仕事も大事だけど、自分のことも大切にしてね。","Work is important, but you need to take care of yourself too."],
      ["a","旅行の準備を分けたい。","僕がホテルをやるから、電車の切符は君にお願いしてもいい？","I'll take care of the hotel. Can you take care of the train tickets?"]
    ]],
    ["care-deal-with", [17,24], [22,26,28], [
      ["b","今、手がはなせない理由。","今、仕事の問題に対応しているところ。","I'm dealing with a problem at work.","dealing with a problem"],
      ["b","どうすればよいか、相手に相談する。","この問題にどう対処すればいい？","How should I deal with this problem?","deal with this problem"],
      ["b","昨日の夜の話。もう片づいた。","昨日の夜、その問題に対処した。","I dealt with the problem last night.","dealt with the problem"],
      ["a","つかれていて、今は考えられない。","今日はつかれたから、この問題は明日やろう。","I'm tired, so let's deal with this problem tomorrow."],
      ["a","相手が一人で悩んでいる。","一人でかかえないで。一緒にその問題に向き合おう。","You're not alone. We can deal with this problem together."],
      ["a","小さいうちに、手を打ちたい。","大きくなる前に、その問題に対処したほうがいい。","We should deal with the problem before it gets bigger."],
      ["a","返事が遅れた理由を話す。","返事が遅くてごめん。仕事で問題に対応していたんだ。","Sorry I didn't reply sooner. I was dealing with a problem at work."],
      ["a","同じような問題を前にも経験した。","前にも同じような問題に対処したことがあるから、心配しないで。","I've dealt with this kind of problem before, so don't worry."],
      ["a","だれに言えばよいか分からない。","この問題にはだれが対応してくれるのか、知ってる？","Do you know who can deal with this problem?"],
      ["a","友人のよいところを話す。","彼女は問題が起きても、落ち着いて対処する。","She stays calm when she has to deal with a problem."]
    ]]
  ];
  // [表現, 状況, 英文, 正解の意味, ほかの選択肢1, ほかの選択肢2, 理由]
  const MEANS = [
    ["make-food","「夕食はどうしたの？」と聞かれた相手の返事。","I made dinner.","自分で夕食を作った","夕食を食べた","夕食を買ってきた","make は「作って用意する」。食べたなら had、買ってきたなら got / bought を使う。"],
    ["make-person","帰宅した相手が、テーブルを指して言う。","I made you some soup.","あなたのためにスープを作った","あなたにスープを作らせた","あなたとスープを作った","make の後が「人＋物」なら、その人のために作るという意味。「作らせた」は I made you cook. のように、人のあとに動詞が来る。"],
    ["buy-for","友人が、手に持った花について話す。","I bought these for my mom.","母にあげるために買った","母といっしょに買った","母から買った","for は、受け取る人やだれのためかを表す。いっしょに買ったなら with、売った人なら from。"],
    ["give-hand","荷物を運んでいると、同僚が近づいてきた。","Need me to give you a hand?","手伝おうか？","手伝ってくれる？","もう手伝いは終わった？","give 人 a hand は「人を手伝う」。you が手伝ってもらう人なので、これは申し出。自分を手伝ってほしいなら give me a hand。"],
    ["send","友人と、昨日の写真の話をしている。","Did you send her the photos?","あなたが、彼女に写真を送った？","彼女が、あなたに写真を送った？","彼女の写真を送った？","send のすぐ後の her が受け取る人。「彼女が写っている写真」なら the photos of her。"],
    ["tell","相手が、友人の反応を心配している。","I haven't told him yet.","彼に、まだ話していない","彼から、まだ聞いていない","彼とは、もう話さない","tell 人 は「その人に情報を伝える」。彼から聞くほうなら heard from him。"],
    ["say","パーティーから帰る途中で聞かれた。","Did you say goodbye to them?","彼らに、さよならを言った？","彼らは、さよならを言った？","彼らのことを話した？","say の後は口にした言葉。だれに向けたかは to で足す。「〜について話す」なら talk about。"],
    ["ask","同僚が、会議のあとに言う。","I'll ask her about the schedule.","予定について、彼女に聞いてみる","予定を変えるよう、彼女に頼む","彼女に予定を教える","ask 人 about は「〜について尋ねる」。頼むなら ask 人 to do、教えるなら tell 人。"],
    ["show","お店で、店員が言う。","I'll show you the other colors.","ほかの色をお見せします","ほかの色を教えてください","ほかの色を取り寄せます","show 人 物 は「見せる・実際に見て分かるようにする」。取り寄せるなら order。"],
    ["bring","友人の家に行く前の電話。友人が言う。","Don't worry about food. Just bring some drinks.","飲み物だけ、ここに持ってきて","飲み物だけ、ここから持って帰って","飲み物だけ、買っておくね","bring は、話す人・聞く人のいる所や、これから会う場所へ「持ってくる・持っていく」。だから、相手の家へ行く自分が I'll bring some drinks. とも言える。持って帰るなら take 〜 home。"],
    ["pick-up","駅で電話をしている。相手が言う。","I can pick you up in ten minutes.","十分後に、迎えに行ける","十分後に、電話に出られる","十分間、待ってもらえる","pick 人 up は「（車などで）迎えに行く」。電話に出るは pick up the phone。"],
    ["care","旅行の相談中に、相手が言う。","Don't worry. I'll take care of the hotel.","ホテルのことは、自分がやっておく","ホテルでは、気をつける","ホテルの人に、世話をしてもらう","take care of は「世話をする」のほかに「（用事を）引き受けて済ませる」。気をつけるなら be careful。"],
    ["make-food","朝、家族がキッチンから声をかける。","I'm making breakfast. Are you hungry?","今、朝食を作っている","今、朝食を食べている","もう朝食を食べ終わった","make breakfast は朝食を作ること。食べているなら I'm having breakfast."],
    ["make-person","友人が、週末の話をしている。","My sister made me a cake.","姉が、私にケーキを作ってくれた","姉が、私にケーキを作らせた","私が、姉にケーキを作った","made のすぐ後の me が受け取る人。作ったのは、文の最初の My sister。"],
    ["buy-for","買い物から帰った家族が言う。","I bought your dad a shirt.","あなたのお父さんに、シャツを買った","あなたのお父さんから、シャツを買った","あなたのお父さんのシャツを売った","buy 人 物 でも「人に物を買ってあげる」。I bought a shirt for your dad. とほぼ同じ意味。"],
    ["give-hand","同僚が、忙しそうに言う。","Can you give me a hand with this?","これを手伝ってくれる？","これを持っていてくれる？","これを私にゆずってくれる？","with の後ろは、手伝ってほしいこと。「持っていて」なら hold this、「ちょうだい」なら give me this。"],
    ["send","待ち合わせの前に、友人から連絡が来た。","Can you send me the address again?","住所を、もう一度送ってほしい","住所を、もう一度送った","住所が変わったので、送りたい","Can you 〜? は相手に頼む言い方。me が受け取る人なので、送るのは「あなた」。"],
    ["tell","相手が、昨日の出来事を話している。","She told me to wait outside.","外で待つように、彼女に言われた","外で待っていると、彼女に言われた","外で待つように、彼女に言った","tell 人 to do は「〜するように言う」。待つのは me。「彼女が外で待っている」なら She told me she was waiting outside."],
    ["say","友人が、会議のあとで言う。","He didn't say anything to me.","彼は、私に何も言わなかった","彼は、私のことを何も言わなかった","私は、彼に何も言わなかった","to me は「私に向かって」。私についてなら about me。"],
    ["ask","家族が、出かける前に言う。","I'll ask him to call you.","あなたに電話するよう、彼に頼む","あなたに電話したか、彼に聞く","彼に電話するよう、あなたに頼む","ask 人 to do は「〜するように頼む」。電話したかどうかを聞くなら ask him if he called you."],
    ["show","駅で困っていると、近くの人が言う。","Let me show you how to use it.","使い方を、やって見せてあげる","使い方を、教えてほしい","使ってもいいか、聞いてあげる","Let me 〜 は「私に〜させて」という申し出。show 人 how to do は、やって見せたり、見て分かるように教えたりすること。"],
    ["bring","外出する家族に、相手が言う。","Take a jacket. It'll be cold later.","上着を持って出かけて","上着をここへ持ってきて","上着を脱いで","今いる所から、ほかの場所へ持っていくので take。ここへ持ってきてほしいなら bring。脱ぐなら take off。"],
    ["pick-up","友人の車で帰る途中。友人が言う。","Where should I drop you off?","どこで降ろせばいい？","どこへ迎えに行けばいい？","どこに車を止めればいい？","drop 人 off は、車などで送って降ろすこと。迎えに行くなら pick 人 up、車を止めるなら park。"],
    ["care","別れぎわに、友人が言う。","Take care of yourself.","体に気をつけてね","自分のことは自分でやって","私の世話をしてね","別れぎわや、相手がつかれている時に言う、気づかいの言葉。Take care. だけでもよく使う。"],
    ["make-food","仕事のあとで、家族から電話が来た。","Can you make dinner tonight?","今夜、夕食を作ってくれる？","今夜、夕食を食べに来てくれる？","今夜の夕食を、もう作った？","Can you 〜? は相手に頼む言い方。食べに来てほしいなら Can you come for dinner?"],
    ["make-person","寒そうにしていると、友人が言う。","Let me make you a hot drink.","あなたに温かい飲み物を作ってあげる","私に温かい飲み物を作って","温かい飲み物を、いっしょに作ろう","Let me 〜 は「私にさせて」という申し出。いっしょに作るなら Let's make 〜 together."],
    ["buy-for","会計のとき、友人が言う。","This one's on me. You can buy me one next time.","ここは自分が払うから、次はおごって","ここはあなたが払って、次は自分が払う","ここも次も、自分が払う","on me は「私のおごり」。buy me one は「私に一つ買う・おごる」。だから、次に払うのは「あなた」。"],
    ["give-hand","友人が、引っ越しの話をしている。","Everyone gave us a hand, so it only took an hour.","みんなが手伝ってくれたので、早く終わった","みんなを手伝ったので、遅くなった","みんなが荷物をくれたので、早く終わった","gave のすぐ後の us が、手伝ってもらった人。"],
    ["send","家族が、荷物の話をしている。","I sent it to your office.","あなたの職場あてに送った","あなたの職場から送った","あなたの職場で受け取った","to は届く先。職場から送ったなら from your office。"],
    ["tell","友人が、小さな声で言う。","Please don't tell anyone.","だれにも言わないでほしい","だれにも聞かれたくない","だれかに伝えてほしい","tell anyone は「だれかに伝える」。don't があるので「だれにも言わないで」。"],
    ["say","会話のとちゅうで、相手が考えながら言う。","I don't know how to say it in English.","英語で何と言えばいいか分からない","英語で言われても分からない","英語では言いたくない","how to say it は「それの言い方」。言われたことが分からないなら I don't understand."],
    ["ask","友人が、初めて会った人の話をしている。","She asked me about my job.","彼女に、仕事のことを聞かれた","彼女に、仕事を頼まれた","彼女に、仕事のことを聞いた","聞いたのは文の最初の She。仕事を頼むなら ask me to do 〜。私が聞いたなら I asked her。"],
    ["show","旅行から帰った友人が言う。","I have so many photos to show you.","見せたい写真がたくさんある","見せてもらった写真がたくさんある","見たい写真がたくさんある","to show you は「あなたに見せるための」。"],
    ["bring","食事のあと、店の人に聞く。","Can I take this home?","これを持って帰ってもいいですか？","これを家から持ってきてもいいですか？","これを家で作れますか？","今いる店から家へ運ぶので take。take 〜 home で「持って帰る」。"],
    ["pick-up","家族からメッセージが来た。","Could you pick me up a little earlier?","少し早めに迎えに来てくれる？","少し早めに電話に出てくれる？","少し早めに起こしてくれる？","pick 人 up は迎えに行くこと。起こすなら wake me up。"],
    ["care","会議のあとで、同僚が言う。","It's already taken care of.","もう済ませてある","もう気をつけている","もうだれかが世話をしに行った","「もう対応が済んでいる」という決まった言い方。安心してもらいたいときに使う。"]
  ];
  // [音のID, 使う表現, 音の名前, 説明, 1問目, 2問目, 3問目]　1・2問目＝[状況, 英文, 正解, ほか1, ほか2, 聞こえ方の目安]
  // 3問目は聞こえた語を選ぶ穴うめ＝[状況, 英文（[ ] の所を聞き取る）, 和訳, ほかの語1, ほかの語2, 聞こえ方の目安]
  const SOUNDS = [
    ["for","buy-for","for の弱形","for は、文の途中では弱く短い /fər/（イギリスなどでは /fə/）になることが多い。目安は「ファ」。強調するときや文の最後では、はっきり言う。from は最後に m の音が残る。",["旅行のおみやげを見せながら。","I got this for you.","これ、君に買ってきたよ。","これ、君からもらったよ。","これ、君といっしょに買ったよ。","ファ"],["手作りの物を見せながら。","I made it for her.","彼女のために作った。","彼女といっしょに作った。","彼女が作ってくれた。","ファ(ル) ハー"],["プレゼントの話。","I bought this [for] her.","彼女のためにこれを買った。","from","with","ファ(ル)"]],
    ["to","send","to の弱形","to は、文の途中では弱く短い /tə/ になることが多い。目安は「タ」で、前の音によっては「ダ」に近く聞こえる。t のあとでは、前の音とくっつきやすい。強調するときや文の最後では「トゥー」。",["帰り道の電話。","I sent it to him.","彼に送ったよ。","彼から送られてきたよ。","彼のかわりに送ったよ。","タ"],["荷物をどうしたか聞かれて。","I gave it to them.","彼らにわたした。","彼らからもらった。","彼らのために買った。","ゲイヴィッ タ ゼム"],["荷物の話。","She sent a package [to] us.","彼女が私たちに荷物を送った。","for","from","タ"]],
    ["him","tell","him の h が弱くなる","弱く言う him は、h が落ちて /ɪm/ になり、前の音につながることが多い。強調するときは h が残る。them も /ðəm/・/əm/ と弱くなり、音だけでは him と区別できないこともある。話の流れで判断しよう。",["友人の誕生日の話。","What did you give him?","彼に何をあげたの？","彼は君に何をあげたの？","彼女に何をあげたの？","ギヴィム"],["予定が変わったあとで。","Did you tell him?","彼に話した？","彼女に話した？","彼は話した？","テリム"],["予定の話。","I'll ask [him] later.","あとで彼に聞くよ。","you","her","アスキム"]],
    ["her","pick-up","her の h が弱くなる","弱く言う her は、h が落ちて /ər/（イギリスなどでは /ə/）になることが多く、pick・her・up が一つにつながって聞こえる。強調するときは h が残る。",["駅へ行く前に。","I'll pick her up at six.","六時に彼女を迎えに行く。","六時に彼を迎えに行く。","六時に君を迎えに行く。","ピカラップ"],["車で出かける前に。","I'll drop her off.","彼女を降ろしてくるよ。","彼を降ろしてくるよ。","君を降ろしてあげるよ。","ドゥラッパロフ"],["駅での話。","Can you pick [her] up?","彼女を迎えに行ける？","him","them","ピカラップ"]],
    ["can","give-hand","can の弱形","文の途中の can は、弱い /kən/（目安は「クン」）になることが多い。Yes, I can. のように最後に来るときは「キャン」とはっきり言う。can't は強めの「キャン(ト)」（イギリスなどでは「カーン(ト)」）になりやすく、t が聞こえないこともある。強さや長さだけで、いつも聞き分けられるわけではない。前後の話でも確かめ、迷ったら Can or can't? と聞き返そう。",["手伝いを頼んだ返事。","I can give you a hand tomorrow.","明日なら手伝える。","明日は手伝えない。","明日、手伝ってほしい。","クン"],["仕事の相談中に。","I can take care of it.","それは僕がやれるよ。","それは僕にはできない。","それは君がやって。","アイ クン テイケア"],["週末の話。","I [can] help you tomorrow.","明日なら手伝えるよ。","can't","could","クン"]],
    ["cant","pick-up","can't の t が弱くなる","can't は「キャン(ト)」（イギリスなどでは「カーン(ト)」）と強めに言うことが多いが、t は聞こえないこともある。強さや長さだけで、いつも聞き分けられるわけではない。前後の話でも確かめ、迷ったら Can or can't? と聞き返そう。",["迎えを頼んだ返事。","I can't pick you up tonight.","今夜は迎えに行けない。","今夜は迎えに行ける。","今夜は迎えに来ないで。","キャン(ト)"],["外にいる時の電話。","I can't send it now.","今は送れない。","今、送れるよ。","今、送ったよ。","キャン(ト) センディッ(ト)"],["仕事中の電話。","I [can't] talk right now.","今は話せない。","can","could","キャン(ト)"]],
    ["a","give-hand","a の弱形","give me は「ギミー」に近くなることが多い。a は弱く短い /ə/（目安は「ア」）。give me a hand のまとまりで「手伝って」。",["キッチンからの声。","Can you give me a hand?","手伝ってくれる？","手を見せてくれる？","手をはなしてくれる？","ギミー ア ハンド"],["みんなで片づけている時に。","Could you give us a hand?","僕たちを手伝ってくれる？","僕たちに手を見せてくれる？","僕たちが手伝おうか？","ギヴァサ ハンド"],["料理中に。","I'll make you [a] drink.","飲み物を作ってあげる。","the","another","ア"]],
    ["letme","tell","let me の t が弱くなる","let me は、くだけた会話では t が弱くなり、「レミ」のように聞こえることが多い。ゆっくり話すときは t が残る。Let me know で「教えて」。",["予定を聞いた返事。","Let me know when you're free.","空いている時を教えて。","空いている時を教えてあげる。","空いているか分からない。","レミ ノウ"],["時間を提案したあとで。","Let me know if it works.","それで大丈夫か教えて。","それで大丈夫だと教えてあげる。","それが動くか分からない。","レミ ノウ"],["道に迷った人に。","[Let me] show you.","見せてあげる。","Let him","Let them","レミ"]],
    ["didyou","bring","did you の変化","did you は、d と y が混ざって「ディジュ」/dɪdʒə/ のように聞こえることが多い。ゆっくり話すときは分かれる。過去のことを聞いている合図。Do you も短くなるので、迷ったら話の流れで確かめる。",["荷物を見ながら。","Did you bring the document?","書類を持ってきた？","書類を持ってくる？","書類を持ってきて。","ディジュ"],["雨の日。帰ってきた相手に。","Did you take an umbrella?","傘を持っていった？","傘を持っていく？","傘を持っていって。","ディジュ"],["帰ってきた家族に。","[Did you] make dinner?","夕食を作った？","Do you","Will you","ディジュ"]],
    ["and","make-food","and の弱形","and は、弱い /ən/ や /n/（目安は「アン」「ン」）になることが多い。強調するときは d まで言う。or は「オア」「ア」に近い音で、どちらかを選ぶ意味。",["買い物の相談。","I'll get some bread and cheese.","パンとチーズを買うよ。","パンかチーズを買うよ。","チーズパンを買うよ。","ン"],["待ち合わせの相談。","Can you send me the time and place?","時間と場所を送ってくれる？","時間か場所を送ってくれる？","時間どおりに場所を送ってくれる？","タイマン(ド) プレイス"],["買い物の話。","I'll get coffee [and] tea.","コーヒーとお茶を買うよ。","or","but not","ン"]],
    ["of","care","of の弱形","of は、弱い /əv/（目安は「アヴ」）になることが多い。子音の前では /ə/ だけに聞こえることもある。care of it は一つにつながって聞こえやすい。",["旅行の準備中。","I'll take care of it.","それは僕がやっておくよ。","気をつけるよ。","それを持っていくよ。","テイケアラヴィッ(ト)"],["旅行先でお世話になった人の話。","She took care of us.","彼女が世話をしてくれた。","彼女の世話をした。","彼女は僕たちに気をつけた。","ケアラヴァス"],["お店で。","Can I have a cup [of] tea?","お茶を一杯もらえますか？","and","for","カッパ(ヴ) ティー"]],
    ["told","tell","told him / her の連結","told him は、h が落ちると d に him がつながって「トウルディム」のように聞こえる。her も同じ。これから話すなら I'll tell him。",["相談の途中で。","I told him about it.","彼に、そのことを話した。","彼に、そのことを話すつもり。","彼から、そのことを聞いた。","トウルディム"],["友人と、家族の話をしている。","I told her about you.","彼女に君のことを話した。","彼女から君のことを聞いた。","彼女に君のことを話すよ。","トウルダー"],["会話のあとで。","I [told her] everything.","彼女に全部話した。","told him","tell her","トウルダー"]],
    // つながる音（設計 8 の例：pick it up / talk about it / a lot of）。いつも後ろに足す（番号を変えないため）
    ["itup","pick-up","pick it up の連結","pick・it・up は、前の語の終わりの音に次の母音がつながって「ピッキラッ(プ)」のように聞こえることが多い。it の t は、アメリカなどの英語ではラ行に近くなることがある。ゆっくり話すときは分かれる。",["お店から、荷物が届いたと連絡が来た。","Can you pick it up for me?","代わりに受け取ってきてくれる？","私を迎えに来てくれる？","代わりに送ってきてくれる？","ピッキラッ(プ)"],["修理に出した時計の話。","I'll pick it up after work.","仕事のあとに、受け取りに行くよ。","仕事の前に、受け取りに行くよ。","仕事のあとに、電話するよ。","ピッキラッ(プ)"],["予約したケーキのことを聞かれて。","I picked it up on the way home.","帰りに受け取ってきたよ。","帰りに受け取るつもりだよ。","帰りに予約してきたよ。","ピックティラッ(プ)"]],
    ["aboutit","tell","about it の連結","about it は、t に it がつながって「アバウリッ(ト)」のように聞こえることが多い（アメリカなど）。talk about it・think about it・tell me about it のように、まとまりで出てくる。はっきり「アバウティット」と言う人もいる。",["電車の中で、大事な話になりかけた。","Let's talk about it later.","その話は、あとでしよう。","そのことは、あとで考えよう。","その話は、もうしたよ。","アバウリッ(ト)"],["旅行にさそわれた友だちの返事。","I'll think about it.","考えておくね。","もう決めたよ。","それについて話すね。","アバウリッ(ト)"],["新しい仕事の話をしていたら。","Tell me more about it.","もっとくわしく教えて。","もう一度言って。","それは、もう聞いたよ。","モーラバウリッ(ト)"]],
    ["lotof","make-food","a lot of の連結","a lot of は、つながって「アラーラ(ヴ)」のように聞こえることが多い（アメリカなど）。of は弱く、v が聞こえないこともある。意味は「たくさんの」。",["イベントのようすを聞いた。","A lot of people came.","たくさんの人が来たよ。","人は、ほとんど来なかったよ。","何人か、来なかったよ。","アラーラ ピーポー"],["パーティーの準備のあと。","I made a lot of food.","料理をたくさん作ったよ。","料理を少しだけ作ったよ。","料理を全部食べたよ。","アラーラ フード"],["電車の時間を気にしていたら。","We have a lot of time.","時間は、たっぷりあるよ。","時間は、あまりないよ。","時間を、まちがえたよ。","アラーラ タイム"]]
  ];
  // 聞き取り（意味）の追加：[表現, 状況, 英文, 正解, ほか1, ほか2, 聞くポイント]
  const LISTENS = [
    ["make-food","夕食のあと、家族が台所から声をかけてきた。","I'm making tea. Do you want some?","お茶を淹れているけど、飲む？","お茶を淹れてほしいんだけど。","お茶を飲んでいるけど、淹れようか？","I'm making は「今、作っているところ」。Do you want some? は相手にすすめる言い方。"],
    ["make-person","友だちに、昨日の夜は何を食べたか聞いた。","My friend made me dinner last night.","昨日の夜、友達が夕食を作ってくれた。","昨日の夜、友達に夕食を作った。","昨日の夜、友達と夕食を作った。","made のすぐ後の me が受け取る人。作ったのは最初の My friend。"],
    ["buy-for","駅で待ち合わせた友だちが、切符を見せながら言う。","I already bought your ticket.","君の切符は、もう買ってあるよ。","君の切符を、これから買うよ。","君が切符を買ってくれたんだね。","already bought で「もう買った」。これからなら I'll buy。"],
    ["give-hand","彼が、大きな荷物を一人で運んでいる。近くの友だちに頼む。","Could you give him a hand with that?","彼があれを運ぶのを、手伝ってくれる？","それを彼にわたしてくれる？","それを彼に手伝ってもらう？","give him a hand は「彼を手伝う」。わたすなら give him that。"],
    ["send","予約したチケットが届いたけど、日付がちがう。友だちに話す。","They sent me the wrong ticket.","まちがったチケットが送られてきた。","私が、まちがったチケットを送った。","チケットは、まだ届いていない。","送ったのは They（お店など）、受け取ったのは me。wrong は「まちがった」。"],
    ["tell","三人で待ち合わせ。遅れている友だちから電話が来た。","Tell her I'm on my way.","今向かっていると、彼女に伝えて。","彼女が今向かっているそうだよ。","今どこにいるか、彼女に聞いて。","Tell her 〜 は「彼女に伝えて」。向かっているのは I（話している人）。"],
    ["say","電話を切った友だちに、彼女が何と言ったか聞いた。","She said she'd call me back.","彼女は、かけ直すと言っていた。","彼女に、かけ直すと言った。","彼女は、かけ直してほしいと言っていた。","she'd は she would の短い形。言った時点から見た、これからのこと。"],
    ["ask","会議の前。時計を見ていたら、どうしたのか聞かれた。","He asked me to check the time.","彼に、時間を確認するよう頼まれた。","彼に、今何時か聞かれた。","彼に、時間を確認してもらった。","ask 人 to do は「〜するように頼む」。何時か聞かれたなら He asked me what time it was."],
    ["show","お店で、友だちが店員にたのんでいる。","Could you show me a smaller one?","もっと小さいのを、見せてもらえますか？","これは、もっと小さくできますか？","もっと小さいのを、買ってもらえますか？","show me は「見せて」。a smaller one は「もっと小さいもの」。"],
    ["bring","家に招いてくれた友だちに、何か持っていこうかと聞いた。","You don't need to bring anything.","何も持ってこなくていいよ。","何も持ってきてはいけないよ。","何か持ってきてほしい。","don't need to は「しなくてもいい」。「持ってきてはいけない」なら mustn't や You're not allowed to 〜。shouldn't は「しないほうがいい」という助言。"],
    ["pick-up","車で出かけるところ。家族が、このあとの予定を話す。","I'll drop you off and pick up the kids.","君を降ろしてから、子どもたちを迎えに行く。","子どもたちを降ろしてから、君を迎えに行く。","君と子どもたちを、いっしょに迎えに行く。","drop off は降ろす、pick up は迎える。だれがどちらかを聞き分ける。"],
    ["care","旅行の準備中。友だちが、だれが何をするかを話す。","My brother is taking care of the tickets.","チケットは、弟が用意してくれる。","弟は、チケットをなくさないように気をつけている。","チケットは、弟の分だけある。","take care of は「引き受けて済ませる」。気をつけるだけなら be careful with。"]
  ];
  // 似た表現・前置詞を比べる問題の追加：[表現, 場面, 伝えたいこと, [英文, 和訳, 理由, 正解なら1]×3]
  const CONTRASTS = [
    ["make-food","家族が起きてくる前に、キッチンに立った。","みんなの分の朝食を作った、と伝える。",[["I made breakfast for everyone.","みんなのために朝食を作った。","for は「だれのためか」。",1],["I made everyone breakfast.","みんなに朝食を作った。","受け取る人を先に置く形。意味はほとんど同じ。",1],["I had breakfast with everyone.","みんなと朝食を食べた。","with は「いっしょに」。have は食べること。",0]]],
    ["make-person","友人と二人で台所に立った日のことを話す。","二人で作った、と伝える。",[["I made dinner with her.","彼女といっしょに夕食を作った。","with は「いっしょに」。作ったのは二人。",1],["I made dinner for her.","彼女のために夕食を作った。","for は「〜のために」。作ったのは自分。",0],["I made her dinner.","彼女に夕食を作った。","for her と同じで、受け取る人が彼女。",0]]],
    ["buy-for","妹の誕生日のあとで、何をしたか聞かれた。","妹にあげるために買った、と伝える。",[["I bought a bag for my sister.","妹のためにバッグを買った。","for は受け取る人。",1],["I bought my sister a bag.","妹にバッグを買った。","人を先に置く形。意味はほとんど同じ。",1],["I bought a bag from my sister.","妹からバッグを買った。","from は「〜から」。妹が売った人になる。",0]]],
    ["give-hand","重い袋をいくつも持っている。","袋を運ぶのを手伝ってほしい、と頼む。",[["Could you give me a hand with these bags?","この袋、手伝ってくれる？","with の後ろは、手伝ってほしいこと。",1],["Could you help me carry these bags?","この袋を運ぶのを手伝ってくれる？","help 人 の後ろに、すること（carry）をそのまま置ける。",1],["Could you hold these bags for a second?","この袋、ちょっと持っていてくれる？","hold は「持ったままでいる」。運ぶ手伝いではなく、少しの間だけ持っていてもらうとき。",0]]],
    ["send","「あのファイル、だれに送った？」と聞かれた。","彼あてに送った、と伝える。",[["I sent it to him.","彼に送った。","to は届く先。",1],["I sent it for him.","彼のかわりに（彼のために）送った。","for だと、届く先ではなく「だれのためか」。",0],["I got it from him.","彼からもらった。","from は出どころ。向きが反対。",0]]],
    ["tell","友人の旅行の話を、もう聞いている。","旅行がどうだったか聞いた、と伝える。",[["She told me about the trip.","彼女が旅行のことを話してくれた。","about は話題。",1],["She told me to take a trip.","彼女に、旅行をするように言われた。","tell 人 to do は「〜するように言う」。",0],["She told me during the trip.","旅行の間に、彼女が話してくれた。","during は「いつ」。話の中身ではない。",0]]],
    ["say","約束に遅れて、友人を待たせてしまった。","彼に謝った、と伝える。",[["I said sorry to him.","彼にごめんと言った。","say の相手は to で足す。",1],["I told him I was sorry.","彼に、悪かったと伝えた。","tell は、すぐ後ろに相手を置く。",1],["I felt sorry for him.","彼を気の毒に思った。","feel sorry for は、謝るのではなく「かわいそうに思う」。",0]]],
    ["ask","仕事が終わらず、同僚に声をかけた。","手伝ってほしいと頼んだ、と伝える。",[["I asked her for help.","彼女に助けを求めた。","ask 人 for 物 は「〜を求める」。",1],["I asked her to help me.","彼女に、手伝ってくれるよう頼んだ。","ask 人 to do は「〜するよう頼む」。",1],["I asked her if she needed help.","彼女に、手伝いがいるか聞いた。","if は「〜かどうか」。手伝うのは自分のほう。",0]]],
    ["show","旅行のあとで、両親に会った。","写真を両親に見せた、と伝える。",[["I showed the photos to them.","写真を両親に見せた。","to は見せる相手。",1],["I showed them the photos.","両親に写真を見せた。","相手を先に置く形。意味はほとんど同じ。",1],["I showed her some photos of them.","彼女に、両親の写真を見せた。","of them は「両親が写っている」。見せた相手は her。",0]]],
    ["bring","友人の家に行く前に、その友人と電話している。","ケーキを持っていく、と伝える。",[["I'll bring some cake to your place.","君の家にケーキを持っていくね。","相手のいる所へ行くので、bring がふつう。日本語の「持っていく」が、いつも take になるわけではない。",1],["I'll bring some cake.","ケーキを持っていくね。","行き先が分かっていれば、to your place は言わなくていい。",1],["I'll take some cake home.","ケーキを家に持って帰るね。","take 〜 home は「持って帰る」。",0]]],
    ["pick-up","友人が、大きな荷物を持って駅に着く。","車で迎えに行く、と伝える。",[["I'll pick you up at the station.","駅に迎えに行くね。","pick 人 up は、迎えに行って乗せること。at は待ち合わせの場所。",1],["I'll come and get you at the station.","駅まで迎えに行くね。","come and get 人 も「迎えに行く」。くだけた言い方で、よく使う。",1],["I'll meet you at the station.","駅で会おう。","「駅で会う」こと。迎えに行って車に乗せる、とまでは言っていない。",0]]],
    ["care","友人が旅行に行く間、猫を預かる。","猫の世話をする、と伝える。",[["I'll take care of your cat.","猫の世話をするよ。","take care of は、世話を引き受けること。of の後ろが世話をする相手。",1],["I'll look after your cat.","猫のめんどうを見るよ。","look after も自然。どちらでもよい。",1],["I'll be careful with your cat.","猫をそっと扱うよ。","be careful with は「気をつけて扱う」。世話をするとは限らない。",0]]],
    // R-09（v197-p29）：どちらも自然な場面と、日本語からは区別しにくい言い方
    ["send","駅へ向かう友人に、着いたら文字で連絡がほしい。","着いたらメッセージがほしい、と伝える。",[["Send me a message when you get there.","着いたらメッセージを送ってね。","send 人 a message は、アプリでもメールでも使える広い言い方。",1],["Text me when you get there.","着いたらメッセージしてね。","text 人 も自然。短くて、会話でよく使う。",1],["Call me when you get there.","着いたら電話してね。","call は電話。文字の連絡ではなくなる。",0]]],
    ["tell","来週会えるか聞いたら、「仕事の予定がまだ分からない」と言われた。","分かったら連絡してほしい、と伝える。",[["Let me know when you find out.","分かったら知らせてね。","let me know は「知らせて」。予定や返事を待つときに、よく使う。",1],["Tell me when you find out.","分かったら教えてね。","tell me も自然。この場面では、意味の差はほとんどない。",1],["Tell me about it.","くわしく聞かせて。","tell me about は「〜のことを話して」。言い方によっては「ほんと、そうだよね」という相づちにもなる。",0]]],
    ["ask","週末に留守にする。隣の人に、荷物の受け取りを頼みたい。","まず、お願いがあると切り出す。",[["Can I ask you a favor?","お願いしてもいい？","ask 人 a favor。for を入れた ask you for a favor も自然。",1],["Could you do me a favor?","お願いを聞いてもらえる？","do 人 a favor は「人のために一つしてあげる」。me が助けてもらう人。",1],["Can I do you a favor?","何かしてあげようか？","してあげるのが I、助けてもらうのが you。頼むのではなく、申し出になる。",0]]],
    ["care","職場で、お客さんから問い合わせが来た。手が空いているのは自分。","自分が対応する、と伝える。",[["I'll take care of it.","私がやっておくよ。","take care of は「引き受けて済ませる」。頼まれごとにも、問題にも使える。",1],["I'll deal with it.","私が対応するよ。","deal with も自然。問題や面倒なことに向き合う感じになることがある。",1],["I'll think about it.","考えておくね。","think about は「考える」。対応するとは、まだ言っていない。",0]]]
  ];
  // 前置詞の基本イメージ：[語, イメージ, 例, 気をつけること]。代表的なイメージで、全部の使い方を説明する決まりではない
  const PREPS = [
    ["to","届く先・向かう先","send it to him（彼に届く）／say sorry to him（彼に向けて言う）","「〜に」がいつも to になるわけではない。send him the file のように、人を先に置くと to は要らない。"],
    ["for","だれかのため・目的","buy a bag for my sister（妹のため）／ask for help（助けがほしくて頼む）","send it for him は「彼のかわりに・彼のために送る」。届く先は to。"],
    ["from","出どころ・来た元","buy it from my friend（友達から買う）／a message from her（彼女からのメッセージ）","to と向きが反対。"],
    ["with","いっしょに・ともなって","make dinner with her（いっしょに作る）／a hand with these bags（この袋のことで手伝う）","for her（彼女のため）と、作る人が変わる。"],
    ["about","話や気持ちのまわり＝話題","tell me about the trip（旅行のことを話す）／ask him about his job（仕事のことを聞く）","ask for は「ほしい」、ask about は「知りたい」。"],
    ["of","つながっているもの・その一部","take care of the cat（猫の世話）／a photo of them（彼らが写っている写真）","take care of は、まとまりで覚えるのが早い。"]
  ];
  // [表現, 場面, 伝えること, 相手の英文, 相手の和訳, 回答例, 和訳, 別の答え方, 確認点]
  const MULTI = [
    ["pick-up","友人を駅に迎えに行く約束。道が混んでいて遅れそう。","遅れること／理由／どうしてほしいか","Hey, I'm at the station. Are you close?","駅に着いたよ。近くまで来てる？","Sorry, I'm going to be about ten minutes late. The traffic is really bad. Could you wait inside? I'll pick you up at the main entrance.","ごめん、十分くらい遅れそう。道がすごく混んでるんだ。中で待っててくれる？ 正面の入口に迎えに行くよ。","I'm stuck in traffic, so I'll be a little late. Please wait somewhere warm.","遅れる時間か理由があり、相手が次にどうすればよいか分かる。"],
    ["make-food","相手が夕食を作ってくれた。おいしいが、もう食べられない。","お礼／おいしかったこと／食べきれない理由","Do you want some more?","もう少し食べる？","Thank you for making dinner. It was really good. I'm just full because I had a late lunch. Can I have the rest tomorrow?","夕食を作ってくれてありがとう。すごくおいしかった。お昼が遅かったから、おなかがいっぱいなんだ。残りは明日食べてもいい？","It was delicious, but I'm so full. I'll have some more later.","まずい・きらいだと誤解されない。"],
    ["care","友人が、仕事の問題を一人でかかえている。","気持ちを受けとめる／手伝えること／急がせない","I don't know how to deal with this problem.","この問題、どうすればいいか分からない。","That sounds really hard. You don't have to deal with it alone. Do you want to talk about it, or do you just need a break?","それは本当に大変だね。一人でかかえなくていいよ。話したい？ それとも、少し休みたいだけ？","I'm sorry you're going through this. Tell me how I can help.","すぐに解決策をおしつけず、相手に選んでもらっている。"],
    ["ask","友人に、留守の間に植物の水やりを頼みたい。","頼みごとがあること／いつ・何を／断ってもよいこと","Hi! What's up?","やあ！どうしたの？","Can I ask you for a favor? I'm going away this weekend. Could you take care of my plants? It's okay if you're busy.","頼みごとをしてもいい？ 今週末、出かけるんだ。植物の世話をしてもらえる？ 忙しければ大丈夫だよ。","I need a small favor. Could you water my plants on Saturday? No problem if you can't.","いつ・何をするかが分かり、断る余地がある。"],
    ["send","送ったファイルが古かったと気づいた。相手はもう読み始めている。","まちがいを伝える／新しいものを送る／どうしてほしいか","I'm reading the file now.","今、ファイルを読んでるよ。","Oh, sorry. I sent you the old file. I'll send you the new one right now. Please don't read the old one.","あ、ごめん。古いファイルを送っちゃった。今すぐ新しいのを送るね。古いほうは読まなくていいよ。","I made a mistake. That's not the latest file. Give me a minute and I'll send the right one.","どちらのファイルを読めばよいか、はっきりしている。"],
    ["tell","週末の約束に行けなくなった。相手は楽しみにしていた。","行けないこと／理由か気持ち／別の案","I can't wait for Saturday!","土曜が待ちきれないよ！","I'm really sorry, but I can't make it on Saturday. Something came up at work. I was looking forward to it too. Are you free on Sunday?","本当にごめん、土曜は行けなくなった。仕事で急な用事が入ったんだ。僕も楽しみにしていたよ。日曜は空いてる？","I have bad news. I have to work on Saturday. Can we do it next week instead?","行けないことが先に伝わり、会いたい気持ちか別の案がある。"],
    ["say","相手が早口で、話の後半が分からなかった。","分かったところ／分からなかったところ／どうしてほしいか","So we can meet at the café, but if it's full, we'll go to the other place, okay?","カフェで会おう。もし満席なら、もう一つの店に行こう。いい？","I got the first part. We'll meet at the café, right? But I didn't catch the last part. Could you say that again?","最初は分かったよ。カフェで会うんだよね？ でも最後が聞き取れなかった。もう一度言ってくれる？","Sorry, what happens if it's full? Can you say that part again?","どこまで分かったかが伝わり、もう一度言ってほしい所が分かる。"],
    ["pick-up","雨が強くなってきた。相手は歩いて帰るつもり。","心配していること／申し出／相手の選択","I'm going to walk home now.","これから歩いて帰るね。","It's raining pretty hard. Why don't I drop you off? If you want to walk, at least take my umbrella.","けっこう強くふってるよ。送っていこうか？ 歩きたいなら、せめて僕の傘を持っていって。","You'll get wet. Let me drive you home. It's no trouble.","押しつけずに、心配と申し出が伝わる。"],
    ["say","彼女の元気がない。自分が何か悪いことを言ったのかもしれない。","気づいたこと／聞いてみる／話を聞くつもりがあること","I'm fine. I'm just quiet today.","大丈夫。今日は静かなだけ。","Okay. You seemed a little quiet, so I was worried. Did I say something wrong? You can tell me anytime.","分かった。少し静かだったから、心配になったんだ。僕、何か悪いことを言ったかな？ いつでも話してね。","All right. I'm here if you want to talk later.","問いつめず、心配していることと、あとで話せることが伝わる。"],
    ["bring","友人の家に招かれた。何を持っていけばよいか知りたい。","お礼／持っていくものを聞く／食べられないものを伝える","Come over for dinner on Friday!","金曜に夕食に来てよ！","Thank you! I'd love to. What should I bring? I can buy some drinks. By the way, I can't eat shrimp.","ありがとう！ぜひ行きたい。何を持っていけばいい？ 飲み物を買えるよ。ところで、えびは食べられないんだ。","That sounds great. Can I bring anything? Just so you know, I don't eat shrimp.","行くことが先に伝わり、食べられないものが誤解なく伝わる。"]
  ];
  // フレーズ単位の並び替え：[例文の番号, フレーズに分けた文, 正しいほかの順番（番号の並び）]
  const ORDERS = [
    ["make-food-32",["I'll make","some coffee","while","you get dressed."],[[2,3,0,1]]],
    ["make-food-45",["Let's make dinner","together","and then","watch a movie."],[[0,2,3,1]]],
    ["make-food-50",["We need to","go shopping","before","we make dinner."],[[2,3,0,1]]],
    ["make-person-34",["If your throat hurts,","I'll make you","some tea","with honey."],[[1,2,3,0]]],
    ["make-person-36",["I can make you","a drink","without any alcohol","in it."],[]],
    ["make-person-37",["My sister","made me some cocoa","when I got home","from work."],[[2,3,0,1]]],
    ["buy-for-31",["You should","buy a ticket","before","they sell out."],[[2,3,0,1]]],
    ["buy-for-42",["Let's buy","a drink","before the movie","starts."],[[2,3,0,1]]],
    ["buy-for-48",["I brought a water bottle","because","buying drinks every day","is expensive."],[[1,2,3,0]]],
    ["give-hand-39",["I can help you","with your homework","if","it's Japanese."],[[2,3,0,1]]],
    ["give-hand-43",["Can you help her","with her homework","while","I make dinner?"],[[2,3,0,1]]],
    ["give-hand-45",["If you have time tonight,","could you","help me","with my English homework?"],[[1,2,3,0]]],
    ["send-75",["I'll send you","the link","five minutes before","we start."],[[2,3,0,1]]],
    ["send-86",["I'll send you the file","so you can","read it","before the meeting."],[[1,2,3,0]]],
    ["send-90",["Do you know","who I should","send","this file to?"],[]],
    ["tell-39",["I'll let you know","as soon as","I finish","work."],[[1,2,3,0]]],
    ["tell-40",["Let me know","when you get home","so","I don't worry."],[[1,0,2,3],[2,3,0,1]]],
    ["tell-44",["I wish","you had let me know","earlier","that you couldn't come."],[]],
    ["say-39",["I'm sorry","to keep asking,","but could you","say it again?"],[]],
    ["say-40",["I said it again","because","he didn't","hear me."],[[1,2,3,0]]],
    ["ask-36",["If you're not busy,","can I","ask you","for a favor?"],[[1,2,3,0]]],
    ["ask-41",["When I asked her","for a favor,","she said yes","right away."],[[2,3,0,1]]],
    ["ask-44",["I wanted to","ask him for a favor,","but he","looked tired."],[]],
    ["bring-36",["I'll bring","the document","when","I see you tomorrow."],[[2,3,0,1]]],
    ["bring-41",["I brought all the documents","because I didn't know","which ones","I needed."],[[1,2,3,0]]],
    ["bring-49",["If it's sunny,","we don't need to","take","an umbrella."],[[1,2,3,0]]],
    ["pick-up-34",["I'll drop you off","by the entrance","so you","don't get wet."],[[2,3,0,1]]],
    ["pick-up-37",["Could you","drop me off","at the station","on your way to work?"],[[3,0,1,2],[0,3,1,2]]],
    ["pick-up-39",["I'm late","because I had to","drop my son off","at school."],[[1,2,3,0]]],
    ["care-30",["If you're busy,","I can","take care of that","for you."],[[1,2,3,0]]],
    ["care-39",["We should deal with","the problem","before","it gets bigger."],[[2,3,0,1]]],
    ["care-43",["She stays calm","when","she has to deal with","a problem."],[[1,2,3,0]]]
  ];
  // 並び替えのために足した文：[表現, 場面, 和訳, フレーズに分けた文, ほかの順番, 練習する型]
  const ORDERS_NEW = [
    ["show","困っているが、急ぎではない。相手の都合に合わせたい。","時間があるときに、どれを押せばいいか見せてくれる？",["Can you show me","what to press","when","you have a minute?"],[[2,3,0,1]],"show 人 what to do"],
    ["show","おいしかった料理の話。作り方を教えてもらった。","彼女が作り方を見せてくれたから、今週末にやってみるよ。",["She showed me","how to make it,","so I'll try it","this weekend."],[],"show 人 how to do"],
    ["show","初めての街を、二人で歩いている。相手が、今いる場所を気にしている。","場所が分からなくなったら、地図で今いる所を見せるよ。",["If you get confused,","I'll show you","where we are","on the map."],[[1,2,3,0]],"show 人 where 主語＋動詞"],
    ["say","遅れてきた友人のことを話す。","彼は、なぜ遅れたかは言わなかったけど、ごめんとは言っていた。",["He didn't say","why he was late,","but he said","he was sorry."],[],"say (that) / say why 主語＋動詞"]
  ];
  const push = (t, q) => { q.slot = t.examples.length; q.target = t.id; q.id = t.id + '-' + q.slot; q.added = true; t.examples.push(q); D.addAnswerRef(q.en, t.id + ':example:' + q.slot); return q.slot; };
  PHRASES.forEach(([id, basic, applied, rows]) => {
    const g = D.coreById(id), t = D.byId(g.target);
    g.basic = basic.slice(); g.applied = applied.slice();
    rows.forEach(([lv, scene, ja, en, gap]) => {
      const slot = push(t, { role: 'related', level: lv === 'b' ? 'basic' : 'applied', scene, ja, en, focus: g.en, coreId: id, ...(gap ? { coreGap: gap } : {}) });
      if (lv === 'b') { g.basic.push(slot); g.slots.push(slot); } else g.applied.push(slot);   // 穴埋め・語順には基本文だけを使う
    });
    g.all = [...new Set([...g.slots, ...g.basic, ...g.applied])];
  });
  ORDERS_NEW.forEach(([target, scene, ja, chunks, alts, focus]) => push(D.byId(target), { role: 'related', level: 'applied', scene, ja, en: chunks.join(' '), focus: focus || D.byId(target).en, chunks, alts }));
  ORDERS.forEach(([id, chunks, alts]) => {
    const i = id.lastIndexOf('-'), q = D.byId(id.slice(0, i)).examples[+id.slice(i + 1)];
    if (!q || q.en !== chunks.join(' ')) throw Error('invalid order: ' + id);
    q.chunks = chunks; q.alts = alts;
  });
  // 単語の並び替えで、見本のほかに正解にする自然な順番（同じ単語だけで作れるもの。文の終わりの yesterday などは、エンジンが自動で前にも認める）
  const WORD_ALTS = {
    'make-food-5': ["First I'll make coffee."],
    'make-food-29': ["Right now I'm making coffee."],
    'make-food-40': ["Right now I'm making dinner."],
    'buy-for-30': ['First I need to buy a ticket.'],
    'buy-for-41': ['At the station I bought a drink.'],
    'send-9': ['Later I’ll send you the photo.'],
    'send-16': ['When you arrive send me a message.'],
    'send-28': ['Before I got to the station I sent her a message.'],
    'send-33': ['Send this file to him too please.'],
    'send-39': ["Later I'll send you a message."],
    'tell-19': ['If your plans change let me know.'],
    'tell-28': ["If I'm running late I'll let her know."],
    'tell-29': ['If you need anything let me know.'],
    'tell-35': ['Let me know by Friday please.'],
    'ask-24': ["If we need it let's ask him for help."],
    'show-9': ['Sometime I’ll show you how to play the guitar.'],
    'bring-17': ['When you go out take an umbrella.'],
    'bring-27': ["Just in case let's take an umbrella."],
    'pick-up-15': ['When you get to the station I’ll pick you up.'],
    'pick-up-17': ["At six I'll pick you up."],
    'pick-up-25': ['He dropped off the kids at school.']
  };
  Object.entries(WORD_ALTS).forEach(([id, alts]) => {
    const i = id.lastIndexOf('-'), q = D.byId(id.slice(0, i))?.examples[+id.slice(i + 1)], key = s => s.toLowerCase().replace(/[.?!,]/g, '').split(' ').sort().join(' ');
    if (!q || q.chunks || alts.some(a => key(a) !== key(q.en))) throw Error('invalid word order: ' + id);
    q.altEn = alts;
  });
  // ヒントと「今回の練習対象」に出す型の名前。if のない文や、人を言わない文、用事に使う文もあるので、文に合う名前にする
  const LABELS = {
    'tell-let-know': ['let 人 know（if / when 〜）', '（〜なら・〜したら）知らせる'],
    'buy-for-ticket': ['buy (人) a ticket / buy a ticket (for 人)', '（人の）切符・チケットを買う'],
    'buy-for-drink': ['buy (人) a drink / buy a drink (for 人)', '（人に）飲み物を買う'],
    'care-person': ['take care of 人・動物・用事', '人・動物の世話をする／用事を引き受ける']
  };
  Object.entries(LABELS).forEach(([id, [en, ja]]) => {
    const g = D.coreById(id), old = g.en;
    g.en = en; g.ja = ja;
    D.byId(g.target).examples.forEach(q => { if (q.focus === old) q.focus = en; });
  });
  const TIPS = {
    'give-hand-6': 'give him a hand は、発表や演奏のあとなどでは「彼に拍手を」の意味にもなる。困っている人の話なら「手伝ってあげて」と伝わる。',
    'make-person-9': 'Shall I 〜? は、イギリスでよく使う申し出。アメリカなどでは Do you want me to make you something warm? や Can I make you something warm? もよく使う。',
    'make-person-24': 'Shall I 〜? は、イギリスでよく使う申し出。Should I make him a drink? / Do you want me to make him a drink? も自然。',
    'care-16': 'look after はイギリスなどでとくによく使う。take care of the dog も自然で、どちらも広く通じる。'
  };
  CONTRASTS.forEach(([target, scene, goal, options]) => {
    const slot = D.contrasts.filter(q => q.target === target).length;
    D.contrasts.push({ id: target + '-contrast-' + slot, target, slot, scene, goal, options: options.map(([en, ja, note, ok]) => ({ en, ja, note, correct: !!ok })) });
    options.filter(o => o[3]).forEach(o => D.addAnswerRef(o[0], target + ':contrast:' + slot));
  });
  D.preps = PREPS.map(([word, image, ex, care]) => ({ word, image, ex, care }));
  D.means = MEANS.map(([target, scene, en, ja, x, y, note]) => ({ target, scene, en, ja, note, distractors: [x, y] }));
  D.sounds = SOUNDS.flatMap(([feature, target, name, note, ...qs]) => qs.map(([scene, text, ja, x, y, hear]) => {
    const m = text.match(/\[(.+?)\]/);   // [ ] があれば穴うめ
    return { target, feature, name, note, scene, en: m ? text.replace(m[0], m[1]) : text, ja, hear, distractors: [x, y], ...(m ? { word: m[1], cloze: text.replace(m[0], '＿＿＿') } : {}) };
  }));
  LISTENS.forEach(([target, scene, en, ja, x, y, tip]) => push(D.byId(target), { role: 'listen', scene, en, ja, distractors: [x, y], tip }));
  // R-15：地域による言い方と、二つの意味に取れる言い方の説明（練習の番号と答えは変えない）
  D.targets.forEach(t => t.examples.forEach(x => { if (TIPS[x.id]) x.tip = TIPS[x.id]; }));
  D.targets.forEach(t => ['means', 'sounds'].forEach(k => D[k].filter(q => q.target === t.id).forEach((q, slot) => { q.slot = slot; })));
  MULTI.forEach(([target, scene, goal, partner, partnerJa, en, ja, other, tip]) => push(D.byId(target), { role: 'transfer', scene, goal: '次のことを、2文以上で伝えよう。', points: goal.split('／'), partner, partnerJa, en, ja, other, tip }));
})();
