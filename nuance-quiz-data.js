/* 🔍 ニュアンスクイズ：同じような意味の2つ（3つ）を比べて、ニュアンスの違いを見分ける
   [id, 問い（どんなニュアンスの方を選ぶか）, [選択肢…], 正解の番号(0はじまり), 解説]
   選択肢はどれも「だいたい同じ意味」の言い方にする（意味がまったく違うものは並べない）。
   足すときは id を重ならないように（q01〜）。 */
window.NUANCE_QUIZ = [
  /* ---------- 切り出す・説明する ---------- */
  ['q01', '「僕の側の話を説明したい」。相手が怒っているので、許可を求めて控えめに言うなら？', ["Can I explain my side?", "Let me explain my side."], 0, 'Can I ～? は疑問文なので「もしよかったら聞いてくれる？」というクッションが入る。Let me ～ は「説明させて」と自分から進める形で、前のめり・必死な響き。'],
  ['q02', '「説明させて」。誤解が膨らむ前に、割って入ってでも話したい熱量を出すなら？', ["Can I explain my side?", "Let me explain my side."], 1, 'Let me ～ は「とにかく聞いてほしい」という切迫感が伝わる。親しい間柄なら「ちゃんと話したい！」という真剣さとして自然。'],
  ['q03', '「そういう意味じゃなかった」。言葉の内容（意味）を訂正したいのは？', ["That's not what I meant.", "That came out wrong."], 0, 'That\'s not what I meant. は「意味が違う」と内容の訂正。That came out wrong. は「口から出た言い方がまずかった」と自分の伝え方を認める。'],
  ['q04', '「言い方がまずかった」。自分の伝え方のせいだと認めるなら？', ["That's not what I meant.", "That came out wrong."], 1, 'came out wrong は「言葉が変な形で出てしまった」。相手の受け取り方を責めず、自分の言い方を引き受ける。'],
  ['q05', '「そういうつもりじゃなかった」。過去に言ったことの「意図」を否定するのは？', ["I'm not trying to judge you.", "I didn't mean to judge you."], 1, 'didn\'t mean to ～ は「（あのとき）そういう意図じゃなかった」と過去の言動について。not trying to ～ は「今そうしようとしているわけじゃない」と今の話。'],
  ['q06', '「ジャッジするつもりはないよ」。今話している最中に、先回りして伝えるなら？', ["I'm not trying to judge you.", "I didn't mean to judge you."], 0, 'not trying to ～ は今の行動について「～しようとしているわけじゃない」。話の途中で誤解されそうなときのクッション。'],
  ['q07', '「別の言い方をさせて」。ネイティブがより自然によく使うのは？', ["Let me put it another way.", "Let me say it another way."], 0, 'どちらも通じるが、put（言葉にする）のほうが定番。say it another way は少し直訳っぽい。'],
  ['q08', '「ちょっと誤解があったと思う」。いちばんやわらかく、責めずに切り出せるのは？', ["There's been a misunderstanding.", "I think there's been a bit of a misunderstanding."], 1, 'I think と a bit of a で二重にやわらげている。There\'s been a misunderstanding. は事務的で、少しかたく聞こえる。'],

  /* ---------- 意見・反対 ---------- */
  ['q09', '「それには賛成できない」。角を立てず、いちばんやわらかく反対するなら？', ["I don't agree with that.", "I'm not sure I agree with that.", "I disagree."], 1, 'I\'m not sure ～ は「賛成かどうか自信がない」という形のやんわり反対。I don\'t agree. / I disagree. ははっきりした反対。'],
  ['q10', '「僕は少し違うふうに感じる」。まず相手の言い分を受け止めてから言うのは？', ["I see your point, but I feel a bit differently.", "I feel a bit differently."], 0, 'I see your point（言い分はわかる）を先に置くと、否定ではなく「違いを話したい」という姿勢になる。'],
  ['q11', '「それが僕の見方ってだけ」。押しつけない言い方はどっち？', ["That's just how I see it.", "That's how it is."], 0, 'That\'s just how I see it. は「あくまで自分の見方」。That\'s how it is. は「そういうものだ」と事実として言い切るので押しつけに聞こえる。'],
  ['q12', '「理解したかったから聞いたんだ」。落ち着いて、ていねいに理由を説明するなら？', ["The reason I asked is that I wanted to understand.", "Because I wanted to understand."], 0, 'The reason ～ is that … は理由を整理して伝える形。Because ～ だけだと短く、言い訳っぽく聞こえることもある。'],

  /* ---------- 聞く・確かめる ---------- */
  ['q13', '「何があってそう感じたの？」。特にきっかけとなった出来事を尋ねるなら？', ["Why do you feel that way?", "What made you feel that way?"], 1, 'Why ～? は言い方によって「なんでそんなふうに感じるの？」と責めて聞こえる。What made you ～? は「何があってそう感じたの？」と原因やきっかけに焦点を当てる。Why も口調や文脈によって自然で、責めるとは限らない。'],
  ['q14', '「伝わってる？」。相手の理解力を問わずに、自分の説明を確かめるなら？', ["Do you understand?", "Am I making sense?"], 1, 'Do you understand? は相手の理解力を問うように聞こえることがある。Am I making sense? は自分の説明の伝わり方に焦点を当てる。どちらも口調や場面で印象が変わる。'],
  ['q15', '相手の話を言い直したあと「合ってる？」。自分の理解に焦点を当てて謙虚に聞くのは？', ["Is that right?", "Did I get that right?"], 1, 'Did I get that right? は「僕の理解、合ってる？」。Is that right? は「それって正しい？」と内容を疑うようにも聞こえる。'],
  ['q16', '「その言葉、どういう意味だったの？」。やわらかく、自分の理解の問題として聞くなら？', ["What did you mean by that?", "I'm not sure what you meant by that."], 1, 'I\'m not sure ～ で「よくわからなくて」とやわらかくなる。What did you mean by that? は言い方によって問い詰めているように聞こえる。'],
  ['q17', '「本当に思ってること、教えて」。詰問に聞こえにくいのは？', ["Why don't you tell me what you're actually thinking?", "I'd love to know what you're actually thinking."], 1, 'Why don\'t you ～? は本来「～したら？」だが、強く言うと「なんで言わないの？」と責めて聞こえる。I\'d love to know ～ は気持ちとして伝えるのでやさしい。'],
  ['q18', '「直接聞いてくれたらいいのに」。やさしく伝えるなら？', ["Why don't you just ask me directly?", "You can always ask me directly."], 1, 'You can always ～ は「いつでも～していいよ」と安心させる言い方。Why don\'t you just ～? は just があると不満がにじみやすい。'],
  ['q19', '「もう少し聞かせて」。いちばん温かく、ていねいに聞くなら？', ["Tell me more.", "I'd love to hear more."], 1, 'I\'d love to ～ は「ぜひ～したい」と気持ちがこもる。Tell me more. は短く気軽。'],

  /* ---------- 謝る ---------- */
  ['q20', '相手が傷ついている。「そう思わせてしまったならごめん」と、相手の気持ちを受け止めて謝るのは？', ["I'm sorry if I made you feel that way.", "I'm sorry you feel that way."], 0, 'I\'m sorry you feel that way. は「あなたがそう感じるのは残念」と、自分は悪くないように聞こえて冷たい。'],
  ['q21', '「気を悪くさせてごめん」。言い訳っぽさがなく、はっきり認めて謝るのは？', ["I'm sorry if I upset you.", "I'm sorry I upset you."], 1, 'if がないと「気を悪くさせた」とはっきり認める謝り方。if 付きは「もしそうなら」とやわらかいが、場合によって言い訳っぽく聞こえる。'],
  ['q22', '「もっと早く言えばよかった」。自分の後悔の気持ちを言うのは？', ["I should have told you sooner.", "Sorry I didn't tell you sooner."], 0, 'should have は「すればよかった」と自分の反省。Sorry ～ は相手への謝罪に重点がある。どちらも使えるが、伝わる気持ちの重点が違う。'],

  /* ---------- 誘う・断る ---------- */
  ['q23', '「今夜は出かけたくない」。やんわり断るなら？', ["I don't want to go out tonight.", "I'd rather not go out tonight."], 1, 'I\'d rather not ～ は「できれば～したくない」とやわらかい。I don\'t want to ～ ははっきりしていて強く聞こえる。'],
  ['q24', '「また今度ね」。断るだけでなく、次の機会があることを伝えるのは？', ["Can we take a rain check?", "Maybe next time."], 0, 'take a rain check は「今回はパスだけど、また誘って」と延期の気持ちがはっきり。Maybe next time. は軽い断りで、社交辞令のことも。'],
  ['q25', '「ご飯行かない？」。友達同士の気軽な誘いは？', ["Do you want to grab dinner?", "Would you like to have dinner with me?"], 0, 'grab dinner は「軽くご飯でも」と気軽。Would you like to have dinner with me? はていねいで、デートの誘いのように聞こえる。'],
  ['q26', '「行けない」。予定に都合がつかないことを、角を立てずに言うなら？', ["I can't go.", "I can't make it."], 1, 'I can\'t make it. は「都合がつかない・間に合わない」で角が立たない。I can\'t go. は「行けない」とそっけなく聞こえることがある。'],
  ['q27', '「急かしたくない」。時間の面（早く決めてと言わない）に寄った言い方は？', ["I don't want to rush you.", "I don't want to put pressure on you."], 0, 'rush は「急かす」で時間の面。put pressure on は「プレッシャーをかける」で気持ちの面の圧。'],
  ['q28', '「急がなくていいよ」。もっと短く、気軽に言うなら？', ["Take your time.", "No rush."], 1, 'どちらも「急がなくていい」。No rush. はより短くくだけた言い方、Take your time. は相手のペースを尊重する気持ちがやや強い。'],

  /* ---------- 好き嫌い・気持ち ---------- */
  ['q29', '「辛いものが苦手」。いちばんやわらかく言うなら？', ["I'm not a big fan of spicy food.", "I don't like spicy food.", "I can't stand spicy food."], 0, 'not a big fan of ～ は「あまり好きじゃない」のやんわり版。don\'t like は普通の「好きじゃない」、can\'t stand は「耐えられない・大嫌い」と強い。'],
  ['q30', '「ホラー映画は好きじゃない」。「本当に嫌い」と強く言うのは？', ["I don't really like horror movies.", "I really don't like horror movies."], 1, 'really の位置で意味が変わる。don\'t really like＝あまり好きじゃない（弱い）、really don\'t like＝本当に好きじゃない（強い）。'],
  ['q31', '「楽しみ！」。気持ちが高ぶっていて、待ちきれない感じを出すなら？', ["I'm looking forward to it.", "I can't wait!"], 1, 'I can\'t wait! は「待ちきれない」と感情的。I\'m looking forward to it. は落ち着いた「楽しみにしてる」。'],
  ['q32', '「すごく楽しかった」。いちばん強く気持ちを伝えるのは？', ["It was fun.", "It was so much fun!", "I had a nice time."], 1, 'so much fun が最も強い。It was fun. はシンプル、I had a nice time. は落ち着いたていねいな言い方。'],
  ['q33', '「心配」。いちばん軽い心配は？', ["I'm a bit worried.", "I'm really worried.", "I'm worried sick."], 0, 'a bit worried＜really worried＜worried sick（心配でたまらない）の順に強くなる。'],
  ['q34', '「難しすぎた」。許容できる難しさを超えたという意味は？', ["It was pretty hard.", "It was really hard.", "It was way too hard."], 2, 'way too は単に強い程度ではなく、必要・許容される水準を超えていることを表す。way が too を強める。'],
  ['q35', '「誇りに思う」。目上の人にも使える、対等にたたえる言い方は？', ["I'm proud of you.", "You should be proud of yourself."], 1, 'I\'m proud of you. は親しい間柄なら温かいが、少し上からに聞こえることもある。You should be proud of yourself. は対等。'],
  ['q36', '「ありがとう」。いちばん深く、改まった感謝は？', ["Thanks.", "I owe you one.", "I'm truly grateful."], 2, 'grateful は Thank you より深い感謝。I owe you one. は「借りができたね」と軽いお礼。Thanks. は軽い「ありがと」。'],
  ['q37', '「わかるよ」。相手の立場や背景まで理解していると伝えるのは？', ["I see.", "I get where you're coming from."], 1, 'I see. は「なるほど」と受け取るだけ。I get where you\'re coming from. は「あなたがそう考える背景がわかる」。'],
  ['q38', '「それもそうだね」。全面的な賛成ではなく、納得して引き下がる感じは？', ["I agree.", "Fair enough."], 1, 'Fair enough. は「まあ、それもそうだね」と納得して認める。I agree. は「賛成」とはっきり同意する。'],

  /* ---------- 迷う・決める・願う ---------- */
  ['q39', '「パスタにしようかな」。まだ決め切っていない（気持ちが傾いている）のは？', ["I think I'll go with the pasta.", "I'm leaning toward the pasta."], 1, 'lean toward は「～に気持ちが傾いてる」で決定前。go with は「～に決める」で、ほぼ決めたとき。'],
  ['q40', '「行けたらいいのに」。実際には行けないと分かっているのは？', ["I wish I could go.", "I hope I can go."], 0, 'ここで wish I could は現状とは違うことを願う。hope I can は今後の実現を期待する。wish には I wish you luck. など実現を祈る用法もある。'],
  ['q41', '「最近ずっと忙しい」。自然なのは？', ["I've been busy lately.", "I'm busy recently."], 0, 'lately は「ここ最近ずっと」で have been と一緒に。recently は最近の出来事にも、have been と組み合わせた継続にも使える。I\'m busy recently は不自然。'],
  ['q42', '「久しぶり！」。再会を喜びたいが、不在期間が長いとは強調したくないときは？', ["It's so good to see you!", "Long time no see!"], 0, 'It’s so good to see you! は会えた喜び。Long time no see! は会っていなかった期間を意識する。何日・何か月という決まりはなく、冗談でも使う。'],
  ['q43', '「ちょっと考えさせて」。「ほんの一瞬だけ」と軽く言うのは？', ["Let me think for a second.", "I need some time to think."], 0, 'for a second は「ちょっとだけ」。I need some time to think. は「考える時間がほしい」と、もっと長く・重い。'],

  /* ---------- コース用：語彙・文法・文体の差 ---------- */
  ['q44','大切な友達に、役割や利益ではなく「あなたは私にとって大切」と伝えるなら？',["You're important to me.","You're important for me."],0,'important to me は個人的な価値・気持ち。important for は目的や利益に必要なものに結び付く。後者は具体的な役割の文脈がなければ不自然になりやすい。'],
  ['q45','試験に備えて十分な睡眠が役立つ・必要だと伝えるなら？',["Sleep is important for doing well on the exam.","Sleep means a lot to me."],0,'important for は目的（試験で力を発揮すること）に関係する必要性。means a lot to me は自分にとっての価値や思い入れ。'],
  ['q46','旅行に行くことを「検討している」と伝えるなら？',["I'm thinking of going on a trip.","I'm thinking about my last trip."],0,'think of doing は〜しようか考える。think about は対象について考える。think about doing も検討を表せる。'],
  ['q47','相手の意見に賛成し、その特定の論点にも同意すると言うなら？',["I agree with you on that.","I agree to you."],0,'agree with 人／意見、agree on 論点・合意した事柄、agree to 提案・条件など。agree to you は通常使わない。'],
  ['q48','友人のことを大切に思っている（世話をしているという話ではない）と言うなら？',["I care about my friend.","I take care of my friend."],0,'care about は関心や大切に思う気持ち。take care of は世話・面倒を見ること。care for は文脈で世話や好意を意味する。'],
  ['q49','水泳が得意だと伝えるなら？',["I'm good at swimming.","Swimming is good for me."],0,'good at は技能、good for は利益・健康など。good with children なら子どもの扱いが得意。'],
  ['q50','新しい計画について相手と話したいと言うなら？',["I'd like to talk to you about the plan.","I'd like to talk about you."],0,'talk to/with は話す相手、talk about は話題。talk with は互いに話すことを示しやすいが、talk to も双方向の会話で普通に使う。'],
  ['q51','相手の話を聞いた結果、今まで知らなかった自分の思い込みに気づいたなら？',["I realized I was wrong.","I understand your point."],0,'realize は新たに気づく、understand は理解する。recognize は見分ける・認識する・認めるなど。'],
  ['q52','確認していないが、相手は来ると思い込んでいたと説明するなら？',["I assumed you'd come.","I knew you'd come."],0,'assume は十分確認せず前提とする、know は知っていると示す。believe は信じる・考えるで、根拠や確信は文脈次第。'],
  ['q53','見た目や変化に気づいた（まだ理由は分かっていない）なら？',["I noticed something was different.","I figured out why it was different."],0,'notice は変化や事実に気づく。figure out は考えて理由・答えを理解する。'],
  ['q54','友人に「その事実を私に教えた」と表現するなら？',["She told me the truth.","She said me the truth."],0,'tell は相手を直接置ける。say は She said it to me. のように相手を to で示す。speak は話す行為や言語、talk は会話でよく使う。'],
  ['q55','道で偶然知人の姿が見えたなら？',["I saw him on the street.","I watched him on the street."],0,'see は視界に入る、watch は意識してしばらく見る。look at は視線を向ける。'],
  ['q56','隣の部屋の音が自然に耳に入ったなら？',["I heard a noise next door.","I listened to a noise next door."],0,'hear は音が聞こえる、listen to は意識して聞く。'],
  ['q57','手紙を長い間、愛着を持って大切にしてきたと強調するなら？',["I've cherished this letter for years.","I've liked this letter for years."],0,'cherish は大切にする・愛おしく思い続ける。like は好きという幅広い表現。love は強い好意にも日常的な強調にも使う。'],
  ['q58','職場で、納期が遅れる可能性を落ち着いて懸念していると伝えるなら？',["I'm concerned about the deadline.","I'm terrified of the deadline."],0,'concerned は懸念、terrified は非常に怖い。worried は心配、anxious は不安や緊張を表しやすいが固定の強弱順ではない。'],
  ['q59','期待した結果が得られず残念だったと明確に言うなら？',["I was disappointed.","I was sad."],0,'disappointed は期待に届かなかった残念さ。sad は悲しさ全般、upset は動揺・悲しみ・怒りなどを含み得る。'],
  ['q60','何度試してもうまくいかず、もどかしいと伝えるなら？',["I'm frustrated.","I'm furious."],0,'frustrated は障害やうまくいかない状況へのもどかしさ。furious は激しい怒り、annoyed はいらだち。'],
  ['q61','率直すぎて配慮に欠けるように響いたと言いたいなら？',["That sounded blunt.","That sounded honest."],0,'blunt は遠慮がなく、時に無神経に響く率直さ。honest は正直、direct は遠回しでない、open は隠さず話せること。'],
  ['q62','相手がこちらの事情を考えてくれたことに感謝するなら？',["That was really considerate of you.","That was nice of you."],0,'どちらも自然だが considerate は相手の事情への配慮を明示する。thoughtful は気遣いやよく考えた行動、nice/kind は幅広い親切さ。'],
  ['q63','まだ予定が確定しておらず「行けるかもしれない」と伝えるなら？',["I might be able to go.","I'll definitely go."],0,'might は不確かさ、definitely は強い確信・意思。could や may にも可能性を示す用法があり、数値で決まるわけではない。'],
  ['q64','すでに決まった規則として、身分証が必要と伝えるなら？',["You have to show ID.","You could show ID."],0,'have to は必要性、could は選択肢や可能性にも使う。must なら規則として明示できる。'],
  ['q65','明日の予定について、友人へのカジュアルなDMで自然に対比するなら？',["I'd love to go, but I'm busy.","I'd love to go. However, I'm busy."],0,'but は会話・DM・文章で使える。However は文を区切って対比を示し、改まった文章に合いやすいが、会話で使う人もいる。'],
  ['q66','報告書で「そのため、計画を変更した」と論理的な結果を示すなら？',["Therefore, we revised the plan.","Anyway, we changed the plan."],0,'therefore は前の理由を受けた結果。anyway は話題の再開・切り替えなどに使い、因果は明示しない。会話では so が便利。'],
  ['q67','友人への気軽なメッセージで、もう一つ希望を付け足すなら？',["Also, let's grab lunch.","Furthermore, let's have lunch."],0,'also は幅広い場面に自然。furthermore は論拠などを追加する改まった文章に合うことが多い。'],
  ['q68','同僚への気軽なメッセージで「明日の会議のことだけど」と切り出すなら？',["About tomorrow's meeting...","Regarding tomorrow's meeting..."],0,'about は中立的。regarding は仕事メールなどの話題提示に合いやすい。硬さは文脈次第で、regarding が誤りというわけではない。'],
  ['q69','友達から店の閉店を知ったという、日常的な言い方なら？',["I found out the shop had closed.","I uncovered the shop's closure."],0,'find out は情報を知る日常的な表現。discover は発見・気づきに使える。uncover は隠れていたものを明るみに出す響きがある。'],
  ['q70','友人に日常的な頼み事をするなら？',["Can you help me with this?","Can you assist me with this?"],0,'help は普通の会話や文章で幅広く使う。assist は業務・案内・サービスで使われやすい。どちらも文法的に正しい。'],
  ['q71','「出かける前に鍵をかけるのを覚えておいて」と伝えるなら？',["Remember to lock the door.","Remember locking the door."],0,'remember to do はこれからすることを忘れずに行う。remember doing は過去にしたことを覚えている。'],
  ['q72','歩くのを中断して飲み物を買ったなら？',["I stopped to buy a drink.","I stopped buying drinks."],0,'stop to do は別の行動を止めて目的の行動をする。stop doing はその行動自体をやめる。'],
  ['q73','Wi-Fiの不具合に、試しに再起動する方法を提案するなら？',["Try restarting the router.","Try to restart the router."],0,'try doing は方法を試す、try to do はその行動を実行しようと努力する。両方が自然な場面もある。'],
  ['q74','昔は早起きをしていたが今は違うと伝えるなら？',["I used to get up early.","I'm used to getting up early."],0,'used to do は過去の習慣・状態で今は違うことを示す。be used to doing は慣れていること。'],
  ['q75','今思い返すと勘違いだった、当時の考えを述べるなら？',["I thought the shop was open.","I think the shop is open."],0,'thought は当時の考え、think は今の判断。I thought ... は今もそう思っている場合もあるため、勘違いは文脈で伝える。'],
  ['q76','旅行の経験があるか、特定の過去時点を指定せず聞くなら？',["Have you ever visited Canada?","Did you visit Canada last summer?"],0,'現在完了は今までの経験、過去形＋last summer は特定時期の出来事を聞く。'],
  ['q77','相手に気軽に話し続けてほしい時、会話の相づちとして自然なのは？',["Go on.","Proceed with your explanation."],0,'Go on は会話を促す短い表現。proceed は進行や手続きなど改まった指示にも使う。口調によって Go on がぶっきらぼうにもなり得る。'],
  ['q78','予算の数字を明示せず、値段に見合わないと言うなら？',["It's overpriced.","It's expensive."],0,'overpriced は価格が価値に見合わないという評価。expensive は高価なこと自体を表す。'],
  ['q79','相手の考えが理解できたが、まだ賛成ではないと答えるなら？',["I see what you mean.","I agree with you."],0,'理解したことと賛成することは別。I see what you mean は理解できたという意味。']
];
