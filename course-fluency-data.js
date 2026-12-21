/* 型を自力で取り出す練習。各ユニット2型×4場面。% は入れ替える語句。
   行: unit|型（% を入れ替え）|選ぶ理由|既存型ID（あれば）|日本語~英語の語句 ... */
(function(){
'use strict';
const rows=`
01|I sent % a message.|動作した人は I、受け手を send の直後に置く。||友人にメッセージを送った~my friend|先生にメッセージを送った~my teacher|同僚にメッセージを送った~my coworker|母にメッセージを送った~my mom
01|% sent me a message.|受け取ったのが自分なら me。主語と受け手を逆にしない。||兄が私にメッセージを送った~My brother|先生が私にメッセージを送った~My teacher|同僚が私にメッセージを送った~My coworker|友人が私にメッセージを送った~My friend
02|I'm %.|be＋形容詞で状態。|im-a-little|眠い~sleepy|お腹がすいた~hungry|緊張している~nervous|準備できた~ready
02|I % every day.|一般動詞で習慣。be を足さない。|i-usually|毎日読書する~read|毎日料理する~cook|毎日歩く~walk|毎日英語を勉強する~study English
03|I need a %.|初めて話題にする可算名詞一つ。||ペンが一本必要~pen|椅子が一脚必要~chair|チケットが一枚必要~ticket|袋が一つ必要~bag
03|Where's the %?|双方が特定できるもの。||（例の）鍵はどこ？~key|（例の）バッグはどこ？~bag|（例の）リモコンはどこ？~remote|（例の）充電器はどこ？~charger
04|Is this your %?|名詞の前に所有格 your。|whose|これあなたの傘？~umbrella|これあなたのノート？~notebook|これあなたのパスポート？~passport|これあなたの上着？~jacket
04|The % is mine.|名詞を繰り返さず mine で所有を表す。||その青いペンは私の~blue pen|その赤いバッグは私の~red bag|窓側の席は私の~window seat|その黒い傘は私の~black umbrella
05|That sounds %.|sounds＋形容詞で聞いた印象。|sounds|それは楽しそう~fun|それは難しそう~difficult|それは面白そう~interesting|それは心配になるね~concerning
05|She spoke %.|副詞は話し方・動作を説明。||彼女はゆっくり話した~slowly|彼女ははっきり話した~clearly|彼女は小声で話した~quietly|彼女は自信を持って話した~confidently
06|Are you %?|be の疑問は be を先に。|are-you-free|今空いてる？~free now|今忙しい？~busy right now|眠い？~sleepy|明日の準備できた？~ready for tomorrow
06|Do you %?|一般動詞の疑問は do＋原形。||コーヒー飲む？（習慣）~drink coffee|英語を話す？~speak English|ここで働いてる？~work here|辛い料理好き？~like spicy food
07|I usually %.|習慣・頻度。|i-usually|普段は家で夕食を食べる~have dinner at home|普段は早起きする~get up early|普段はバスで行く~take the bus|普段は夜読書する~read at night
07|I'm % right now.|今進行中の動作には be＋ing。||今仕事中~working|今夕食を作ってる~making dinner|今歩いて帰っている~walking home|今電車を待ってる~waiting for the train
08|Let's meet at %.|地点・時刻に at。||入口で会おう~the entrance|駅で会おう~the station|6時に会おう~six|正午に会おう~noon
08|Let's meet on %.|曜日・特定の日に on。||月曜に会おう~Monday|日曜に会おう~Sunday|金曜の夕方に会おう~Friday evening|来月の10日に会おう~the tenth of next month
09|I'm looking for %.|探す途中でまだ発見していない。||鍵を探してる~my keys|財布を探してる~my wallet|安い宿を探してる~a cheap hotel|静かな場所を探してる~a quiet place
09|I found %.|見つけた・発見した結果を伝える。||スマホを見つけた~my phone|良いレストランを見つけた~a good restaurant|答えを見つけた~the answer|空いている席を見つけた~an empty seat
10|I like % in my free time.|自分の好きな活動を伝える。||暇なとき料理するのが好き~cooking|暇なとき映画を見るのが好き~watching movies|暇なとき絵を描くのが好き~drawing|暇なとき走るのが好き~running
10|What kind of % do you like?|相手が好きな種類を尋ねる。|what-kind|どんな音楽が好き？~music|どんな映画が好き？~movies|どんな料理が好き？~food|どんな本が好き？~books
11|I went to % yesterday.|過去の行き先。|i-went|昨日図書館へ行った~the library|昨日公園に行った~the park|昨日美術館に行った~the museum|昨日病院に行った~the hospital
11|I was % yesterday.|過去の状態。||昨日疲れていた~tired|昨日忙しかった~busy|昨日家にいた~at home|昨日休みだった~off work
12|I'm staying % this week.|一時的な滞在。||今週はホテルに滞在してる~at a hotel|今週は友人の家に泊まってる~with a friend|今週は大阪に滞在してる~in Osaka|今週は両親の家に泊まってる~with my parents
12|I live %.|通常の居住地。||駅の近くに住んでる~near the station|郊外に住んでる~in the suburbs|一人で住んでる~alone|家族と住んでる~with my family
13|I'll %.|その場の判断・申し出・約束。|ill-make-it|手伝うよ~help you|後で電話するよ~call you later|確認してみるよ~check|ドアを開けるよ~open the door
13|I'm going to % this weekend.|予定・意図。|going-to|今週末は髪を切るつもり~get a haircut|今週末は友人を訪ねるつもり~visit a friend|今週末は掃除するつもり~clean my apartment|今週末は映画を見るつもり~watch a movie
14|You can % here.|許可されている行動。||ここで座っていいよ~sit|ここで写真を撮っていいよ~take photos|ここで休んでいいよ~rest|ここでカードを使っていいよ~use your card
14|You have to %.|必要・義務。||登録する必要がある~register|チケットを見せる必要がある~show your ticket|靴を脱ぐ必要がある~take off your shoes|6時までに帰る必要がある~leave by six
15|I enjoy %.|enjoy の後ろは動名詞。||料理を楽しんでる~cooking|散歩を楽しんでる~going for walks|旅を楽しんでる~traveling|英語で話すのを楽しんでる~speaking English
15|I want to %.|want to＋動詞原形で希望。|i-want-to|料理したい~cook|散歩したい~go for a walk|旅行したい~travel|英語で話したい~speak English
16|It's % than I expected.|予想と比較。|even-better|思ったより安い~cheaper|思ったより難しい~harder|思ったより暖かい~warmer|思ったより便利~more convenient
16|It's not as % as I thought.|思っていた程度ほどではない。||思っていたほど高くない~expensive|思っていたほど遠くない~far|思っていたほど難しくない~hard|思っていたほど混んでない~crowded
17|% is important to me.|個人的に価値がある・大切。|means-a-lot|信頼は私にとって大切~Trust|自由は私にとって大切~Freedom|音楽は私にとって大切~Music|家族は私にとって大切~My family
17|% is important for %.|目的・利益・機能に結びつく重要性。|good-for|十分な睡眠は健康に重要~Getting enough sleep;my health|事前準備は発表の成功に重要~Preparation;a successful presentation|正確さはこの仕事に重要~Accuracy;this job|定期的な練習は上達に重要~Regular practice;improvement
18|How long does it take to %?|所要時間を聞く。|how-long-take|駅に歩いていくのにどれくらいかかる？~walk to the station|それを作るのにどれくらいかかる？~make it|ここから帰るのにどれくらいかかる？~get home from here|注文するのにどれくらいかかる？~place an order
18|What time does %?|時刻を聞く。||店は何時に開く？~the store open|映画は何時に始まる？~the movie start|電車は何時に発車する？~the train leave|会議は何時に終わる？~the meeting end
19|I stayed home because %.|because の後に理由。||疲れていたから家にいた~I was tired|雨だったから家にいた~it was raining|体調が悪かったから家にいた~I wasn't feeling well|予定がなかったから家にいた~I had no plans
19|%, so I went home.|so の後に結果。|i-think-because|眠かったので帰った~I was sleepy|店が閉まっていたので帰った~The store was closed|用事が済んだので帰った~I was done|友人が来られなかったので帰った~My friend couldn't come
20|Could I have %, please?|注文する自分の希望。|id-like-to|水を一杯お願いします~a glass of water|メニューをお願いします~a menu|紅茶をお願いします~some tea|ナプキンをお願いします~a napkin
20|Could you %?|相手にしてもらう依頼。|could-you|おすすめを教えてくれますか？~recommend something|これを温めてもらえますか？~heat this up|別々に会計してもらえますか？~split the bill|窓を閉めてもらえますか？~close the window
21|I've % before.|現在までの経験。|have-you-ever|以前ここに来たことがある~been here|以前それを試したことがある~tried it|以前彼に会ったことがある~met him|以前その映画を見たことがある~seen that movie
21|I % last year.|終わった時点の経験は過去形。||去年そこに行った~went there|去年それを試した~tried it|去年彼に会った~met him|去年その映画を見た~saw that movie
22|I found out %.|知らなかった情報を知った。||店が閉店したと知った~the store had closed|彼女が引っ越したと知った~she had moved|会議が中止だと知った~the meeting was canceled|電車が遅れたと知った~the train was delayed
22|I figured out %.|考えて解決・理解した。|i-figured|使い方が分かった~how to use it|問題の解決法が分かった~how to solve the problem|何が悪かったか分かった~what went wrong|どう行くか分かった~how to get there
23|Let's take %.|take と自然に組み合わさる名詞。||休憩しよう~a break|写真を撮ろう~a photo|歩こう~a walk|タクシーに乗ろう~a taxi
23|Let's make %.|make と組み合わせて作る・決める。||計画を立てよう~a plan|決めよう~a decision|コーヒーを入れよう~some coffee|予約しよう~a reservation
24|I feel %.|feel＋形容詞で状態。|i-feel|自信があると感じる~confident|安心した~relieved|ワクワクする~excited|誇らしい気持ち~proud
24|It gave me %.|give＋人＋名詞で得たもの。||自信をくれた~confidence|希望をくれた~hope|安心感をくれた~a sense of relief|やる気をくれた~motivation
25|I can see why %.|相手の事情を理解する。賛同とは限らない。|i-get-that|なぜ疲れてるか分かるよ~you're tired|なぜ心配したか分かるよ~you were worried|なぜそう決めたか分かるよ~you decided that|なぜ困ってるか分かるよ~you're frustrated
25|I agree with %.|意見・判断への同意。||その指摘に同意する~that point|その提案に賛成~your suggestion|その結論に同意する~the conclusion|その意見に賛成~that view
26|Would it be okay if we %?|相手の都合を尋ねる控えめな提案。|okay-with-you|明日会ってもいい？~met tomorrow|別の店へ行ってもいい？~went somewhere else|時間を変えてもいい？~changed the time|後で話してもいい？~talked later
26|I can't %, but how about tomorrow?|断る内容と代案を明確に。|how-about|今日会えないけど明日はどう？~meet today|今話せないけど明日はどう？~talk now|今夜電話できないけど明日は？~call tonight|今日は手伝えないけど明日は？~help today
27|Could you send me %?|could you や send me のつながりも意識。|could-you|写真を送ってくれる？~the photo|リンクを送ってくれる？~the link|住所を送ってくれる？~the address|資料を送ってくれる？~the file
27|I'd like a cup of %.|a cup of の弱形を意識。|id-like-to|コーヒーを一杯ください~coffee|紅茶を一杯ください~tea|ミルクを一杯ください~milk|温かいココアを一杯ください~hot chocolate
28|I've been % lately.|最近続く活動・状態。|ive-been|最近よく走ってる~running a lot|最近料理してる~cooking|最近忙しくしてる~busy|最近英語を練習してる~practicing English
28|I recently started %.|最近始めた出来事。||最近散歩を始めた~walking|最近料理を始めた~cooking|最近新しい仕事を始めた~a new job|最近写真を始めた~taking photos
29|Could you repeat %?|聞こえなかった箇所を特定する。|could-you|最後の部分をもう一度言って？~the last part|その数字をもう一回言って？~that number|名前をもう一度言って？~the name|最初の文を繰り返してくれる？~the first sentence
29|What do you mean by %?|意味・意図の確認。|what-mean|「柔軟」ってどういう意味？~"flexible"|「近いうちに」っていつのこと？~"soon"|そのことで何を言いたいの？~that|「十分」ってどういう意味？~"enough"
30|What did you like most about %?|具体的な体験を聞く。||旅行で何が一番良かった？~the trip|映画で何が一番良かった？~the movie|仕事で何が一番良かった？~the job|イベントで何が一番良かった？~the event
30|What made you decide to %?|選択のきっかけを聞く。||なぜ引っ越すと決めたの？~move|なぜそれを始めたの？~start doing that|なぜ転職しようと思ったの？~change jobs|なぜフランス語を習うと決めたの？~learn French
31|I'm disappointed with %.|期待外れ・失望を表す。|im-a-little|結果にがっかりした~the result|サービスにがっかりした~the service|決定にがっかりしている~the decision|今回の対応にがっかりしている~the way it was handled
31|I'm worried about %.|これからの懸念・心配。|worried-about|結果が心配~the result|明日の天気が心配~tomorrow's weather|費用が心配~the cost|締切が心配~the deadline
32|I think we should %.|意見・提案。|my-opinion|もう少し待つべきだと思う~wait a bit longer|休憩すべきだと思う~take a break|他の選択肢を考えるべきだと思う~consider other options|先に確認すべきだと思う~check first
32|One reason is that %.|理由を一つ示す。|reasons|理由の一つは時間を節約できること~it saves time|理由の一つは費用が安いこと~it costs less|理由の一つは柔軟なこと~it's more flexible|理由の一つは理解しやすいこと~it's easier to understand
33|I might %.|不確かな予定・可能性。|i-think-i-might|少し遅れるかも~be a little late|明日行くかも~go tomorrow|新しい仕事を探すかも~look for a new job|後で電話するかも~call later
33|We could %.|可能な選択肢・控えめな提案。|we-could|もう少し待つのもあり~wait a bit longer|別の方法を試すのもあり~try another way|明日会うのもあり~meet tomorrow|電車で行くのもあり~take the train
34|If I had more time, I'd %.|現実と異なる仮想条件。|if-i-were-you|もっと時間があれば旅行するのに~travel|もっと時間があれば料理をするのに~cook more|もっと時間があれば英語を勉強するのに~study English|もっと時間があれば楽器を習うのに~learn an instrument
34|If I have time tomorrow, I'll %.|実際に起こり得る未来条件。||明日時間があれば電話する~call you|明日時間があれば走る~go for a run|明日時間があれば買い物に行く~go shopping|明日時間があれば読書する~read
35|I know someone who %.|who で人に説明を加える。|ask-someone-works|ここで働いている人を知ってる~works here|英語を教えている人を知ってる~teaches English|良い店を知ってる人を知ってる~knows a good place|その機械を直せる人を知ってる~can fix it
35|I'm looking for something that %.|that で物の特徴を足す。||安いものを探してる~doesn't cost much|長持ちするものを探してる~lasts a long time|持ち運びが簡単なものを探してる~is easy to carry|この部屋に合うものを探してる~fits this room
36|The % was canceled.|行為者より中止された対象に焦点。||会議が中止になった~meeting|便が欠航になった~flight|公演が中止になった~show|予約がキャンセルされた~reservation
36|The % is broken.|今壊れている状態。||時計が壊れている~clock|ドアが壊れている~door|プリンターが壊れている~printer|エアコンが壊れている~air conditioner
37|That made me %.|make＋人＋状態・動詞原形。|made-me|それでうれしくなった~happy|それで笑った~laugh|それで緊張した~nervous|それで考え直した~think again
37|I found it %.|find＋目的語＋補語で評価。||それは役立つと感じた~helpful|それは難しいと感じた~difficult|それは面白いと感じた~interesting|それは分かりづらいと感じた~confusing
38|When I arrived, they had already %.|到着より先に完了した行為。||着いた時には彼らは帰っていた~left|着いた時には彼らは食べ終えていた~finished eating|着いた時には彼らは出発していた~set off|着いた時には彼らは掃除を終えていた~finished cleaning
38|When I arrived, they were %.|到着時に進行中の行為。||着いた時に彼らは食事中だった~eating|着いた時に彼らは話していた~talking|着いた時に彼らは待っていた~waiting|着いた時に彼らは仕事をしていた~working
39|I'd like to join, as long as %.|希望と条件をつなげる。|id-love-but|参加したい、無料なら~it's free|参加したい、時間が合うなら~the timing works for me|参加したい、予算内なら~it's within my budget|参加したい、早く帰れるなら~I can leave early
39|I'd rather wait because %.|結論と理由をつなげる。||時間がないから待った方がいい~we don't have much time|まだ決めていないから待ちたい~I haven't decided yet|準備ができていないから待ちたい~we're not ready|天気が悪いから待ちたい~the weather is bad
40|At first, I was %.|話の導入。最初の状態。||最初は緊張してた~nervous|最初は不安だった~worried|最初はワクワクしてた~excited|最初は戸惑っていた~confused
40|But I ended up %.|予想と違った結果を続ける。|ended-up|でも結局楽しめた~enjoying it|でも結局残った~staying|でも結局友達ができた~making friends|でも結局行った~going
41|For me, the most important thing is %.|自分の価値観を具体化。|most-important|私が最も大切にするのは誠実さ~honesty|私が最も大切にするのは自由~freedom|私が最も大切にするのは信頼~trust|私が最も大切にするのは健康~health
41|To me, that means %.|抽象的な価値を具体的な行動で説明。||私にとってそれは約束を守ること~keeping your promises|私にとってそれは率直に話すこと~speaking openly|私にとってそれは相手の話を聞くこと~listening to others|私にとってそれは責任を取ること~taking responsibility
42|I really appreciate %.|感謝する対象を示す。|appreciate|手助けに本当に感謝してる~your help|正直に話してくれたことに感謝してる~your honesty|支えてくれて本当にありがとう~your support|時間を作ってくれてありがとう~you making time for me
42|I'm concerned about %.|感謝・信頼とは別に懸念を伝える。|worried-about|相手の安全が心配~their safety|予定が心配~the plan|その決め方が気になる~how that decision was made|お金のことが心配~the money
43|I'd love to % someday.|将来の願望。|i-hope-to|いつか海外で働きたい~work abroad|いつか自分の会社を立ち上げたい~start my own business|いつか新しい技術を学びたい~learn a new skill|いつか教えてみたい~teach
43|I haven't decided whether to %.|未確定な選択。||転職するかは未決定~change jobs|引っ越すかは未決定~move|留学するかは未決定~study abroad|申し込むかは未決定~apply
44|It's worth paying for %.|金額に見合う価値。||品質にはお金を払う価値がある~quality|快適さにはお金を払う価値がある~comfort|信頼できるサービスにはお金を払う価値がある~reliable service|良い立地にはお金を払う価値がある~a good location
44|It's over my budget, so %.|価値を否定せず予算制約を述べる。||予算を超えるので別の物を探す~I'll look for something else|予算を超えるので買えない~I can't buy it|予算を超えるので待つ~I'll wait|予算を超えるので安い物が必要~I need a cheaper option
45|It's common to %, but not everyone does it.|一般的な習慣と個人差。||靴を脱ぐのは一般的だが全員ではない~take off your shoes|家で料理するのは一般的だが全員ではない~cook at home|自転車に乗るのは一般的だが全員ではない~ride a bike|現金で払うのは一般的だが全員ではない~pay in cash
45|It depends on %.|一律に決めつけず条件を示す。||人による~the person|地域による~the region|状況による~the situation|世代による~the generation
46|I support %.|賛成する対象を具体化。|i-support|機会均等を支持する~equal opportunity|公平な扱いを支持する~fair treatment|教育への投資を支持する~investment in education|その提案を支持する~that proposal
46|I'm concerned about %.|反対と断定せず具体的な懸念。||費用が心配~the cost|副作用が懸念される~the unintended consequences|実施方法が気になる~how it'll be implemented|証拠不足が懸念される~the lack of evidence
47|I agree that %.|同意する範囲を示す。||費用が重要なのは同意する~cost matters|時間が必要なのは同意する~we need more time|安全が最優先なのは同意する~safety comes first|その問題が深刻なのは同意する~the issue is serious
47|I'm not convinced that %.|根拠に納得していない・判断留保。||それが最良の解決策とはまだ納得していない~it's the best solution|それで解決するとはまだ思えない~it'll solve the problem|費用に見合うとは納得していない~it's worth the cost|今が適切な時期とは納得していない~now is the right time
48|I didn't mean to %.|自分の意図を説明。|didnt-mean|急かすつもりはなかった~rush you|失礼なつもりはなかった~be rude|話を遮るつもりはなかった~interrupt you|心配させるつもりはなかった~make you worry
48|I can see how that might have sounded %.|相手への伝わり方を認める。|can-sound|冷たく聞こえたかもしれないと分かる~cold|きつく聞こえたかもしれないと分かる~harsh|失礼に聞こえたかもしれないと分かる~rude|否定的に聞こえたかもしれないと分かる~negative
49|I can see why some people prefer %.|ある立場の理由を理解する。||一部の人が在宅勤務を好む理由は分かる~working from home|一部の人が公共交通を好む理由は分かる~public transport|一部の人が都会を好む理由は分かる~city life|一部の人が安い選択肢を好む理由は分かる~the cheaper option
49|Others might be more concerned about %.|別の立場の懸念を残す。||他の人は費用がより気になるかも~the cost|他の人は安全がより心配かも~safety|他の人は時間がより気になるかも~the time it takes|他の人は質がより気になるかも~quality
50|What matters most to you when %?|具体的な条件で価値観を聞く。||仕事を選ぶとき何が一番大事？~choosing a job|人と働くとき何が一番大事？~working with others|住む場所を選ぶとき何が一番大事？~choosing where to live|旅行を計画するとき何が一番大事？~planning a trip
50|Has anything changed the way you think about %?|経験による考えの変化を尋ねる。||仕事への考えが変わる出来事はあった？~work|友情への考えが変わる出来事はあった？~friendship|お金への考えが変わる出来事はあった？~money|自由への考えが変わる出来事はあった？~freedom
51|The main point is that %.|結論を先にまとめる。||要点は時間が足りないこと~we need more time|要点は費用が変わったこと~the cost has changed|要点は準備できていること~we're ready|要点はまだ決めていないこと~we haven't decided
51|In short, we need to %.|短い要約と次の行動。||要するに待つ必要がある~wait|要するに確認する必要がある~check|要するに計画を変更する必要がある~change the plan|要するにもう一度話し合う必要がある~talk it through again
52|What I mean is that %.|難しい語を使わず意味を言い直す。|i-mean|つまり払える金額ということ~we can afford it|つまり長く続けられるということ~we can keep doing it|つまり自由に決められるということ~we can decide for ourselves|つまり思っていたのと違うということ~it's different from what I expected
52|It's a way to %.|方法・仕組みを具体的な動作で説明する。||時間を節約する方法だ~save time|お金を節約する方法だ~save money|連絡を取り合う方法だ~stay in touch|健康を保つ方法だ~stay healthy
53|To me, % means being able to make your own choices.|抽象語の定義を自分の立場から説明する。||私にとって自由とは自分で選べること~freedom|私にとって自立とは自分で選べること~independence|私にとって自己決定とは自分で選べること~self-determination|私にとって主体性とは自分で選べること~agency
53|That doesn't necessarily mean %.|定義の境界を示し、過剰一般化を避ける。||必ずしも一人でやるという意味ではない~doing everything alone|必ずしも全員と同意するという意味ではない~agreeing with everyone|必ずしも完璧という意味ではない~being perfect|必ずしも簡単という意味ではない~that it's easy
54|So you're saying that %, right?|相手の主張を確認する要約。|so-you-mean|つまりもっと時間が必要ということ？~you need more time|つまりまだ決めていないということ？~you haven't decided yet|つまり費用が気になるということ？~you're concerned about the cost|つまり今のままがいいということ？~you'd prefer to keep things as they are
54|If I understood correctly, %.|誤解の可能性を残して言い換える。||正しく理解したなら締切は金曜だね~the deadline is Friday|正しく理解したなら参加できるかは未定だね~you're not sure you can join|正しく理解したなら予約は変更されたんだね~the booking has changed|正しく理解したなら予算が問題なんだね~the budget is the issue
55|Let me think for a second. I guess %.|考える時間を取り、仮の意見で会話を続ける。|let-me-x|ちょっと考えさせて。たぶん役立つかな~it could help|ちょっと考えさせて。たぶん面白そう~it sounds interesting|ちょっと考えさせて。たぶん時間が必要かな~we need more time|ちょっと考えさせて。たぶん人によるかな~it depends on the person
55|I can't think of the exact word, but I mean %.|単語が出ない時に説明でつなぐ。|i-mean|単語が出ないけど、支え合える人という意味~someone you can rely on|単語が出ないけど、払える額という意味~a price you can afford|単語が出ないけど、長く続けられるという意味~something you can keep doing|単語が出ないけど、他人の立場を想像すること~imagining how someone else feels
56|I see your point, but %.|相手の主張を受け止めて反論する。|i-get-that|言いたいことは分かるけど証拠がもっと必要だと思う~I think we need more evidence|言いたいことは分かるけど費用も重要だ~cost matters too|言いたいことは分かるけど別の方法もありそう~there may be another way|言いたいことは分かるけど全員に当てはまるとは思わない~I don't think it applies to everyone
56|What would you think if we %?|別案への意見を聞く。|what-think|別案を試したらどう思う？~tried another approach|先にデータを集めたらどう思う？~collected more data first|小さく始めたらどう思う？~started small|もう少し待ったらどう思う？~waited a little longer
57|Are you saying that %?|発言の字面を断定せず意味を確認。|so-you-mean|つまり楽しめなかったってこと？~you didn't enjoy it|つまり簡単じゃなかったってこと？~it wasn't easy|つまり予想外だったってこと？~it was unexpected|つまり残念だったってこと？~you were disappointed
57|Sounds like %, huh?|状況から受け取った印象を軽く確認。|sounds|大変な一日だったみたいだね~it was a tough day|予定通りいかなかったみたいだね~things didn't go to plan|楽しかったみたいだね~you had fun|驚いたみたいだね~you were surprised
58|Sorry, I %.|親しい相手への自然な謝罪。|sorry-i|ごめん、返信忘れてた~forgot to reply|ごめん、メッセージ見逃した~missed your message|ごめん、間違ったファイル送った~sent the wrong file|ごめん、遅れた~was late
58|I apologize for %.|仕事メールなど改まった謝罪。会話なら硬め。||返信の遅れをお詫びします~the delayed reply|混乱を招き申し訳ありません~the confusion|誤ったファイルをお送りしたことをお詫びします~sending the wrong file|遅刻をお詫びします~being late
59|% doesn't work for me.|都合・条件に合わないことを伝える。|works-for|金曜は都合が悪い~Friday|午前中は都合が悪い~The morning|その値段は私には都合が悪い~That price|その締切は都合が悪い~That deadline
59|Could we % instead?|代替案を出す。|how-about|代わりに月曜に会えない？~meet on Monday|代わりに午後に電話できない？~call in the afternoon|代わりに安いものを選べない？~choose something cheaper|代わりに来週に変更できない？~move it to next week
60|Do you mean %?|相手の意図を確認する。|so-you-mean|もっと時間が必要ということ？~you need more time|別の場所がいいということ？~you'd prefer somewhere else|費用が気になるということ？~you're worried about the cost|決められないということ？~you're not sure what to do
60|In that case, we could %.|確認した状況に応じた提案。|we-could|それならもう少し待てるね~wait a bit longer|それなら別の場所を探せるね~find somewhere else|それならもっと安い案を探せるね~look for a cheaper option|それなら後で決めることもできるね~decide later
`.trim().split('\n').map(line=>line.split('|'));
const byUnit=new Map();
for(const [n,frame,note,related,...slots] of rows){
 const id='u'+n, list=byUnit.get(id)||[];
 const index=list.length;
 list.push({id:id+'-frame-'+index,frame,note,related,
  examples:slots.map((slot,i)=>{const [ja,en]=slot.split('~');const parts=en.split(';');let j=0;return {id:id+'-frame-'+index+'-'+i,ja,en:frame.replace(/%/g,()=>parts[j++])};})});
 byUnit.set(id,list);
}
window.COURSE_FLUENCY={forUnit(id){return byUnit.get(id)||[];}};
})();
