/* 同じ場面で意図を変える。各行は固定ID、意図2つ、場面と発話例2組、使い分けの手がかり。
   復習のキーは意図ごと。行の並びを変えてもIDは維持する。 */
(function(){
'use strict';
const rows=`
01|自分がしたことを伝える|相手のためにしたと伝える|友人に朝食のパンケーキを出す。|I made pancakes.|I made you pancakes.|同僚に休憩中のコーヒーを渡す。|I made coffee.|I made you some coffee.|made の直後に人を入れると、誰のためかも伝わる。
02|普段の自分について話す|今日だけの様子として伝える|友人に、今日は口数が少ないねと言われた。|I'm usually pretty quiet.|I'm just quiet today.|同僚に、会議で緊張していたか聞かれた。|I usually get nervous in meetings.|I'm just nervous today.|usually は普段の傾向。just と today で今回に限ると示せる。
03|場所はどこでもいい|前に話した場所に誘う|散歩中の友人とカフェで休みたい。|Let's find a café.|Let's go to the café we talked about.|旅先で友人と本屋に寄りたい。|Let's find a bookstore.|Let's go to the bookstore we talked about.|a は一軒、the と説明を組み合わせると二人に分かる店を指せる。
04|誰の物か確かめる|誰の分か確かめる|テーブルのケーキを指して友人に聞く。|Is that yours?|Is that for you?|受付に届いた箱を指して同僚に聞く。|Is that box yours?|Is that box for you?|yours は持ち主、for you は受け取る人に焦点がある。
05|出来を素直に褒める|予想以上だったと驚きも込める|練習後、仲間のソロを褒める。|That was great!|Wow, that was even better than I expected!|友人が作ったスープを味見する。|This is delicious!|Wow, this is even better than I expected!|than I expected は元の期待との比較。相手によっては期待が低かったようにも聞こえる。
06|予定を普通に確認する|来ると思っていた驚きも伝える|友人が今夜の食事に来るか聞く。|Are you coming tonight?|Aren't you coming tonight?|仲間が明日の練習に参加するか聞く。|Are you joining us tomorrow?|Aren't you joining us tomorrow?|否定疑問は予想とのずれを含みやすい。言い方次第で催促にも聞こえる。
07|例外がある余地を残す|例外がないと言い切る|同僚に週末も働くのかと聞かれた。|I hardly ever work weekends.|I never work weekends.|友人に家で揚げ物を作るか聞かれた。|I hardly ever fry food at home.|I never fry food at home.|hardly ever なら、ごくたまにはある。never は文字どおりなら一度もない。
08|待ち合わせ場所に着いたと伝える|建物の中にいると絞り込む|電話で友人に駅での居場所を伝える。|I'm at the station.|I'm inside the station.|雨の日に同僚と美術館で落ち合う。|I'm at the museum.|I'm inside the museum.|at は地点を示す。inside なら屋外で待っている可能性を除ける。
09|手伝いを申し出る|自分が引き受けると言う|友人が重いバッグを持っている。|Can I help you with that?|I'll carry it for you.|同僚が会場の片付けに追われている。|Can I help you clean up?|I'll take care of the cleanup.|Can I help は相手に選択を残す。I'll は引き受ける意思を示す。
10|好みをさらっと紹介する|最近夢中だと伝える|初対面の人とギターの話になった。|I like playing guitar.|I've been really into playing guitar lately.|友人に最近の趣味を聞かれた。パン作りの話をする。|I like baking bread.|I've been really into baking bread lately.|be into は会話で関心を表す。really と lately で熱量と時期を足せる。
11|過去の一回を話す|以前はよくしていたと話す|友人と以前住んでいた街の喫茶店を通った。|I went there once.|I used to go there a lot.|同僚と川沿いのランニングの話をしている。|I ran there once.|I used to run there a lot.|used to は以前の習慣で、今は違うという含みが出やすい。
12|普段の生活として話す|一時的な事情だと伝える|知人に在宅勤務について説明する。|I work from home.|I'm working from home for now.|友人に兄と住んでいると話す。|I live with my brother.|I'm living with my brother for now.|進行形に for now を添えると、当面の状況だと明確になる。
13|今ここで引き受ける|すでに手配した予定を伝える|旅行仲間とレンタカーの受け取りを相談中。|I'll pick up the car.|I'm picking up the car at nine.|同僚と空港への出迎えを相談中。|I'll meet them at the airport.|I'm meeting them at the airport at noon.|この場の I'll は申し出。進行形と具体的な時刻なら手配済みと伝えやすい。
14|相手の自由に任せる|そうした方がいいと勧める|疲れた同僚に早退について声をかける。|You can leave early if you want.|I think you should leave early.|友人が外で休もうか迷っている。|You can take a break if you want.|I think you should take a break.|can は選択肢、should は助言。対等な相手に許可を出すように聞こえないかも考えよう。
15|一度試してはと対策を提案する|難しくてもやってみてと促す|友人のパソコンが重い。再起動について話す。|Try restarting it.|Try to restart it.|同僚が眠れないと言う。早寝について話す。|Try going to bed earlier.|Try to go to bed earlier.|try doing は方法を試す、try to do は実行への努力。実際には重なる場面もある。
16|少し高いと感想だけ伝える|予算を超えていて無理と伝える|友人に旅行先のホテルを提案された。|It's a bit more than I expected.|That's more than I can afford.|楽器店で店員にギターを勧められた。|It's a little pricier than I expected.|That's more than I can spend.|期待との比較だけなら購入の余地がある。can afford や can spend は自分の上限を示す。
17|自分の中で大切にしている|具体的な目的に必要だと伝える|映像を作っている友人と、音楽が大切だという話をしている。|Music is important to me.|Music is important for setting the mood.|同僚に、英語を勉強する理由を話す。|English is important to me.|English is important for my job.|to me は個人的な価値。for の後ろに目的や用途を置くと何に必要かが伝わる。
17b|相手の存在が大切だと伝える|具体的な行動への感謝を伝える|引っ越しを手伝ってくれた親友と話す。|You mean a lot to me.|It meant a lot to me that you helped me move.|悩みを聞いてくれた友人と別れるところ。|You're important to me.|It meant a lot to me that you listened.|人を主語にすると存在そのものに焦点が移る。恋愛感情の有無までは決まらない。
18|決めた理由を率直に聞く|決め手になったきっかけを聞く|友人が海外に引っ越すと決めた。|Why did you decide to move abroad?|What made you decide to move abroad?|同僚が転職を決めた。|Why did you decide to change jobs?|What made you decide to change jobs?|What made you は決断を促した要因に焦点がある。Why も口調次第で自然な質問になる。
19|なぜ帰るのか聞かれ、帰ることに理由を添える|状況を説明してから帰る判断を伝える|友人との食事中、疲れたので帰る。|I'm heading home because I'm tired.|I'm tired, so I'm heading home.|集まりの途中で、明日が早いので帰る。|I'm leaving because I have an early start tomorrow.|I have an early start tomorrow, so I'm leaving.|because の後は理由。so の後はその結果どうするかを置く。
20|いつもの店で気軽に注文する|初めての店で少し丁寧に頼む|カフェでアイスコーヒーを注文する。|Can I get an iced coffee?|Could I have an iced coffee, please?|パン屋でクロワッサンを二つ買う。|Can I get two croissants?|Could I have two croissants, please?|どちらも店で使える。could と please を組み合わせると丁寧さを出しやすい。
21|終わって今使えると伝える|作業中で完了は約束しない|同僚から資料の進捗を聞かれた。|I've finished the slides.|I've been working on the slides.|友人に旅行の計画がどうなったか聞かれた。|I've finished planning the trip.|I've been planning the trip.|finished は完了を明示。been doing は取り組んできた過程が中心で、完了したかは別。
22|情報を得て分かった|自分で考えて突き止めた|同僚に、エラーの原因が分かったと報告する。|I found out what caused the error.|I figured out what caused the error.|友人に、切符の買い方が分かったと言う。|I found out how to buy a ticket.|I figured out how to buy a ticket.|figure out は考えて解決した過程を感じさせる。find out では方法を特定しない。
23|軽く目を通してほしい|詳しく検討してほしい|同僚に見積書の確認を頼む。|Can you take a quick look at this estimate?|Can you take a closer look at this estimate?|仲間に演奏会の予定表を見てもらう。|Can you take a quick look at the schedule?|Can you take a closer look at the schedule?|quick は短時間、closer は今より詳しく。頼む作業量の印象が変わる。
24|自分がほっとしたと伝える|知らせが安心材料になったと伝える|友人から無事に着いたと電話があった。|I'm relieved you got there safely.|It's reassuring to hear you got there safely.|同僚から代役が見つかったと連絡が来た。|I'm relieved we found a replacement.|It's reassuring to know we have a replacement.|relieved は心配が和らいだ気持ち、reassuring は安心につながる情報の性質。
25|理解したが賛否は保留する|心から同意する|友人が旅行を短くしたい理由を説明した。|I see what you mean.|I couldn't agree more.|同僚が会議を減らしたい理由を話した。|I see where you're coming from.|I totally agree.|理解を示すだけでは賛成とは限らない。couldn't agree more は強い同意。
26|親しい人に気軽に頼む|断る余地をはっきり残す|友人に駅まで車で送ってほしい。|Can you give me a ride to the station?|Could you give me a ride to the station? No worries if you can't.|仲間に明日の当番を代わってほしい。|Can you cover for me tomorrow?|Could you cover for me tomorrow? It's fine if you can't.|助動詞だけでなく、無理なら断っていいと添えると相手が判断しやすい。
27|急がなくていいと伝える|今日中という期限を明示する|同僚にファイルを送ってもらう。|Could you send it over when you get a chance?|Could you send it over by the end of the day?|友人に写真を送ってほしい。|Can you send me the photos when you have a minute?|Can you send me the photos by tonight?|when you get a chance は相手の都合に任せる。by は期限。音声で語のつながりも確認しよう。
28|忙しい近況を淡々と話す|慌ただしくて余裕がないと伝える|友人に最近の仕事について聞かれた。|I've been busy at work.|Work's been hectic lately.|同僚に引っ越し後の暮らしを聞かれた。|I've been busy since the move.|Things have been hectic since the move.|hectic は忙しさに加えて、落ち着かない様子も伝わる。
29|音が聞き取れず繰り返してほしい|言葉は聞こえたので意味を確かめたい|騒がしい店で友人が「距離を置きたい」と言った。|Sorry, could you say that again?|When you say “space,” what do you mean?|会議で同僚が「もっと柔軟に」と言った。|Sorry, I missed that. Could you repeat it?|What do you mean by “flexible” here?|聞こえなかったのか、意味を確認したいのか。後者なら気になる言葉を指定できる。
30|結果や進み具合を聞く|本人がどんな体験をしたか聞く|友人が初めての舞台を終えた。|How did the show go?|What was it like being on stage?|同僚が初めて海外出張をした。|How did the trip go?|What was it like working abroad?|How did it go は経過や結果。What was it like は体験の中身を話しやすい。
31|友人に軽く残念がる|変更続きでもどかしいと伝える|楽しみにしていた公演が何度も延期された末に中止。友人と話す。|I'm a little bummed the show got canceled.|I'm frustrated they kept changing the date.|何度も調整した旅行が中止になり、友人と話す。|I'm a bit disappointed we can't go.|It's frustrating to keep changing our plans.|bummed はくだけた落胆。frustrated には思うように進まないいら立ちもある。
31b|楽しみだった気持ちを伝え、相手を責めない|約束を守ってもらえず傷ついたと率直に伝える|友人が直前に夕食をキャンセルした。|I understand. I was really looking forward to dinner, though.|I feel let down that you canceled at the last minute.|友人が来ると言っていた発表会に来なかった。|I was really looking forward to seeing you there.|I felt let down when you didn't show up.|let down は相手への期待が外れた響き。looking forward to も口調次第では責めるように聞こえる。
31c|具体的な結果が心配だと伝える|自分の落ち着かなさを打ち明ける|面接の前夜に友人と話す。|I'm worried I'll freeze up.|I'm feeling anxious about tomorrow.|大事な演奏会の直前、仲間と話す。|I'm worried I'll miss my cue.|I'm feeling anxious about going on stage.|worried と anxious は重なる。ここでは心配の中身を言ったか、心の状態を中心にしたかを比べよう。
31d|相手の残念な気持ちに寄り添う|自分も楽しみにしていたと伝える|友人が二人で行くはずだったライブの中止を嘆いている。|Oh, that's a shame. I know you were excited.|I'm disappointed too. I was really looking forward to it.|友人が二人で参加する料理教室の中止を残念がっている。|That's too bad. I know you really wanted to go.|I'm a little bummed too. I was looking forward to cooking together.|That's a shame は出来事への反応。I と too を使うと、自分も同じ気持ちだと明示できる。
32|控えめに自分の考えを出す|確信を持って主張する|同僚と公開を延期するか話し合う。|I'd say we should wait.|I'm convinced we should wait.|友人と引っ越し費用を先に貯めるか相談中。|I think we should save up first.|I'm sure we should save up first.|I'd say は判断をやわらげやすい。convinced や sure は確信を明示する。
33|可能性はあるがまだ未定|候補の一つとして提案する|仲間と明日集まるか話す。|We might meet tomorrow.|We could meet tomorrow.|友人と旅行で電車を使うか相談する。|We might take the train.|We could take the train.|might は見込み、could は選択肢として提案できる。会話の流れでも変わる。
34|まだ実現の可能性がある|実現できず残念だと伝える|友人に週末の集まりに誘われた。|I hope I can make it.|I wish I could make it.|同僚から海外出張に同行できるか聞かれた。|I hope I can go with you.|I wish I could go with you.|hope は実現への期待。wish I could は現状では難しいという含みが強い。
35|誰のことか特徴で絞る|すでに分かっている人に情報を足す|友人にギターを弾く姉を紹介する。|This is my sister who plays guitar.|This is my sister, and she plays guitar.|同僚に大阪で働く友人を紹介する。|This is the friend who works in Osaka.|This is my friend, and she works in Osaka.|who で特徴を指定する形と、紹介を終えてから and で補う形。話すときは区切り方にも注目。
36|出来事だけを報告する|誰が決めたかも明示する|同僚に会議の中止を伝える。|The meeting was canceled.|The manager canceled the meeting.|友人に便の変更を伝える。|Our flight was changed.|The airline changed our flight.|受け身にすると誰がしたかを省ける。行為者を言っても、それだけで非難にはならない。
37|自分がどう感じたかに絞る|きっかけが相手の言動だと明示する|友人が人前で冗談を言い、居心地が悪かった。|I felt uncomfortable.|That joke made me uncomfortable.|同僚が会議で私生活に触れ、戸惑った。|I felt awkward.|That question about my personal life made me feel awkward.|I felt は自分の気持ち。made me は何が影響したかまで特定する。
38|着いた時点ですでに終わっていた|着いたときちょうど終わるところだった|友人に、会議の最後に間に合ったか説明する。|The meeting had already ended when I arrived.|The meeting was just ending when I arrived.|仲間に、演奏が終わる頃に会場に着いたと話す。|The show had already finished when I got there.|The show was just finishing when I got there.|had already は到着より前。was ending はその瞬間の進行を描く。
39|条件が満たされれば行く|条件が満たされなくても行く|仲間と、晴れたらハイキングに行くか相談中。|I'll go if it's sunny.|I'll go even if it's cloudy.|友人と、席が取れたらライブに行くか話す。|I'll go if we can get seats.|I'll go even if we have to stand.|if は条件。even if はその事情にもかかわらず判断が変わらないと言える。
40|意外な結末を中心に話を締める|今振り返ってどう思うかで締める|緊張していた初舞台の話を友人にしている。|I ended up having a great time.|Looking back, I'm glad I did it.|苦労した初出張の話を同僚にしている。|I ended up learning a lot.|Looking back, I'm glad I went.|ended up は成り行きや結果。Looking back は今の自分から見た評価。
41|自分の好み・価値観として話す|関係を続けるための必須条件だと伝える|友人と、交際で正直さをどのくらい重視するか話す。|Honesty matters to me.|I need honesty in a relationship.|仲間と、チームでお互いを尊重することについて話す。|I really value mutual respect.|I can't work on a team without mutual respect.|value は大切にする姿勢。need や can't ... without は譲れない条件に聞こえやすい。
42|具体的な助けに感謝する|普段から支えてくれる人そのものに感謝する|落ち込んだ日に話を聞いてくれた親友にお礼を言う。|Thanks for listening today.|I really appreciate having you in my life.|何度も練習に付き合ってくれる仲間に感謝を伝える。|Thanks for practicing with me today.|I'm really glad you're on my team.|行動を挙げると何が嬉しかったかが明確。存在への感謝は親しみが強く出やすい。
43|考え始めた段階だと伝える|すでに決断したと伝える|友人に転職の話をする。|I'm thinking about changing jobs.|I've decided to change jobs.|家族に海外で働く話をする。|I'm thinking about working abroad.|I've decided to work abroad.|thinking about は検討中。decided は決断済みで、手続きが完了したとは限らない。
44|自分の予算の問題だと伝える|内容に対して値段が高いと評価する|友人が旅行先のホテルを提案した。|It's out of my price range.|I don't think it's worth that much.|同僚に有料講座を勧められた。|It's more than I can spend right now.|I don't think it's worth the money.|予算の話なら良し悪しは保留できる。worth では相手が選んだものの価値にも踏み込む。
45|よくある習慣だと紹介する|守る決まりだと説明する|海外の友人に、訪問先で靴を脱ぐことを説明する。|People usually take their shoes off here.|You have to take your shoes off here.|新しい同僚に、受付での記帳を説明する。|People usually sign in here.|You have to sign in here.|usually は頻度で、義務とは限らない。have to を使う前に本当に規則か確認しよう。
46|目的には共感するが手段への賛否は保留|具体的な案を支持する|友人と、公共交通の運賃を下げる案について話す。|I like the idea of making travel more affordable.|I support this plan to cut fares.|同僚と採用の公平性を高める新制度を議論する。|I agree with the goal of making hiring fairer.|I'm in favor of this new hiring policy.|goal や idea は理念に焦点を置ける。this plan や this policy なら支持の対象が明確。
47|一理あるがまだ納得していない|一部分には賛成だと明言する|同僚が経費削減を提案した。|I see your point, but I'm not convinced.|I agree with the part about cutting travel costs.|友人が旅行の予定変更を提案した。|I get what you mean, but I'm not sure yet.|I agree that we should leave earlier.|理解と賛成は別。agree の後に範囲を示すと、提案全体への同意と区別できる。
48|悪気がなかったと説明する|実際に与えた影響を謝る|冗談で友人を傷つけたと分かった。|I didn't mean to hurt you.|I'm sorry I hurt you.|会議で同僚の発言を遮ってしまった。|I didn't mean to interrupt you.|I'm sorry I interrupted you.|didn't mean to は意図の説明だけで終わることがある。謝りたいなら影響に触れて sorry を伝える。
49|自分の事情に限って賛成する|他の人には合わない理由を認める|同僚と週5日の在宅勤務について話す。|Working from home full-time works for me.|I can see why people with limited space prefer the office.|友人と早朝の練習について話す。|Early practice works for me.|I get why that's hard for people who work late.|for me で判断の範囲を絞る。I can see why は別の立場への理解を示す。
50|何を優先するか尋ねる|そう考えるようになった経験を尋ねる|友人が仕事を選ぶ基準について話している。|What matters most to you in a job?|What made you feel that way about work?|友人が長く暮らす街を考えている。|What matters most to you when choosing a place to live?|What shaped the way you think about where to live?|優先順位を知りたいか、その背景を知りたいか。後者は相手が考えを話してから聞こう。
51|話の冒頭で一番の論点を示す|長い説明の最後に要約する|チームに、準備の時間が足りないと伝える。|The main issue is that we need more time.|In short, we need more time.|旅行の相談で、費用が問題だと伝える。|The main issue is the cost.|So basically, it costs too much.|main issue は中心となる問題を示す。In short や So basically は話をまとめやすい。
52|誤解された発言の意図を訂正する|曖昧だった内容を正確に絞る|同僚に、修正が必要なのは冒頭だけだと伝える。|I meant just the opening, not the whole thing.|To be more specific, we need to revise the first paragraph.|友人に、予定を変えたいのは時間だけだと伝える。|I meant the time, not the date.|More specifically, I'd like to start at six.|I meant は元の意図に戻る。more specifically は情報を付け足して範囲を絞る。
53|自分の言葉で意味を定義する|よくある解釈に例外を示す|友人と自由とは何か話している。|To me, freedom means making my own choices.|Freedom doesn't necessarily mean doing whatever you want.|同僚と仕事の成功について話している。|To me, success means doing work I'm proud of.|Success doesn't necessarily mean earning more.|doesn't necessarily は必ずしもそうとは限らないという限定。全面否定より余地がある。
54|自分の理解が合っているか確認する|合意済みの内容を要約する|会議で公開を来週に延期する話が出た。|So we're waiting until next week, right?|To sum up, we're waiting until next week.|友人と駅で6時に会う話をしている。|We're meeting at the station at six, right?|So, six at the station it is.|right? は訂正を促せる。要約で決定事項として言う前に合意を確かめよう。
55|考える時間を少しもらう|その場で浮かんだ暫定案だと断る|同僚に作業に必要な日数を聞かれた。|Let me think for a second.|Off the top of my head, maybe three days.|友人に次の旅行先を聞かれた。|Give me a second to think.|My first thought is Kyoto.|考える間を取るか、ひとまず答えるか。off the top of my head には未確認という含みがある。
56|疑問をやわらかく伝える|反対の立場を明確にする|同僚が確認作業を省く案を出した。|I'm not sure skipping the check is a good idea.|I'm against skipping the check.|仲間が直前に曲を変えたいと言った。|I'm not sure we should change the song now.|I disagree with changing the song this late.|I'm not sure は反対をやわらげる場合も本当に迷う場合もある。against は反対を明示する。
57|失敗を軽い自虐で笑いに変える|冗談を交えず控えめに反省する|自分の発表でスライドが一枚も映らなかった。親友に話す。|Well, that went perfectly!|That could've gone better.|自分が焼いたパンが真っ黒になった。家族に話す。|Well, I'm quite the baker!|I could've done a better job.|事実と逆の褒め言葉は状況と声の調子で冗談になる。文字だけでは皮肉が伝わらないこともある。
58|親しい友人に短く謝る|初対面の取引先に改まって謝る|待ち合わせに遅れて到着した。|Sorry I'm late!|I apologize for keeping you waiting.|相手の電話に出られず折り返した。|Sorry I missed your call!|I apologize for missing your call.|相手との距離と迷惑の大きさで選ぶ。I apologize は日常会話では改まって響きやすい。
59|難しいとやわらかく伝え、調整の余地を残す|無理と明言して代案を出す|同僚から金曜に打ち合わせを提案された。|Friday might be a little tricky for me.|I can't do Friday. How about Monday?|友人に夕方6時集合と提案された。|Six might be a bit tough for me.|I can't make it at six. Could we do seven?|might be tricky だけでは断りと伝わらない場合がある。代案があれば次の調整に移りやすい。
60|相手の意図を確認してから動く|事情を受け止め妥協案を出す|友人が今週末の旅行は厳しいかもと言った。|Do you mean you'd like to cancel the trip?|I get it. Would a day trip work better?|同僚が今月の締め切りは厳しいと言った。|Are you saying we need more time?|I see. Could we deliver just the first part this month?|確認は相手の意図を決めつけずに済む。妥協案も質問にすると相手に選択が残る。
`.trim().split('\n').map(line=>line.split('|'));
const byUnit=new Map();
for(const [key,a,b,s,x,y,t,z,w,why] of rows){
 const unit='u'+key.slice(0,2), list=byUnit.get(unit)||[];
 for(const side of [0,1]){
  const id='tone-'+key+'-'+side;
  const group=[[s,x,y],[t,z,w]].map(([scene,left,right],slot)=>({
   id,unit,slot,scene,prompt:side?b:a,model:side?right:left,other:side?left:right,otherGoal:side?a:b,criteria:why
  }));
  list.push(group);
 }
 byUnit.set(unit,list);
}
// 書く相手と目的を添え、口語の機械的な置換にしない。
const writing={
 '06':['友人への確認DM','Still coming tonight?','Still joining us tomorrow?','主語や be 動詞を省いた気軽な確認。驚きや催促は文脈次第。'],
 '17':['制作メモや業務上の説明','Music plays a key role in setting the mood.','English is essential for my work.','目的についての説明。essential は不可欠という強めの言い方。'],
 '17b':['親しい人に送るDM','Thanks again for helping me move. It meant a lot.','Thanks for listening. It really meant a lot.','何が嬉しかったかを先に書くと、感謝の対象が伝わりやすい。'],
 '26':['友人へのDM','Any chance you could give me a ride to the station?','Any chance you could cover for me tomorrow?','Any chance ...? は可能かどうかを軽く尋ねる言い方。会話でも使える。'],
 '27':['期限を伝えるメール','Could you please send the file by the end of the day?','Could you please send the photos by tonight?','期限が大切なら、依頼を丁寧にしても日時は具体的に。'],
 '31':['主催者に送るメール','I was disappointed to hear that the show was canceled.','I was disappointed to hear that the trip was canceled.','落胆を落ち着いて伝える例。繰り返す変更への不満までは書いていない。'],
 '31b':['友人へのDM','I get it. I was really looking forward to dinner, though.','I was hoping to see you there. I missed you!','文字では声の調子が伝わらない。後者は会えず寂しかった気持ちも加わる。'],
 '31c':['事情を相談するメール','I’m concerned I might freeze up during the interview.','I’m concerned I might miss my cue.','具体的な懸念を示す少し改まった書き方。anxious の単なる丁寧語ではない。'],
 '31d':['友人へのDM','Such a shame about the concert!','Such a shame about the cooking class!','短く出来事を残念がる言い方。自分も期待していたと伝えるなら一言足そう。'],
 '43':['決定を伝えるメール','I’ve decided to take a new job.','I’ve decided to work abroad.','take a new job は新しい仕事を引き受けるところまで意味が具体的になる。'],
 '47':['一部賛成を伝えるメッセージ','I agree that we should cut travel costs.','I agree that we should leave earlier.','賛成する範囲を that の後で明確にできる。会話にも使える。'],
 '48':['謝罪のメッセージ','I’m sorry my joke hurt you.','I’m sorry I cut you off in the meeting.','先に何を謝るか書くと、意図の説明だけで終わるのを避けられる。'],
 '57':['友人へのDM','Not a single slide showed up. So much for my big presentation!','I burned the bread. So much for my baking skills!','失敗した事実を先に書くと自虐だと伝わりやすい。'],
 '58':['取引先へのメール','I apologize for the delay. Thank you for waiting.','I apologize for missing your call.','前者は待ってくれたことへの感謝も追加。親しい相手へのDMなら会話の短い表現も自然。'],
 '59':['代案を添えたメッセージ','I’m unavailable on Friday. Would Monday work for you?','Can’t make it at six. How about seven?','前者は仕事向き、後者は友人向き。どちらも代案が明確。']
};
function written(q){
 const row=writing[q.id.split('-')[1]];
 return row?{title:row[0],en:row[1+q.slot],note:row[3]}:null;
}
window.COURSE_TONE={written,groups:id=>byUnit.get(id)||[],forUnit:(id,slot=0)=>(byUnit.get(id)||[]).map(group=>group[slot])};
})();
