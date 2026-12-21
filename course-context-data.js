/* 場面・意図の対比。3つの英文はいずれも成立する。場面に照らして最適なものを選ぶ。
   unit|表現A|意味A|場面A|表現B|意味B|場面B|表現C|意味C|場面C */
(function(){
'use strict';
const rows=`
01|I made her dinner.|私が相手のために作った|友人が忙しそうだったのであなたが夕食を用意した。友人に何をしてあげたか話す。|She made me dinner.|相手が私のために作った|疲れて帰宅したら友人が夕食を用意してくれた。感謝を込めて誰が何をしたか伝える。|We made dinner together.|一緒に作った|友人と二人で材料を切り、料理した。共同作業だったことを伝える。
02|I'm quiet.|普段の性質|初対面の人に、自分はもともと物静かな性格だと伝える。|I'm being quiet.|今意識して静かにしている|友人宅で赤ちゃんが寝ている。今だけ音を立てないようにしていると伝える。|I don't talk much at work.|特定の場面での習慣|職場では話す機会が少ないが家ではよく話す。仕事中の習慣だけ説明する。
03|Let's go to a café.|まだ特定していない一軒|外出中、どこでもいいのでカフェで休みたい。店はまだ決めていない。|Let's go to the café.|双方が知る特定の店|昨日二人で決めたカフェへ向かおうと誘う。|Let's get some coffee.|コーヒーを飲む行為を重視|散歩中、店に入るかテイクアウトかは気にせずコーヒーを飲もうと提案する。
04|Is that your bag?|持ち主を確認|駅で友人の近くに落ちているバッグを見つけた。その人の持ち物か尋ねる。|Is that yours?|対象はすでに明確|友人と一つの傘を見ている。同じ名詞を繰り返さず持ち主を確認する。|Is that for you?|受け取る予定の人を確認|受付に置かれた未開封の荷物。友人宛てに用意されたか確認したい。
05|He spoke clearly.|明瞭に|聞き手全員が説明を理解できた。話し方が明瞭だったと評価する。|He spoke calmly.|落ち着いて|議論が熱くなっても一人だけ感情的にならずに話した。その態度を評価する。|He spoke briefly.|短く簡潔に|時間がない会議で一分だけ発言した。長さに注目して説明する。
06|Are you coming tonight?|今夜来る予定か確認|友人に招待は済んでいる。予定が決まったか中立的に確認する。|Can you come tonight?|都合がつくか・可能か|急に集まりを開くことになった。友人が参加可能か聞く。|Aren't you coming tonight?|来ると思っていたという含み|参加すると聞いていた人が別の予定を話し始めた。少し意外に感じ確認する。
07|I rarely eat out.|めったにしないが時々ある|友人に食生活を説明する。外食は月に一度ほど。|I hardly ever eat out.|ほとんどしない、会話で強調|友人に外食の頻度を聞かれ、年に一度あるかないかだと強調する。|I never eat out.|一度もしない、例外なし|節約のため外食は全くしないと決め、今も例外なく続けている。
08|I'm at the station.|駅という地点|待ち合わせ相手に現在地を伝える。建物内か外かまでは指定しない。|I'm in the station.|駅の中|雨が降っているので駅舎内で待っている。中に入ったことを知らせる。|I'm by the station.|駅のすぐ近く|駅前の店で待っている。駅そのものにはいない。
09|I'm looking for my keys.|探している途中|鍵がなくなり、家の中を手当たり次第探している。|I'm trying to find my keys.|見つけようと努力している|鍵が見つからず、最後に行った場所へ連絡するなど苦労していることを強調。|I've found my keys.|見つかった結果|探し物が終わったので、待っていた友人にもう出発できると報告。
10|I like jazz.|好みを中立的に伝える|自己紹介でジャズが好きだと簡潔に述べる。|I'm into jazz.|今ハマっている・関心がある|最近ジャズを聴き始め、関連動画やライブにも夢中だとカジュアルに話す。|I'm a huge fan of jazz.|大ファンと強調|長年ライブに通い、ジャズが大好きだと熱量を伝える。
11|I went there yesterday.|昨日の出来事|昨日行った場所について、友人に具体的な過去の一回を報告する。|I've been there before.|経験がある|友人に初めて行く場所か尋ねられ、以前訪れた経験があるとだけ答える。|I used to go there.|以前の習慣|学生時代はよく通ったが今はほぼ行かない場所について話す。
12|I live with a friend.|普段の住まい|新しい知人に通常の住居を説明する。友人との同居が続いている。|I'm living with a friend for now.|今のところ一時的な住まい|引っ越し先が決まるまで数週間だけ友人宅で暮らしている。|I'm staying with a friend.|一時的に泊まっている|旅行中、数日だけ友人宅に泊めてもらっていると説明する。
13|I'll call you tonight.|その場の約束|友人から相談したいと言われ、今その場で夜電話すると約束する。|I'm going to call you tonight.|前からの意図・予定|夕方、夜電話するつもりだったことを相手に知らせる。|I'm calling you at eight.|具体的に決めた予定|二人で夜8時に電話すると時間まで決めてある。確認する。
14|You can leave early.|早退してよい・許可|上司として、用事のある同僚が希望すれば早退してよいと伝える。|You should leave early.|早めに帰ることを勧める|友人が疲れている。決めるのは本人だが、早く帰ったほうがよいと思う。|You have to leave early.|必要・義務|施設の規則で全員が通常より早く退出する必要があると説明。
15|I stopped to rest.|休むために立ち止まった|登山の途中、疲れたので歩くのを一時中断した。目的を述べる。|I stopped resting.|休む行為をやめた|休憩が終わり、再び歩き出したと説明する。|I took a break.|休憩した、自然な日常表現|仕事の合間に少し休憩した、と何を中断したかに焦点を置かず話す。
16|It's a bit expensive.|少し高い|店の値段は予算より少し高めだが、買えないほどではない。軽く感想を言う。|It's too expensive for me.|自分には高すぎる|予算を超えるため今回は買えないと店員に説明する。|It's more expensive than I expected.|予想より高い|思っていた金額と実際の値段の差に驚いた。買うかはまだ決めていない。
17|You're important to me.|個人的な価値・大切さ|親しい友人へ、損得や役割ではなく存在そのものを大切に思っていると伝える。|Your support is important for my recovery.|回復という目的のために重要|療養中の人が、友人の支援が回復に役立つと伝える。|You mean a lot to me.|相手が自分にとって大きな存在、感情的|とても支えてくれた親友に、深い感謝と親しみを込めて強く伝える。
17|English is important to me.|個人的に大切・価値がある|趣味や人生の一部として英語を大切にしていると友人に話す。|English is important for my job.|仕事に役立つ・必要|海外の顧客と話す仕事で英語の能力が必要だと説明する。|It's important for me to speak English regularly.|自分が行うことに意味・必要性がある|英語を上達させるには自分が定期的に話すことが重要だと説明する。
18|Why did you decide to move?|理由を直接尋ねる|友人が引っ越すことを決めたと聞き、理由を率直に聞く。非難はしていない。|What made you decide to move?|決断のきっかけを尋ねる|友人の引っ越しを後押しした出来事や経緯に関心がある。|What would make you want to move?|将来の仮定・条件|今は引っ越す予定がない相手に、どんな条件なら引っ越したくなるか尋ねる。
19|I went home because I was tired.|理由を明示|なぜ帰ったのかと聞かれ、疲れていたからだと説明する。|I was tired, so I went home.|経緯から結果へ|一日の出来事を順に話し、疲れた結果帰宅したと続ける。|I went home even though I wasn't tired.|予想に反する事実|疲れてはいなかったが帰る必要があった。対照を伝える。
20|Can I get a coffee?|日常的な注文|カジュアルなカフェでコーヒーを一杯注文する。|Could I have a coffee, please?|丁寧な注文|落ち着いたレストランで店員に丁寧にコーヒーを頼む。|I'd like a coffee.|希望を伝える|店員が何にしますかと聞いたので、希望の品を伝える。
21|I finished the report yesterday.|完了した過去の時間|締切について聞かれ、昨日終えたと具体的な時点を伝える。|I've finished the report.|今は完了している|同僚が待っている。今すぐ確認できる状態になったことを知らせる。|I've been working on the report.|最近続けている作業|報告書に取り組み続けているがまだ終わっていない。進捗を話す。
22|I found out what happened.|情報を知った|友達から事情を聞き、何が起きたか初めて知った。|I figured out what happened.|考えて解明した|手がかりをつなぎ合わせ、自分で何が起きたか理解した。|I looked into what happened.|調べた、結論は未確定|問題が起きたので詳しく調査した。結論はまだ伝えていない。
23|Let's take a look.|ちょっと見てみよう|友人が写真を見せたいと言う。まず目を通そうと誘う。|Let's take a closer look.|もう少し詳しく見よう|資料を一度見たが気になる箇所がある。細部を改めて詳しく確認しようと提案する。|Let's check it out.|見に行く・調べる、くだけた表現|新しい店ができたと聞き、興味を持って友人と実際に見に行こうと誘う。
24|I was relieved.|安心した|悪い結果を心配していたが無事だった。自分の感情を伝える。|It was a relief.|安心できる出来事だった|心配事が解消した知らせ自体がほっとするものだったと説明する。|It was reassuring.|安心させる内容だった|問題は未解決だが、専門家の説明を聞いて安心感を得たと伝える。
25|I see what you mean.|言っていることは理解|友人の意見の意味は分かったが賛成かどうかはまだ決めていない。|I know how you feel.|同じような気持ちが分かる|自分も似た経験をしたので、落ち込む友人の気持ちに共感する。|I totally agree.|強い同意|友人の意見に全面的に賛成していると伝える。
26|Can you open the window?|日常的な依頼|仲の良い同僚に、気軽に窓を開けてと頼む。|Could you open the window?|少し控えめな依頼|初対面の相手に、簡単だが丁寧に窓を開けるよう頼む。|Would you mind opening the window?|相手の負担・都合に配慮|寒いかもしれない相手に、窓を開けてもらって嫌ではないかを意識して頼む。
27|Could you send it to me?|一般的な依頼・弱形に注意|同僚にファイルを送ってほしい。会話で自然な完全な依頼文を使う。|Can you send me a copy?|コピーを一部求める|相手が持つ資料のコピーが欲しい。何を送るかもはっきり伝える。|Would you send it over when you get a chance?|都合のよい時でよい|急ぎではない資料を、手が空いたときに送ってと頼む。
28|I've been busy lately.|最近の状態が続いている|ここ数週間忙しく、今も忙しい。久しぶりの友人に近況を伝える。|I've been keeping busy.|自分で活動して忙しくしている含み|退職後も趣味や予定を入れて充実して過ごしていると話す。|Things have been hectic lately.|慌ただしく混乱するほど|仕事や引っ越しの予定が重なり、余裕がない状況を強調する。
29|What do you mean by that?|言葉の意味・意図を確認|相手の発言の内容は聞こえたが、どういう意味で言ったのか分からない。|Could you say that again?|聞き取れなかった|周囲の騒音で相手の最後の一言が聞こえなかった。|Could you give me an example?|具体例を求める|抽象的な説明は聞き取れたが、具体的にどんな場合か知りたい。
30|How did it go?|結果・経過を尋ねる|友人の面接が終わった。まず全体がどうだったか聞く。|What was it like?|体験や印象を尋ねる|初めて海外で暮らした友人に、どんな体験だったか聞く。|What stood out to you?|特に印象に残った点|友人が展覧会を見てきた。何が特に心に残ったか尋ねる。
31|I'm disappointed that the show was canceled.|期待が外れて残念|楽しみにしていた公演が中止。仕方ないと受け入れているが残念だと友人に伝える。|I'm frustrated that the show was canceled.|状況へのいら立ち・もどかしさ|公演側が何度も日程を変えた末に中止。予定調整が無駄になり、どうにもならない状況にもどかしさを感じる。|I'm devastated that the show was canceled.|非常に深く落胆・打ちのめされた|長年憧れ、ようやくチケットを取った最後の公演が中止。悲しみが非常に大きいことを友人に伝える。
31|I'm worried about the interview.|具体的な結果を心配している|友人との雑談で、明日の面接で失敗するかもしれないと心配していると伝える。|I'm feeling anxious about the interview.|心の落ち着かなさ・不安にも焦点|面接が近づき、そわそわして落ち着かない気持ちが続く。心の状態を伝える。|I'm concerned about how the interview was handled.|進め方への懸念を表明、やや改まった|面接官として、面接の運営方法に問題があったかもしれないと上司に業務上の懸念を伝える。
32|I think we should wait.|普通の意見・提案|会議で急いで決める必要はないと思う。自分の意見を中立的に伝える。|I'd say we should wait.|控えめな判断|十分な情報はないが、尋ねられて現時点の判断を示す。|I'm convinced we should wait.|強い確信|複数の根拠を検討し、待つことが最善だと強く確信している。
33|I might go tomorrow.|行く可能性、未確定|明日行くかまだ迷っている。可能性だけ伝える。|I could go tomorrow.|行けるという選択肢|相手に日程を聞かれ、明日なら可能だと提案する。|I'd go tomorrow if I could.|行けるなら行く、今は難しい|仕事の都合で明日は難しいが、もし可能なら行きたい。
34|I hope I can join you.|実現を期待|予定調整中でまだ参加できる可能性がある。参加できるといいと伝える。|I wish I could join you.|今は難しい願望|勤務が決まり、残念ながら参加できない。行けたらよかったと伝える。|I'd love to join you.|強い意欲|誘いがとても嬉しい。ぜひ参加したいという気持ちを伝える。
35|I have a friend who lives nearby.|どんな友人か説明|近所に住んでいる友人がいると、誰かを特定する形で話す。|My friend lives nearby.|既知の友人の情報|相手も知っている特定の友人について、住んでいる場所を説明する。|A friend of mine lives nearby.|自分の友人の一人|具体的な友人を相手は知らない。一人近くに住む知人がいると話す。
36|The flight was delayed.|遅延という出来事|昨日の旅行で飛行機が遅れた。出来事を報告する。|The flight is delayed.|今の遅延状態|空港で待っている最中。現在の状況を相手に伝える。|The airline delayed the flight.|航空会社を行為者として明示|航空会社が出発を遅らせる判断をしたと確認済み。その主体を明示する。
37|That made me uncomfortable.|不快・居心地悪く感じた原因|会議で個人的な質問をされ、その行為で居心地が悪くなったと伝える。|I found that uncomfortable.|自分の評価・受け止め方|質問の仕方そのものを、個人的には居心地が悪いと評価する。|I felt uncomfortable.|その時の感情|原因ははっきり分からないが、その場で居心地が悪かったと伝える。
38|They had already left when I arrived.|到着より前に出発|集合場所に着いた時、皆はすでに出発していた。時間の前後を明確にする。|They were leaving when I arrived.|到着時に出発途中|到着した瞬間、皆がちょうど出ようとしているのを見た。|They left after I arrived.|到着した後に出発|自分が先に到着し、その後みんなが出発したと話す。
39|I'll go if it rains.|雨が降ることが条件|雨の日だけ開催されるイベント。雨なら行くと言う。|I'll go even if it rains.|雨でも行く|屋外イベントが雨天決行。雨を理由に諦めないと伝える。|I'll go as long as it doesn't rain.|雨が降らない限り行く|雨の日は行かない予定。晴れなら参加すると条件を伝える。
40|At first, I felt nervous.|最初の感情|新しい職場について、最初は緊張していたと話を始める。|I ended up enjoying it.|結果として楽しんだ|乗り気ではなかったイベントが予想に反して楽しかったと結末を述べる。|Looking back, I'm glad I went.|振り返った評価|時間がたった今、イベントに参加したことがよかったと振り返る。
41|Honesty matters to me.|個人として大切な価値|友人との関係で誠実さを重視していると自分の価値観を伝える。|Honesty is essential in a relationship.|必要不可欠と主張|信頼関係を築く条件として誠実さは欠かせないという強い意見を述べる。|I value honesty.|価値を置く、一般的な姿勢|面接で仕事でも私生活でも大切にしている価値観を簡潔に述べる。
42|I appreciate your help.|助力への感謝|同僚に作業を手伝ってもらった。具体的な助けに感謝する。|I appreciate you.|人そのものへの感謝・大切さ|親しい友人が普段から支えてくれる。助けだけでなく存在への感謝を伝える。|I don't take your help for granted.|当然とは思っていない|いつも助けてもらっている相手へ、当たり前に受け取っていないと明確に伝える。
43|I'm thinking about changing jobs.|転職を検討中|将来を考え、転職の可能性について調べ始めた。まだ決めていない。|I'm considering a career change.|職業の方向転換を検討、やや改まった|キャリア相談で、別の職種へ移る可能性を真剣に検討していると説明する。|I've decided to change jobs.|転職を決意|考えた末に転職する決断をしたと友人に報告。
44|It's a bit pricey.|少し値が張る、くだけた|友達と買い物中、値段が少し高めと軽く感想を伝える。|It's out of my price range.|自分の予算では手が届かない|物件を探していて、提示された金額では購入できないと説明する。|It's good value for money.|値段に見合う価値|安くはないが品質が高く、支払う金額に十分見合うと評価する。
45|It's common here.|よくある習慣|友人に、よく見かけるが義務ではない地元の習慣を説明する。|It's expected here.|周囲が期待する振る舞い|明文化された規則ではないが、周囲からそうすることが期待されると説明する。|It's required here.|必須の規則|施設の正式な規則で、そうしないと利用できないと説明する。
46|I support the proposal.|提案を支持|人権に関する具体的な提案を読んで賛成だと表明する。|I'm sympathetic to the idea.|趣旨に共感、全面支持は留保|提案の問題意識には共感するが実行方法は未確認。|I'm concerned about the proposal.|提案への懸念|目的は理解できるが、実施した際の影響に不安がある。
47|I see your point.|相手の論点が理解できる|相手が遅刻の事情を説明した。意見は理解したが賛成とは言っていない。|I partly agree.|一部同意|相手の提案の半分くらいは賛成だが、残りに問題を感じる。|I'm not convinced.|まだ納得していない|説明を聞いたが、根拠が足りず判断を変えるには至っていない。
48|I didn't mean to upset you.|傷つける意図はなかった|自分の発言で友人を傷つけた。意図的ではなかったと説明する。|I didn't realize it would upset you.|影響を予測しなかった|冗談が相手を傷つけるとは気づいていなかったと伝える。|I'm sorry I upset you.|実際の影響への謝罪|意図の弁明より、相手を傷つけた事実に対して謝りたい。
49|From my perspective, it makes sense.|自分の立場では筋が通る|議論で自分の立場から判断した理由を述べる。|I can see why others disagree.|反対する他者の理由も分かる|自分は賛成だが、反対する人々にも理由があると認める。|It depends on your situation.|人の状況次第|どちらが良いかは生活事情によって変わると説明する。
50|What matters most to you?|最も大切なこと|友人と将来の暮らしについて話し、何を一番大切にしているか尋ねる。|What makes you feel that way?|そう感じる理由・経験|友人が不安を打ち明けた。何がそう感じさせるのか尋ねる。|Has your view changed over time?|考えの変化|以前と今で人生についての考え方が変わったか知りたい。
51|The main point is that we need more time.|最も重要な論点|いくつか課題を説明した後、一番重要なのは時間が必要だという点だと伝える。|In short, we need more time.|短い要約|長く説明した後、要するに時間が必要だとまとめる。|What I'm saying is that we need more time.|意図を明確にし直す|相手が時間は十分だという意味に誤解した。自分の意図を言い直す。
52|In other words, we need to start over.|別の言葉で同じことを言う|難しい説明の後、簡単な言い方に置き換える。|To be more precise, we need to start over.|正確さを増す|作業を少し直すだけと誤解されたので、正確には最初から必要だと補足。|What I meant was that we need to start over.|過去の発言意図を訂正|先ほどの発言が継続の提案と受け取られた。元の意図を説明し直す。
53|Freedom matters to me.|自分にとって価値がある|自由を大切にしていると、個人的な価値観を述べる。|Freedom means being able to make your own choices.|概念を定義|自由とは具体的に何かと尋ねられ、自分で選択できることだと説明する。|Freedom doesn't necessarily mean doing whatever you want.|必ずしもそうではないと限定|自由なら何をしてもよいという主張に、例外や制約があると述べる。
54|So you're saying we should wait, right?|相手の主張を確認|相手の説明を聞き、待つべきという意見か確認する。|If I understood correctly, we should wait.|自分の理解の不確かさを示す|複雑な説明の後、正しく聞き取れたか自信がないと示しつつ要約する。|Basically, we should wait.|要点をまとめる|何人かの議論を踏まえ、結論を簡潔に共有する。
55|Let me think for a second.|少し考える時間を得る|突然意見を求められた。答える前に一瞬時間が欲しい。|Off the top of my head, I'd say yes.|とっさの判断・深く検討していない|まだ詳しく考えていないが、第一印象では賛成と答える。|I can't think of the right word.|適切な単語が出てこない|言いたい内容は決まっているが、英語の単語が思い出せない。
56|I see your point, but I'm not sure that's enough.|相手を認めつつ疑問|相手の案の利点は認めるが、対策として十分なのか疑問を伝える。|I disagree with that approach.|明確な反対|提案された方法そのものに反対で、その立場を率直に伝える。|What if we tried another approach?|代替案を提案|反対を強調せず、別の方法を試す可能性を出す。
57|That went well.|素直にうまくいった|友人と企画したイベントが成功し、素直に良かったと伝える。|Well, that went well.|文脈で皮肉になりうる|準備した企画が失敗し、二人で苦笑している。皮肉として言う（声の調子も重要）。|That could've gone better.|もっとよくできた、控えめな不満|結果が完璧ではなかったが、責めず控えめに評価する。
58|Sorry I missed your call.|親しい人への自然な謝罪|友達からの電話に出られなかった。カジュアルなDMで謝る。|I'm sorry I missed your call.|通常の丁寧さ・気持ち|大事な相談の電話に出られず、申し訳ない気持ちをきちんと示す。|I apologize for missing your call.|改まった謝罪|取引先からの重要な電話に出損ねた。業務メールで改まって謝る。
59|Friday doesn't work for me.|都合が合わない|友人に金曜を提案されたが別の予定がある。代替日時はまだ出さず伝える。|Friday is a bit difficult for me.|やわらかく難しいと示す|取引先に金曜を提案されたが調整が難しい。断定を少し控える。|Could we do Monday instead?|代替案を提案|金曜は難しいので、空いている月曜へ変更できるか尋ねる。
60|Do you mean we should cancel?|意図を質問|友人が予定について迷っている。中止したいという意味なのか確認したい。|If that's the case, we could postpone it.|状況を受けた提案|友人が今週は忙しいと説明済み。それなら延期する案を出したい。|Let's figure out what works for both of us.|双方に合う解決を探す|お互いの都合が合わない。どちらかが一方的に譲るのではなく一緒に調整したい。
`.trim().split('\n').map(line=>line.split('|'));
const byUnit=new Map();
for(const [n,...parts] of rows){
 const unit='u'+n, options=[parts[0],parts[3],parts[6]], meanings=[parts[1],parts[4],parts[7]];
 const prev=byUnit.get(unit)||[];
 byUnit.set(unit,[...prev,...[0,1,2].map(i=>({id:unit+'-context-'+(prev.length+i),unit,kind:'C',scene:parts[i*3+2],prompt:'この場面で、伝えたい意図に最も近い表現は？',options,correct:i,meanings,explain:'いずれも文法的に成立します。この場面では「'+meanings[i]+'」を表す表現が最も合います。別の表現も状況・声の調子によって使えます。'}))]);
}
const reception=[
 ['u31','公演が中止になった後、友人が気持ちを伝えています。',"I'm really disappointed, but I understand.",['期待が外れ残念だが事情は理解している','何度も問題が起こり苛立ちを伝えている','ひどく悲しんでいて立ち直れないと強調している'],'disappointed は期待外れ。but I understand は事情を受け入れる気持ち。'],
 ['u31','仕事の定例会議で、同僚が納期について話しています。',"I'm concerned about the delay.",['遅延への懸念を表明している','自分の落ち着かなさを打ち明けている','結果が期待外れだったと落胆を伝えている'],'concerned about は問題や影響への懸念を表し、業務でもよく使う。必ずしも worried より強いわけではない。'],
 ['u17','友人が自分にとっての音楽について話しています。',"Music means a lot to me.",['音楽に個人的に深い価値を感じている','仕事のためだけに音楽が必要だと述べている','音楽の技術が高いと言っている'],'mean a lot to 人 はその人にとって大きな意味・価値がある。'],
 ['u17','仕事についての会話で、同僚が英語の必要性に触れました。',"It's important for me to speak English regularly.",['自分が定期的に英語を話すことが重要だと述べている','英語そのものへの愛着を強く伝えている','相手に英語を話す義務があると指示している'],'for me to speak の me は speak の意味上の主語。to me は個人的な価値を表す場合があるが、ここでは定期的に話す行為の重要性。']
];
for(const [unit,scene,stimulus,options,explain] of reception){
 const list=byUnit.get(unit);list.push({id:unit+'-reception-'+list.length,unit,kind:'L',scene,prompt:'英文を聞いて、話し手の意図に最も近いものを選ぼう。',stimulus,options,correct:0,explain});
}
window.COURSE_CONTEXT={forUnit:id=>byUnit.get(id)||[]};
})();
