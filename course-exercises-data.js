/* 第3段階：ユニット内で解く練習問題。既存の比較文や自由練習とは別の作例。
   M: 意味・ニュアンスの理解 / C: 場面に合う表現 / L: 音声理解 / P: 自分の言葉で発話・英作文
   M/C/L行 = unit|種別|問い|提示文（Lのみ音声）|正答|誤答1|誤答2|解説
   P行 = unit|P|お題|回答例1|回答例2|自己確認点
   正答は画面でシャッフル。Pは複数解を許容し、自動採点しない。
   安定IDは unit + 種別。自由練習・習熟判定用の問題プールとは分ける。
*/
(function(){
'use strict';
const rows = `
01|M|行為の主語を理解しよう。誰が誰を迎えた？|My brother met me at the airport.|兄が私を空港で迎えた|私が兄を空港で迎えた|兄と私は空港へ向かった|My brother が主語、met me が「私に会った／迎えた」。at は場所を足す。
01|C|「彼女は昨日、私に写真を送った」と言うなら？||She sent me a photo yesterday.|She me sent a photo yesterday.|I sent her a photo yesterday.|send + 人 + 物で「人に物を送る」。時間は文末に置ける。
01|L|誰が何をした？|Tom made dinner for his sister.|トムが妹／姉のために夕食を作った|姉妹がトムのために夕食を作った|トムは姉妹と外食した|Tom が主語、made dinner が行為、for his sister が受益者。
01|P|同僚が今朝あなたにコーヒーを買ってきてくれたと話そう。|My coworker bought me a coffee this morning.|A colleague got me some coffee this morning.|誰が・誰に・何を・いつ、が伝わるか。
02|M|今の状態と習慣のどちらを述べている？|I'm nervous about presentations.|発表について緊張している／不安を感じる|今まさに発表している|発表の準備を毎日する|be + 形容詞は状態。about で対象を示す。
02|C|「普段は車で通勤する」と言うなら？||I drive to work.|I'm drive to work.|I am a drive to work.|drive は一般動詞なので be を足さない。
02|L|どんなことが分かる？|She's quiet, but she talks a lot with her close friends.|普段は静かだが親しい友達とはよく話す|今は友達と話せない|静かな友達をたくさん持っている|She's quiet は性質、talks は習慣的行動。
02|P|普段は早起きだが今日は疲れている、と自分の状態と習慣を伝えよう。|I usually get up early, but I'm tired today.|I'm tired today, though I normally wake up early.|状態の be と習慣の一般動詞を自然に区別できたか。
03|M|すでに友人も知っている特定のカフェを指しているのは？||Let's meet at the café we visited yesterday.|Let's find a café.|Let's look for cafés.|the + 説明で双方が特定できる店を示す。a は不特定の一つ。
03|C|助言を一つもらったことを自然に言うなら？||She gave me a piece of advice.|She gave me an advice.|She gave me many advice.|advice は通常不可算名詞。個数を明示すると a piece of advice。
03|L|どの話？|I bought a jacket. The jacket was on sale.|上着を一着買った。その上着はセール品だった|セールの上着を複数買った|すでに持っていた上着を売った|初出は a jacket、同じものを再度指す the jacket。
03|P|昨日初めて入った店で、ある本を見つけた。その本が面白かったと続けて話そう。|I found a book in a shop yesterday. The book was really interesting.|I came across an interesting book at a shop yesterday. I really liked it.|初出と再言及が自然か。it で繰り返しを避けてもよい。
04|M|Who's coming? が聞いているのは？||誰が来るのか|誰の持ち物か|誰と一緒に来るのか|who's は who is の短縮形。whose は「誰の」。
04|C|相手の傘ではなく自分の傘だと伝えるなら？||That's mine, not yours.|That's my, not your.|That's me, not you.|mine/yours は名詞を繰り返さない所有代名詞。
04|L|バッグの持ち主は？|I left my bag at home, so I'm using hers.|話し手は彼女のバッグを使っている|彼女は話し手のバッグを使っている|二人とも自分のバッグを持っている|hers は her bag の代わり。
04|P|友人の充電器と自分の充電器が似ている。取り違えたかもしれないと確認しよう。|Is this yours? I think I took your charger instead of mine.|I might have picked up your charger by mistake. Is this one yours?|mine / yours と your + 名詞を区別する。
05|M|どんな印象？|She spoke clearly.|話し方が明瞭だった|彼女が透明になった|彼女の考えは確実に正しい|clearly は spoke の様子を修飾する。発言の正しさまでは示さない。
05|C|料理がおいしそうに見える、と言うなら？||It looks delicious.|It looks deliciously.|It delicious looks.|look + 形容詞で見た目の印象を表す。
05|L|hardly の意味は？|I hardly slept last night.|昨夜はほとんど眠れなかった|昨夜はぐっすり眠った|昨夜は寝るのが難しいと話した|hardly は「ほとんど〜ない」。hard と意味が異なる。
05|P|新しい店は落ち着いた雰囲気で、店員はとても親切に話してくれたと説明しよう。|The place was calm, and the staff spoke very kindly.|It was a relaxed place, and the staff were really friendly.|状態を表す形容詞と動作の様子を区別する。
06|M|どちらが実際の問い？|Don't you have a ticket?|チケットを持っていないの？|チケットを買ってはいけない|チケットを持っている人を探している|否定疑問は持っていると思っていた／確認したいなど文脈で変わる。
06|C|相手の姉妹が働いているか確認するなら？||Does your sister work?|Is your sister work?|Do your sister works?|三人称単数の疑問は does + 動詞の原形。
06|L|話し手は何を尋ねている？|Are you busy right now, or can we talk?|今忙しいか、それとも話せるか|いつも忙しいか|今は話すなと言っている|Are you busy は状態、can we talk は可能性・都合を確認。
06|P|電話で友人に今忙しいか、少し話せるか聞こう。|Are you busy right now? Can we talk for a minute?|Do you have a minute to talk, or are you busy?|be の疑問と一般動詞の疑問を場面に合わせて使えたか。
07|M|頻度はどれくらい？|I don't usually eat breakfast.|普段は朝食を食べない|朝食は一度も食べない|今日だけ朝食を食べなかった|don't usually は通常はしない、never ほど絶対的ではない。
07|C|「今週だけ電車で通勤している」と伝えるなら？||I'm taking the train to work this week.|I always take the train to work.|I've never taken the train to work.|this week + 進行形で一時的な習慣を表せる。
07|L|普段と今日はどう違う？|I normally walk, but I'm driving today.|普段は徒歩、今日は車|普段も今日も車|今日は徒歩、普段は車|normally は通常、today はこの日の例外。
07|P|普段は夜に練習するが今月は朝に取り組んでいると伝えよう。|I usually practice at night, but I'm practicing in the mornings this month.|I normally practice in the evening. This month I've been doing it in the morning.|普段の習慣と一時的な変更を表せたか。
08|M|どこに待ち合わせる？|I'll be at the entrance, not inside the shop.|入口付近で、店内ではない|店の奥|近くの別の店|at は場所を点として示す。inside は内側。
08|C|日曜の夕方6時に会うと言うなら？||Let's meet at six on Sunday.|Let's meet in six at Sunday.|Let's meet on six in Sunday.|時刻は at、曜日は on。
08|L|どこへ向かう？|The café is across from the station, next to a bakery.|駅の向かい、パン屋の隣|駅の中、パン屋の向かい|駅の隣、パン屋の裏|across from は向かい、next to は隣。
08|P|駅の近くの書店で日曜日の正午に会おうと提案しよう。|Let's meet at the bookstore near the station at noon on Sunday.|How about meeting at the bookstore by the station at noon on Sunday?|場所と曜日・時刻に合う前置詞が使えたか。
09|M|「声が聞こえたが内容には耳を傾けなかった」に近いのは？||I heard them talking, but I wasn't listening.|I listened carefully, but nobody spoke.|I saw them talking, but I couldn't see them.|hear は音が聞こえる、listen は意識して聞く。
09|C|道が分からないので他人に尋ねる、と言うなら？||I'll ask someone for directions.|I'll tell someone for directions.|I'll say someone the directions.|ask for は求める、tell は情報を伝える。
09|L|話し手が忘れたのは？|I forgot to bring my umbrella.|傘を持ってくるのを忘れた|傘を家に置いたことを忘れた|傘を買ったことを忘れた|forget to do はするべき行為を忘れる。
09|P|映画を見るつもりだったが、友達の話を聞くことにしたと話そう。|I was going to watch a movie, but I decided to listen to my friend instead.|I planned to watch a film, but my friend wanted to talk, so I listened.|watch / listen の対象と前置詞が合っているか。
10|M|相手は何を聞いている？|What do you do for a living?|仕事・職業|今この瞬間の動作|住んでいる場所|for a living は生計を立てる仕事。
10|C|初対面で仕事の話から相手の趣味に移るなら？||What do you like doing outside of work?|What are you doing right now at work?|Why don't you work more?|outside of work は仕事以外の時間。趣味を尋ねる。
10|L|話し手は今どこに住んでいる？|I'm originally from Kyoto, but I've been living in Tokyo for a few years.|東京|京都|分からない|originally from は出身、have been living は現在までの居住。
10|P|出身地・今していること・休日の過ごし方を二、三文で紹介し、相手にも質問しよう。|I'm from a small town, and I work in tech. I like hiking on weekends. How about you?|I live near the city and play music in my free time. What do you do on weekends?|自分の情報と追加質問を自然につなげられたか。
11|M|何があった？|I used to live nearby, but I moved last year.|以前は近くに住んでいたが去年引っ越した|去年から近くに住んでいる|今も近くに住んでいて引っ越しを考えている|used to は以前の習慣・状態。moved は過去の出来事。
11|C|昨夜電話に出られなかった理由を言うなら？||Sorry, I was asleep when you called.|Sorry, I'm asleep when you called.|Sorry, I sleep when you call last night.|過去の時点での状態は was asleep。
11|L|レストランで何が起きた？|We got there late, so they couldn't serve us dinner.|到着が遅く夕食を出してもらえなかった|夕食を食べたため到着が遅れた|店が早く食事を出した|got there は到着、couldn't serve us は提供できなかった。
11|P|昨日、電車を逃したので歩いて帰ったことを説明しよう。|I missed my train yesterday, so I walked home.|Yesterday I had to walk home because I missed the train.|過去の出来事と理由が伝わるか。
12|M|looking の意味は？|I'm looking for a new apartment.|新しい部屋を探している途中|新しい部屋をすでに買った|新しい部屋を見ているだけ|look for は探す。進行形は継続中の行動。
12|C|「あなたの言いたいことは分かる」と自然に言うなら？||I understand what you mean.|I'm understanding what you mean.|I understanded what you mean.|understand は通常状態を表すため現在形が自然。
12|L|今、どんな状況？|I'm working from home while my office is being renovated.|オフィスの改装中なので在宅勤務|いつも在宅勤務でオフィスはない|自宅を改装している|while で二つの進行状況をつなぐ。
12|P|今月だけ新しいチームで働いていて、慣れる途中だと話そう。|I'm working with a new team this month, and I'm still getting used to it.|I'm helping another team for a month, so I'm still finding my feet.|一時的な状況とその変化を言えたか。
13|M|どの程度予定が決まっている？|We're meeting at noon tomorrow.|明日正午に会う予定がある|今その場で会うと決めた|明日会えるかまったく分からない|現在進行形で取り決め済みの未来を表せる。
13|C|友人が重そうな荷物を抱えている。今その場で手伝うと申し出るなら？||I'll help you carry that.|I helped you carry that.|I was helping you carry that.|その場の申し出には will が自然。
13|L|話し手はどうする予定？|I'm going to apply next week, but I haven't sent anything yet.|来週応募するつもり、まだ送っていない|応募が完了した|応募する予定はない|going to は意図、haven't ... yet はまだしていない。
13|P|週末は旅行の予約があるが、天気次第で行き先を変える可能性があると話そう。|We've booked a trip this weekend, but we might change where we go if it rains.|We're going away this weekend, but we'll see what the weather's like first.|決まっている予定と未確定の部分が区別できたか。
14|M|何をする必要がない？|You don't have to reply tonight.|今夜返事をする義務はない|今夜返事してはいけない|今夜必ず返事してほしい|don't have to は不要、mustn't は禁止。
14|C|健康のため少し休むよう、命令ではなく提案するなら？||You could take a short break.|You must take a short break right now.|You can't take a short break.|could は一つの選択肢を示せる。
14|L|どういう決まり？|You can bring food, but you mustn't leave any trash behind.|食べ物の持ち込み可、ゴミは残してはいけない|持ち込み禁止、ゴミは残してよい|どちらも自由|can は許可、mustn't は禁止。
14|P|図書館では飲み物を飲めるが、大きな声で話してはいけないと説明しよう。|You can have a drink, but you can't talk loudly.|Drinks are allowed, but you must keep your voice down.|許可・禁止を適切に区別する。
15|M|何を覚えている？|I remember locking the door.|鍵をかけた記憶がある|あとで鍵をかけなければならない|鍵をかけるのを忘れた|remember doing は過去の行為の記憶、remember to do は忘れず実行。
15|C|静かな音楽を聴く方法をお試しとして薦めるなら？||Try listening to some quiet music.|Try to listen to some quiet music, even if you can't hear it.|Stop listening to all music.|try doing は方法を試す。try to do は実行に努める。
15|L|何が起きた？|She stopped talking to answer the phone.|話を中断して電話に出た|電話に出るのをやめた|電話を切ってから話し始めた|stop talking が中断した行為、to answer が目的。
15|P|忘れずメールを送るよう自分に言い聞かせ、その後で送信した記憶について話そう。|I need to remember to send the email. Later: I remember sending it.|I have to remember to email them. Later: I'm pretty sure I sent it.|これからすることと過去の記憶を混同しないか。
16|M|比較の意味は？|It's not nearly as expensive as I expected.|予想よりずっと安い|予想より高い|予想と全く同じ価格|not nearly as ... as は同程度にはほど遠い。
16|C|二つの部屋は広さが同じだが片方は明るい、と言うなら？||They're the same size, but this one's brighter.|This one is bigger than the other, but the same brightness.|They are brighter than the size.|same size と比較級 brighter で別々の尺度を示す。
16|L|何が変わった？|Getting there takes a bit longer, but it's much cheaper now.|少し時間が長くなるがずっと安くなった|早くなったが高くなった|時間も料金も変わらない|a bit longer と much cheaper で程度も説明。
16|P|二つのカフェを、値段だけでなく雰囲気を含めて比べよう。|This café is slightly more expensive, but it's much quieter.|The other place is cheaper, but this one feels more relaxed.|何をどんな尺度で比較しているか明確か。
17|M|意味を区別する。|This place means a lot to me.|この場所に個人的な思い入れがある|この場所が仕事上必須だ|この場所の価格が高い|means a lot to me は個人的な大切さ。目的に必要かどうかとは別。
17|C|練習が演奏の上達に必要だと言いたい。||Practice is important for improving your playing.|Practice means a lot to me.|You are important for me.|for は目的に向かう必要性を自然に表す。to me は個人的な価値、for + 動名詞は目的との関係を表す。
17|L|何について合意した？|I agree with you on the price, but not on the date.|価格には同意するが日程には同意しない|相手のすべての提案に同意する|価格と日程の両方に反対|agree with 人、agree on 事柄。限定された同意を把握する。
17|P|新しい職場で役立つ能力と、自分にとって大切な自由を別々に伝えよう。|Communication is important for my new job, but personal freedom is important to me.|I need good communication skills at work, and I really value my freedom.|目的上の必要性と個人的な価値を混同しないか。
18|M|どの情報を知りたい？|How come you're leaving so early?|早く帰る理由|帰る方法|帰るまでの時間|how come は会話的な「どうして」。疑問文の倒置をしない。
18|C|「どれくらいの頻度でギターを弾く？」と聞くなら？||How often do you play guitar?|How long do you play guitar?|How far do you play guitar?|how often は頻度、how long は時間・期間。
18|L|何を聞いている？|How long have you been working here?|今の職場で働いている期間|今日の勤務時間が何時までか|過去の職場の数|how long + 現在完了進行形で現在までの期間。
18|P|友人が最近始めた習い事について、開始時期と理由を続けて聞こう。|When did you start? What made you want to try it?|How long have you been doing it? What got you into it?|時期・期間・理由のうち、聞きたい情報を明確にしたか。
19|M|何を理由としている？|I didn't go because I was exhausted.|疲れていたので行かなかったという読みが自然|行ったので疲れた|疲れてはいなかった|通常は because 以下が不参加の理由。否定の範囲は口調・文脈で曖昧にもなり得る。
19|C|雨でも予定を続けることを伝えるなら？||We'll go even if it rains.|We'll go because it rains.|We'll go as long as it doesn't rain.|even if は条件に左右されない。
19|L|どういう条件なら行く？|I'll come as long as I can finish work by six.|6時までに仕事を終えられるなら行く|6時過ぎなら必ず行く|仕事が終わらなくても行く|as long as はここでは条件。
19|P|楽しみにしていたが体調が悪かったので予定を延期したと述べよう。|I was looking forward to it, but I wasn't feeling well, so we postponed it.|We put it off because I felt sick, even though I really wanted to go.|理由・逆接・結果を整理できたか。
20|M|相手の意図は？|I'm just looking, thanks.|見て回っているだけ、今は助け不要|探し物を一緒に見つけてほしい|すぐ購入したい|店員への自然な返答で、冷たい拒否とは限らない。
20|C|会計をそれぞれ払いたいと頼むなら？||Could we pay separately?|Could we pay for everything together?|Could you buy our meals?|pay separately は別々に支払う。
20|L|注文は何？|Could I get the soup without cream, if that's possible?|クリームなしのスープ|クリームを追加したスープ|スープとクリームを別々に一つずつ|without cream が希望。if that's possible で可能か配慮。
20|P|欲しい服が少し大きいので、小さいサイズがあるか店員に聞こう。|Do you have this in a smaller size?|This is a bit big on me. Could I try a smaller one?|問題と希望を店員に自然に伝えられたか。
21|M|現在とのつながりは？|I've lost my keys.|鍵がなくなり、今もその影響がある|昨日鍵をなくしたが今は見つかったと断定できる|鍵をなくす予定|現在完了は過去の出来事を今の状況につなげる。
21|C|「昨日の午後にそのメールを送った」と時を指定するなら？||I sent the email yesterday afternoon.|I've sent the email yesterday afternoon.|I send the email yesterday afternoon.|完結した過去時点と一緒なら通常過去形。
21|L|どんな経験がある？|I've been to Italy twice, but I've never been to Rome.|イタリアに二度行ったがローマは未訪問|ローマに二度行った|現在イタリアに滞在している|have been to は訪れた経験。never は未経験。
21|P|数年前にはじめた趣味を今も続けていると、始めた時期も含めて話そう。|I started painting three years ago, and I've been doing it ever since.|I've been painting for about three years.|過去の開始と現在までの継続を区別できたか。
22|M|put off の意味は？|We decided to put the meeting off.|会議を延期することにした|会議を中止することにした|会議を早めることにした|put off は延期。call off は取りやめ。
22|C|相手の意見をじっくり検討してから返答したいなら？||Let me think it over.|Let me get over it.|Let me bring it up.|think over はじっくり検討する、get over は乗り越える、bring up は話題に出す。
22|L|何を依頼された？|Can you pick me up at the station?|駅に迎えに来てほしい|駅まで歩いてほしい|駅で荷物を預けてほしい|pick someone up は車などで迎えに行く意味になる。
22|P|友人との約束を延期したいが、中止にはしたくない。どう伝える？|Can we put it off until next week? I still want to meet.|Could we move it to another day rather than call it off?|延期と取りやめを区別しているか。
23|M|どんな意味？|I got used to the new schedule.|新しい予定に慣れた|新しい予定を手に入れた|新しい予定を以前よく使った|get used to は慣れる変化。
23|C|「少し休憩を取ろう」と自然に提案するなら？||Let's take a short break.|Let's make a short break.|Let's do a short break.|take a break は一般的な組み合わせ。
23|L|話し手の状況は？|I had trouble getting to sleep last night.|昨夜なかなか寝付けなかった|昨夜は寝すぎてしまった|昨夜は眠る時間を決めた|have trouble doing は〜するのに苦労する。get to sleep は寝付く。
23|P|仕事のあと急いで決断せず、時間を取って考えたいと話そう。|I don't want to make a rushed decision. I'll take some time to think.|I need to take my time before I decide.|make a decision / take time など、自然な組み合わせか。
24|M|何を伝えている？|I really appreciate your patience.|相手が辛抱強く待ってくれたことに感謝|相手の患者を評価|相手に焦ってほしい|patience は忍耐、patient は形容詞または患者という名詞。
24|C|「彼女は問題に責任がある」を自然に述べるなら？||She's responsible for the problem.|She's responsibility for the problem.|She's responsibly for the problem.|responsible は形容詞、responsibility は名詞、responsibly は副詞。
24|L|どの話？|The instructions were confusing, so I was confused.|説明が分かりづらく、私は混乱した|私が説明を混乱させた|私は説明に退屈した|confusing は混乱させる側、confused は感じる側。
24|P|刺激的な授業でやる気が出たことを、inspire の仲間の語も意識して説明しよう。|The class was inspiring. I felt inspired to study more.|The teacher really inspired me to keep learning.|原因と感情で品詞や分詞を自然に選べたか。
25|M|相手の発言は同意を意味する？|I see what you mean.|言いたいことは理解したが、同意は未確定|完全に同意した|内容を否定した|理解を示す相づち。賛否を単独で確定できない。
25|C|友人が大変な一日だったと話した。まず共感するなら？||That sounds exhausting.|That proves you're wrong.|You should have planned better.|That sounds... は聞いた印象・共感。すぐに評価や助言を求められているとは限らない。
25|L|相手の言いたいことに対してどう反応した？|That's a fair point. I hadn't thought of that.|指摘の妥当性を認め、新しい視点だと伝えた|結論を全面的に支持した|話題をやめたいと断った|fair point はその指摘を認める。全面的な同意とは限らない。
25|P|友人が「仕事が忙しくて何もできなかった」と話した。共感して追加で一つ質問しよう。|That sounds rough. Have you had any time to rest?|Oh, that must've been tiring. How are you feeling now?|共感の後、相手の話を広げられるか。
26|M|どの程度断っている？|I'd rather stay in tonight.|今夜は家にいたいという希望|今夜外出は禁止されている|今夜絶対外出しないよう相手に命じている|I'd rather は比較した上での好み。口調によって柔らかく断れる。
26|C|忙しい同僚に、今日中に資料を送ってもらえるか確認するなら？||Could you send me the file by the end of today?|You have to send me the file now.|Send the file whenever you feel like it.|Could you... は依頼、期限を明示。丁寧さは関係や口調にもよる。
26|L|依頼の内容は？|Would you mind if we moved our meeting to Friday?|会議を金曜日に変更してよいか|金曜日の会議を中止する|金曜日まで会議について話さない|Would you mind if... は相手に問題ないか尋ねる。
26|P|誘いはうれしいが明日は都合が悪い。翌週を提案しよう。|I'd love to, but tomorrow doesn't work for me. How about next week?|Thanks for asking! I can't make it tomorrow. Are you free next week?|断る理由や代案を必要な範囲で自然に伝えたか。
27|M|口語で wanna と聞こえたとき、通常何の形？||want to|went to|wouldn't|want to が会話で短くつながることがある。発音は話者・速度によって異なる。
27|C|弱形を含む音声を聞き取るとき、役立つ考え方は？||強く聞こえる語と文脈から弱い語も補う|聞こえない音はすべて無視する|一語ずつ必ず辞書通りの音だと仮定する|機能語が弱くなることがあるため、文の骨格と前後の音を手がかりにする。
27|L|音声の意味は？|What have you been up to lately?|最近何をしていた？|今どこに行く？|昨日何時に起きた？|have you been up to は自然な音でつながることがある。最近の近況を聞く。
27|P|音のつながりを意識して「私は明日少し早く出なきゃ」と短く言ってみよう。|I've got to leave a bit early tomorrow.|I have to head out a little early tomorrow.|一語ずつ不自然に切らず意味のまとまりで発話できるか。音の省略を無理に真似しなくてもよい。
28|M|状況を読み取ろう。|I've been meaning to get back into reading.|また読書を始めようと思っていたが実行は未確定|読書を再開して毎日読んでいる|読書を完全にやめると決めた|have been meaning to は以前からの意図。実行を断定しない。
28|C|最近仕事が立て込んでいるが、今週末は休みたいと言うなら？||Things have been hectic at work, so I'm hoping to take it easy this weekend.|I work every weekend because I love being busy.|I used to work, but now I'm on vacation.|have been hectic は最近の忙しさ、hoping to は希望。
28|L|話し手の近況は？|I've taken up pottery lately. I'm still a beginner, though.|最近陶芸を始め、まだ初心者|陶芸を教える仕事に就いた|陶芸をやめた|take up は趣味などを始める、though は対比を足す。
28|P|最近の仕事の変化と新しく始めた趣味を二、三文で共有しよう。|Work has been a bit hectic lately, but I've started swimming again.|I've been busy with a new project, and I recently took up cooking.|過去から現在の状態と活動を区別して、近況を共有できたか。
29|M|相手が何を確認している？|Sorry, when you say it's complicated, do you mean the process or the cost?|複雑という言葉が過程と費用のどちらを指すか|すべてもう一度言ってほしい|費用が高いと断定している|分からない箇所と候補を明確にして聞き返している。
29|C|相手が使った unfamiliar な単語「reluctant」の意味だけ分からない。||Sorry, what do you mean by reluctant?|Sorry, could you speak about everything?|Why did you use such a hard word?|言葉の意味だけを直接、自然に確認する。
29|L|相手は何を確かめたい？|Did you say Thursday or Tuesday?|曜日が木曜か火曜か|会う時刻が何時か|話の全部をもう一度聞きたい|似て聞こえた候補を提示し、不明箇所を限定している。
29|P|相手が「もう少し距離が必要」と言ったが、期間なのか会う頻度なのか分からない。確認しよう。|When you say you need more space, do you mean spending less time together?|Could you tell me what having more space would look like for you?|推測で断定せず、曖昧な部分を具体化できたか。
30|M|何を深掘りしている？|What was it about the city that you liked?|街のどんな点が好きだったのか|街にいつ行ったのか|誰と一緒に行ったのか|What was it about... は具体的な魅力に焦点。
30|C|友人が新しい職場は楽しいと言った。理由を自然に聞くなら？||What do you enjoy most about it?|Why didn't you get a better job?|So you don't like your job?|相手の発言を受け、好きな具体的部分へ質問を広げる。
30|L|何について質問された？|How did you get interested in that in the first place?|そもそもどうやって興味を持ったか|いつ興味を失ったか|どのくらいお金を使ったか|in the first place は最初のきっかけ。
30|P|知人が海外生活は大変だけど楽しいと言った。両面から一つずつ質問を考えよう。|What's been the hardest part? And what do you enjoy the most?|What has surprised you so far? Is there anything you really miss?|相手の話題を受けて具体的に広げられたか。
31|M|感情の理由は？|I'm frustrated that nothing seems to be changing.|状況が改善せずもどかしい|単に退屈している|相手が嫌いだと断定している|frustrated は望む進展が得られないもどかしさ。
31|C|期待していた公演が中止されて残念だ、と言うなら？||I'm disappointed that the show was canceled.|I'm relieved that the show was canceled.|I'm jealous that the show was canceled.|disappointed は期待外れ、relieved は安心、jealous は嫉妬。
31|L|どんな気持ち？|I'm a little uneasy about the decision, but I'm not against it.|決定に少し不安だが反対ではない|決定を強く拒絶している|決定に何の懸念もない|uneasy は落ち着かない気持ち。not against it で立場は別。
31|P|頼み事を断られたこと自体より、説明がなかったことが残念だったと伝えよう。|I was disappointed because I didn't understand why, not because you said no.|It's not that you turned me down. I was upset that I didn't know the reason.|感情とその理由を区別し、相手を決めつけないか。
32|M|話し手の理由は？|I prefer working in small teams because it's easier to share ideas.|意見交換しやすいため少人数のチームを好む|少人数では意見が出ないため嫌い|少人数のチームなら必ず成功する|because は好みの理由。一般的な保証までは述べていない。
32|C|自分の主張を具体例で補足するなら？||For example, I've seen people learn faster when they teach each other.|Everyone knows my opinion is right.|That's just how it is, end of story.|for example で主張の根拠となる経験や事例を示せる。
32|L|話し手の意見は？|I think flexibility matters more than fixed hours, particularly when people have families.|特に家庭がある場合、固定時間より柔軟性が重要だと考える|家庭がある人は固定時間が必要|柔軟性は全く不要|matters more than で価値判断の比較、particularly で条件を限定。
32|P|人と働く上で何を重視するか、理由と具体的な例を添えて述べよう。|I value clear communication because misunderstandings waste time. For example, I like to confirm what we've agreed on.|I think trust matters. If people can rely on each other, it's easier to ask for help.|意見・理由・具体例がつながっているか。
33|M|確実性をどう表している？|It might work, but I wouldn't count on it.|うまくいく可能性はあるが当てにしない方がよい|確実にうまくいく|絶対失敗する|might は可能性、wouldn't count on は期待しすぎないという判断。
33|C|直接的な命令ではなく控えめな提案をするなら？||We could try a different approach.|You must change your approach immediately.|There's no other approach.|could は可能な選択肢の提示になる。
33|L|言い手はどう考える？|I'd probably take the train if I were you.|自分が相手なら電車にすると思う|必ず電車で来ると約束した|今、電車に乗っている|would + if I were you は仮定上の助言、probably は断定を避ける。
33|P|友人の問題に、成功を保証せず一つの方法を提案しよう。|You could talk to them directly. It might help clear things up.|Maybe it would help if you explained what happened.|可能性・提案として述べ、断定や押しつけになっていないか。
34|M|何が現実と違う？|If I'd known about the event, I would've gone.|イベントを知らなかったので行かなかった|知っていたので行った|これから知る予定|過去の反実仮想。実際には知らなかったという含意。
34|C|明日雨が降った場合の現実的な予定を伝えるなら？||If it rains tomorrow, we'll stay home.|If it had rained tomorrow, we would have stayed home.|If it rained yesterday, we'll stay home tomorrow.|現実的な未来条件は if + 現在形、結果に will など。
34|L|どんな仮定？|If I had more time, I'd learn another language.|今より時間があれば別の言語を学びたい|すでに別の言語を学び終えた|時間が増える予定が確定した|過去形 had は現実から距離を置いた仮定。
34|P|以前ある選択肢を知っていれば違う判断をしたかもしれない、と説明しよう。|If I'd known there was another option, I might've chosen it.|I might have made a different decision if I'd known about it.|過去の事実と別の可能性を区別できたか。
35|M|どの人を指している？|The woman who helped me yesterday is my neighbor.|昨日私を助けてくれた女性が隣人|昨日私が助けた女性が隣人|女性は隣人を助けた|who helped me の主語は woman。
35|C|「先週話していた店に行った」と述べるなら？||I went to the shop we talked about last week.|I went to the shop that talked about us last week.|I went to the shop we talked last week.|talk about の about を残す。目的格関係詞は省略可能。
35|L|どの本を勧めている？|This is the book my friend told me about.|友人が話してくれた本|話し手が友人に渡した本|友人が書いたと断定できる本|the book と told me about がつながる。
35|P|友人にもらった、旅に役立った本について説明しよう。|A friend gave me a book that helped me plan my trip.|The book my friend gave me was really useful when I was traveling.|どの本か説明を加え、何が役立ったか分かるか。
36|M|ニュアンスは？|The window was broken when I arrived.|到着時には窓が壊れていた。誰が壊したか不明|話し手が窓を壊した|窓を直したことが確実|受動態・状態の表現は行為者を特定しない。
36|C|「私はそのニュースに驚いた」なら？||I was surprised by the news.|I was surprising by the news.|The news was surprised by me.|surprised は驚いた側、surprising は驚かせる性質。
36|L|何が起きた？|Our flight was delayed because of the weather.|天候で便が遅れた|話し手が便を遅らせた|便が欠航した|was delayed は遅延。欠航は was canceled。
36|P|海外の友人が作った料理について、材料が何か尋ねよう。|What is this made with? It tastes great.|What did you use to make this? It's really good.|何を使ったかを自然に質問できたか。
37|M|結果は？|The news made me feel relieved.|知らせを受けて安心した|知らせを伝えて相手を安心させた|知らせの内容を忘れた|make + 人 + 動詞の原形で感情を生じさせる。
37|C|「音楽を小さくしたままにして」と頼むなら？||Please keep the music quiet.|Please keep the music quietly.|Please make the music to quiet.|keep + 目的語 + 形容詞で状態を維持する。
37|L|誰が何をした？|My friend let me borrow her bike.|友人が自転車を借りることを許してくれた|友人が私の自転車を借りた|友人に自転車を買わせた|let + 人 + 原形 は許可。
37|P|友達の助言で冷静になれて、自分で判断できたと説明しよう。|Your advice helped me stay calm and make my own decision.|What you said made me feel calmer, so I could decide for myself.|人・物が結果や状態に及ぼす影響を表せたか。
38|M|先に起きたのは？|When I got home, everyone had already left.|皆が出た後に私が帰宅した|私が帰宅した後に皆が出た|皆と一緒に帰宅した|had left は過去の帰宅時点より前の行為。
38|C|「会う前に予約を済ませていた」と明確に言うなら？||I'd already made a reservation by the time we met.|I have already made a reservation by the time we met.|I made a reservation after we met.|過去の基準点までに完了したなら過去完了が明確。
38|L|何を見落としていた？|I didn't realize they'd changed the venue until I got there.|到着するまで会場が変わっていたことに気づかなかった|到着後に主催者が会場を変えた|会場が変わったと前もって知っていた|they'd changed は到着より前の変更。
38|P|店についた時には友人が注文を済ませていたことを説明しよう。|By the time I got to the restaurant, my friend had already ordered.|My friend had already ordered when I arrived.|どちらが先か明確か。
39|M|主張と譲歩を理解しよう。|Although it's expensive, I think it's worth trying because it saves time.|高いが時短になるため試す価値がある|高くて時間がかかるので価値がない|値段も時間も気にしていない|although は譲歩、because は判断の理由。
39|C|誘いに参加したいが、8時までに帰る必要がある。結論から述べるなら？||I'd like to join, as long as we can leave by eight.|I'd rather not join, even if we leave by eight.|I'm happy to stay out past eight if we're having fun.|結論 I'd like to join + 条件 as long as...。他は参加への姿勢や条件が異なる。
39|L|話し手の条件は？|I'm happy to help, provided I have enough time to finish my own work first.|自分の仕事を先に終える時間があるなら協力する|どんな状況でも必ず助ける|協力は一切しない|provided は条件を示す。会話でも使うが if / as long as も自然。
39|P|友達との旅行に参加したいが、予算を抑えたい。結論を先に伝えて理由も添えよう。|I'd love to come, but I'd need to keep the cost down because I'm saving up.|I'm interested, as long as we can keep it within my budget. I'm trying to save money right now.|意思・制約・理由が聞き手に伝わる順序か。
40|M|話の順序を読み取ろう。|At first I wasn't sure, but after a few lessons I started to enjoy it.|最初は迷い、数回のレッスン後に楽しくなった|最初から楽しく、途中でやめた|今は習い事を始めるか考えている|at first / after で時間の流れを示す。
40|C|1分で体験を説明する際に、聞き手が追いやすい構成は？||何が起きたか→具体的な出来事→感じたこと|結論なしで関係のない情報を並べる|全ての細部を時間いっぱい話す|短い話でも主題・例・感想があると理解しやすい。
40|L|最終的な感想は？|I almost canceled the hike because of the weather, but it cleared up, and I'm really glad we went.|天気で中止しかけたが回復し、行って良かった|雨のため中止して後悔している|天気が回復せず行かなかった|almost canceled は中止しかけた。glad we went で実際に行ったと分かる。
40|P|最近新しく挑戦したことを、きっかけ・出来事・感想の順に30〜60秒で話そう。|I wanted to try something new, so I took a cooking class. It was harder than I expected, but I really enjoyed it.|A friend invited me to a dance class. I was nervous at first, but I ended up having a great time. I'd like to go again.|順序と感想が伝わるか。回答例より詳しくてもよい。
41|M|相手が重視しているのは何？|I value independence, but that doesn't mean I don't need support.|自立を大切にしつつ支えも必要とする|誰の支えも必要ない|自立することに価値を感じていない|value は重視する。that doesn't mean で過剰な推論を否定。
41|C|正直さを大切にするが、言い方への配慮も必要と考えるなら？||Honesty matters to me, but so does the way we say things.|Honesty means saying everything without caring how it sounds.|Being considerate means never being honest.|二つの価値を対立させず、両方重要だと述べる。
41|L|どんな価値観？|To me, success is less about money and more about having a meaningful life.|成功はお金より意味のある生活に関係する|成功にはお金が一切関係ない|成功は収入のみで決まる|less about A and more about B は重点の比較。A を否定し切るわけではない。
41|P|自分が仕事や友人関係で誠実さを大切にする理由を、具体例を交えて説明しよう。|Honesty matters to me because it helps build trust. If I make a mistake at work, I'd rather admit it than hide it.|I value honesty in friendships. For example, I'd tell a friend if I couldn't keep a promise, rather than make excuses.|価値観の理由と具体例を伝えられたか。
42|M|この発言だけで恋愛関係を断定できる？|I care about you, but I'm not sure what I want from this relationship.|大切に思っているが関係への希望は未確定|交際したいと明言した|相手に関心がないと明言した|care about は関心・大切に思う。but 以下で関係への不確実性を示す。
42|C|「率直に言ってくれたのはありがたい。言い方にも配慮したい」と伝えるなら？||I appreciate your honesty. I just want us to be mindful of how we say things.|Being honest means you don't care about me.|You should never tell me what you think.|honesty への感謝と配慮への希望を別々に表現する。
42|L|関係について何が明示された？|I feel comfortable around you, but it takes time for me to trust someone fully.|一緒にいると心地よいが十分な信頼には時間が必要|すでに完全に信頼している|相手といるのが嫌だ|comfortable と fully trust は異なる。前半だけで結論を出さない。
42|P|親しい人を大切にしているが、いつも一緒にいなくてもよいと思うことを自分の言葉で伝えよう。|You mean a lot to me, but I think we both need time for ourselves.|I care about you, and I also value having our own space.|好意と個人の時間を矛盾させず伝えたか。
43|M|転職を決めたと言っている？|I'm considering a career change, but I'm not committed to it yet.|転職を検討しているが決断していない|転職先が決まった|転職を完全に諦めた|consider は検討、committed は決意や約束が固まっている状態。
43|C|「海外で働く気はあるが、まだ具体的な計画はない」と伝えるなら？||I'm open to working abroad, but I haven't made any concrete plans.|I'm definitely moving abroad next month.|I've ruled out working abroad.|open to は可能性を受け入れる姿勢。具体的な決定とは別。
43|L|どんな将来像？|Eventually I'd like to lead a team, but for now I'm focusing on getting more experience.|いずれチームを率いたいが今は経験を積むことに集中|今すぐ管理職に就くことが決まった|リーダーになる意欲はない|eventually はいずれ、for now は現時点。
43|P|今後の仕事で身につけたい能力と、まだ決めていないことを一つずつ説明しよう。|I'd like to get better at leading projects, but I'm still figuring out which industry I'd like to focus on.|I want to build my technical skills. I'm not sure where I'll be working in a few years.|目標と未確定の点を分けて話せたか。
44|M|値段についてどう評価している？|It's affordable, but I'm not sure it's worth the money.|買える価格ではあるが価値に見合うか疑問|高すぎて買えない|価格に対して価値が高いと確信|affordable は支払える価格、worth the money は価値。
44|C|「この食事は高いが、その価値はある」と伝えるなら？||It's expensive, but it's worth it.|It's overpriced, so it's obviously worth it.|It's cheap, so it must be bad.|expensive は価格の高さ、overpriced は価値に比べ高すぎるという評価。
44|L|どういう状況？|I'm trying to cut back on spending, not because I'm broke, but because I'm saving for a trip.|旅行の貯金のため支出を減らしている。金欠が理由ではない|お金が全くないため旅行を諦めた|旅行に予算を立てていない|cut back on は減らす。broke は口語でお金がない状態。
44|P|旅行にはお金を使いたいが、日々の買い物では予算を守りたいと説明しよう。|I don't mind spending money on travel, but I try to stick to a budget for everyday shopping.|Travel is important to me, so I try to save on things I don't really need.|支出への価値観と予算の方針を区別できたか。
45|M|何を一般化している？|It tends to be more formal here, but it depends on the person.|一般に改まった傾向があるが個人差がある|全員が必ず改まった態度を取る|誰も形式を気にしない|tend to は傾向、depends on で例外を明示。
45|C|自分の文化でよく見る行動を、全員に当てはまると断定せず伝えるなら？||In my experience, people often avoid direct disagreement, though it varies.|Everyone in my country hates disagreement.|Nobody in other countries understands politeness.|個人的経験・傾向・個人差の範囲を示す。
45|L|どんな違いについて話している？|I used to see silence as politeness, but I've learned that some people interpret it as a lack of interest.|沈黙を礼儀と考えていたが、関心がないと受け取る人もいると学んだ|沈黙はどの文化でも失礼だと断定|沈黙は絶対に礼儀正しい|interpret A as B は A を B と解釈。受け止め方の違い。
45|P|敬語や丁寧さが距離感に影響すると思う理由を、個人差も考慮して説明してみよう。|Formal language can feel respectful, but in close relationships it sometimes creates distance. It depends on the person.|To me, casual language often feels closer, although being polite doesn't always mean someone is distant.|文化の傾向と実際の相手の意図を分けられたか。
46|M|立場はどこまで明確？|I share their concern, but I'm not convinced their proposed solution is fair.|懸念は共有するが提案された解決策が公平かは納得していない|その集団の全主張を支持|懸念そのものを否定|share the concern と support the solution は別の立場。
46|C|ある政策に公平性の懸念を持つが、詳細をまだ知らないと言うなら？||I'm concerned it might affect some groups unfairly, but I'd need to see the details.|It's definitely unfair. I don't need any evidence.|I can't discuss fairness at all.|concerned と might で懸念を示し、判断に必要な情報を特定する。
46|L|話し手が区別しているのは？|I support the right to protest, even when I disagree with the message.|抗議する権利を支持するが主張には同意しない場合もある|すべての抗議の主張を支持|すべての抗議の権利に反対|right to protest と message への賛否を区別。
46|P|地域の騒音について、住民の懸念は理解するが全面禁止には賛成しないと伝え、代案を示そう。|I understand why residents are concerned about noise, but I don't think a complete ban is necessary. We could set limits on the hours instead.|I share their concerns about noise, but I'd prefer restrictions on late-night events to banning them altogether.|懸念への理解と解決策への賛否を区別し、代案が伝わるか。
47|M|相手は賛成？|I can see where you're coming from, but I'd like to think about it before I decide.|立場は理解するが判断を保留している|賛成に決めた|絶対に反対している|see where you're coming from は背景を理解する。before I decide で未決定。
47|C|一部分は同意するが、別の点は納得していないと言いたい。||I agree with you on that part, but I'm not sure about the rest.|I disagree with everything you've said.|I agree with every part of your argument.|on that part で同意の範囲を限定。
47|L|何が保留された？|That's reasonable in theory, but I'm not sure it'd work in practice.|理論上は妥当だが実際に機能するか不明|理論も実践も否定|実際に成功したことを保証|in theory と in practice を対比。
47|P|相手が節約のために外食を全部やめると提案した。一部に賛成し別の方法を提案しよう。|I agree we should spend less, but I don't think we need to stop eating out completely. We could go out less often.|I get the idea, but maybe we can set a budget instead of cutting it out altogether.|同意する範囲と代案が明確か。
48|M|どんな誤解を説明した？|I meant it as a joke, but I can see how it came across as rude.|冗談の意図だったが失礼に伝わった可能性を認識|相手が必ず冗談と理解した|故意に失礼な言い方をした|mean it as は意図、come across as は受け取られる印象。
48|C|相手に不快な思いをさせた理由が分かった。意図を伝えつつ謝るなら？||I didn't mean to dismiss your opinion. I'm sorry it came across that way.|You misunderstood me, so it's your fault.|I was joking, so you can't be upset.|意図と影響を分け、相手への責任転嫁を避ける。
48|L|話し手が修正しているのは？|What I meant was that the timing was difficult, not that I didn't want to see you.|問題はタイミングで、会いたくないという意味ではなかった|会うこと自体を拒否|もっと早く会うと約束|not that で意図しなかった解釈を明示。
48|P|相手があなたの質問を反対意見だと受け取った。質問した理由を説明し、誤解を確認しよう。|I wasn't trying to disagree. I asked because I wanted to understand your reasoning.|I think my question came across differently than I intended. I was trying to understand what you meant.|相手の印象と自分の意図を区別できたか。
49|M|話し手が示しているのは？|From their perspective, the change may feel unfair, even if we see it as an improvement.|自分たちは改善と考えても相手には不公平に感じられる可能性|相手が必ず不公平だと断定|自分たちの見方を完全に撤回|from their perspective は視点の切替、may で未確定。
49|C|自分は便利だと思う一方、別の利用者には負担かもしれないと伝えるなら？||It works well for me, but I can see why others might find it difficult.|It works for me, so everyone should accept it.|It's difficult for others, so nobody can benefit.|自分への利点と他者への影響を同時に扱う。
49|L|何を考慮している？|The policy could save money, but we should also consider who might lose access.|費用削減の可能性と利用できなくなる人も考慮したい|費用だけが重要|政策が必ず全員に利益を与える|could と might は可能性、also consider は別の視点を追加。
49|P|在宅勤務のメリットと、職種によって難しい理由を両方考えて話そう。|Remote work can save commuting time, but some jobs require people to be there in person.|It's convenient for some workers, but it may not suit every type of work.|自分と異なる立場の事情を具体的に述べたか。
50|M|相手が明示したことは？|I want something meaningful, but I don't know exactly what that looks like yet.|意味のあるものを求めるが具体像は未確定|何を求めているか完全に決めた|意味のあるものを求めていない|meaningful は価値・意義があること。具体像は yet で未確定。
50|C|相手が「自由が一番大切」と言った。前提を決めつけず掘り下げるなら？||What does freedom mean to you in everyday life?|So you don't care about anyone else's needs?|Does that mean you hate commitment?|抽象語の意味を本人の具体例で確かめる。
50|L|相手が今知りたいのは？|Can you give me an example of what you mean by emotional security?|心の安心感について具体例|安心感の辞書的な和訳だけ|相手の過去の恋愛回数|give an example と what you mean by で具体化。
50|P|友人が「もっと有意義な生活を送りたい」と話した。その人の価値観を知る追加質問を二つ考えよう。|What would a meaningful day look like for you? Is there something you feel is missing right now?|What kinds of things make you feel fulfilled? Has that changed over time?|答えを先回りせず、定義や経験を掘り下げる。
51|M|言い手が要約しているのは？|Basically, the plan works, but we need more time.|計画自体は成り立つが時間が必要|計画は無理なので延期以外の選択肢がない|時間が十分あるので計画通り|basically で要点を取り出し、制約を加えている。
51|C|問題点は費用ではなく日程である。長い説明のあと、一言で要点を伝えるなら？||The main issue is the timing.|The cost is the biggest concern.|Timing is one factor, but I haven't decided what matters most.|main issue で中心的な論点を明示する。他は論点や確信の程度が違う。
51|L|要点は？|Long story short, we missed the train, so we'll be about an hour late.|電車に乗り遅れ、約1時間遅れる|電車を逃したが時間通り着く|電車は中止されると断定|long story short は会話で細部を省いて要点を説明。
51|P|道に迷って遅れたが、15分後には到着できると、待っている相手に短く伝えよう。|Sorry, I got a bit lost. I'll be there in about 15 minutes.|I took a wrong turn, but I should be there in 15 minutes.|相手が必要とする理由と到着見込みを簡潔に示せたか。
52|M|次の言い換えで意味が保たれている？|I'm hesitant to commit. → I'm not ready to make a firm decision.|意思決定するのをためらっているという意味が近い|約束を必ず守るという意味|すでに決断したという意味|hesitant はためらい、commit はここでは決断を固めること。
52|C|「I can't afford it」を、意味を保って簡単な英語にするなら？||I don't have enough money for it.|I don't think it's worth it.|I don't like it.|afford は支払う余裕。worth や好みとは別。
52|L|言い手はどういう意味？|I wouldn't say I dislike it. It's just not my thing.|嫌いとまでは言わないが自分の好みではない|大嫌いで我慢できない|とても好きで熱中している|not my thing は自分の好みに合わないという口語表現。
52|P|I felt overwhelmed. を overwhelmed を使わずに、自分の気持ちとして説明しよう。|I felt like I had too much to deal with all at once.|There was so much going on that I didn't know how to handle it.|難語を避けても元の感情と原因が伝わるか。
53|M|公平性についてどの考えを述べている？|Treating everyone the same doesn't always mean treating everyone fairly.|同じ扱いが常に公平とは限らない|公平にするには必ず全員を同じ扱いにする|公平はまったく重要ではない|same と fairly の違い。状況による判断を示す。
53|C|「信頼」という概念を、具体的な行動で説明するなら？||For me, trust means knowing I can rely on someone when it matters.|Trust is simply trust and nothing more.|Trust means always agreeing with someone.|抽象概念を自分の定義と具体的行動で説明する。
53|L|どのように誠実さを定義している？|Being honest doesn't mean sharing every thought. It means not deliberately misleading people.|全ての思考を共有することではなく、意図的に誤解させないこと|思ったことを何でも言わなければ不誠実|誤解させても問題ない|doesn't mean A / means B は定義と境界を示す。
53|P|「尊重する」と「同意する」は同じではないと、定義と具体例を使って説明しよう。|Respecting someone means taking their views seriously, even if you disagree. For example, you can listen without changing your opinion.|To me, respect is about how we treat people, not whether we share every opinion.|概念の違いを具体的に説明できたか。
54|M|相手の話を変えずに要約したのは？|I like the idea, but the cost worries me, and I need more details before committing.|案は好意的に見ているが費用が心配で決定前に詳細が必要|案を完全に否定し、やめるよう言った|費用も問題なく承認した|好意・懸念・保留をすべて残して要約する。
54|C|相手が「今は忙しいが来週なら会えるかもしれない」と言った。確認するなら？||So you're busy now, and next week might work, right?|So you've promised to meet next week, right?|So you never want to meet, right?|might を保つことで確定していない予定を誤って要約しない。
54|L|正確な要約は？|I don't mind living abroad for a while, but I wouldn't want to move permanently without a good reason.|一時的な海外生活には抵抗がないが、十分な理由なしに永住は望まない|海外移住に全く興味がない|すぐに永住すると決めた|for a while と permanently、条件 without を残す。
54|P|友人が「新しい仕事には興味があるが、給料と働く場所を確認してから決めたい」と言った。相手の意図を一文で確認しよう。|So you're interested in the job, but you want to check the pay and location before deciding, right?|You're open to taking it, but you need more information about the salary and where you'd work.|興味・未決定・確認事項を落とさず要約できたか。
55|M|相手は何をしている？|That's a good question. Let me think for a second.|考える時間を短く確保している|答えないことを決定した|質問を無意味と評価した|会話を止めず考える時間を求める自然な表現。
55|C|予想外の質問に対し、今すぐ断定できないことを伝えつつ話すなら？||I haven't really thought about that, but my first thought is...|I know everything about that and there's no need to think.|Don't ever ask me questions like that.|first thought は暫定的な考え。分からないことを率直に言える。
55|L|どういう返答？|Off the top of my head, I'd say it's about trust, but I might change my mind.|今すぐ思いつく答えは信頼だが考えが変わる可能性|十分調べた末の確定した結論|信頼に興味がない|off the top of my head は即座に思いつく範囲。
55|P|突然「10年後にどんな生活をしたい？」と聞かれた。考える時間を確保し、暫定的な意見を答えよう。|That's a good question. I haven't thought that far ahead, but I'd like to have more time for the things I enjoy.|Let me think. I guess I'd want a balance between work and the people I care about.|考える間を自然に作り、暫定的でも自分の意見を伝えられたか。
56|M|議論への姿勢は？|I disagree with the conclusion, but I think your reasoning is worth considering.|結論には反対だが理由は検討する価値がある|理由も結論も否定|相手に完全に同意|conclusion と reasoning を分けることで対話を続けられる。
56|C|根拠が不明な主張に、相手を攻撃せず質問するなら？||What evidence led you to that conclusion?|How could you be so wrong?|You must be lying.|根拠と論点に焦点を置き、人物を評価しない。
56|L|話し手の条件は？|I'd reconsider my position if there were convincing evidence that it helped the people affected.|影響を受ける人々に役立つという説得力のある証拠があれば再考する|どんな証拠でも意見を変えない|現在の立場をすでに変えた|reconsider は再検討。if で意見を変える条件を示す。
56|P|ある主張に納得できないが、相手の考えをもっと聞いて判断したいと伝えよう。|I'm not convinced yet. Could you explain what makes you think it would work?|I see your point, but I'm not sure about the conclusion. What evidence are you basing it on?|論点への懸念を述べ、対話を続ける質問があるか。
57|M|雨の中で服が濡れた直後に相手が「Well, that's just great」と言った。どこまで推測できる？||皮肉の可能性が高いが口調や文脈で確認が必要|いつでも心から喜んでいる|必ず相手に怒っている|状況との不一致から皮肉を推測できるが、感情の強さや対象までは断定できない。
57|C|友人が「That went over my head」と言った。何を意味する？||内容が難しくて理解できなかった|物が頭の上を物理的に通ったとだけ述べた|相手の発言に賛成した|go over someone's head は理解を超えるという比喩。
57|L|言い手は何を伝えている？|I'm on the fence about moving.|引っ越すかどうか決めかねている|フェンスの上で引っ越しを計画している|引っ越しを決めた|on the fence は判断を決めていないという熟語。
57|P|相手が冗談を言ったようだが意味が分からない。笑ったふりをせず自然に確認しよう。|Wait, I think I missed the joke. What did you mean?|Sorry, that went over my head. Can you explain it?|冗談の意味を本人に聞き、感情を決めつけず会話を続けられたか。
58|M|どの場面に比較的合う？|I would appreciate it if you could clarify the deadline.|業務メールなどで丁寧に期限を確認する|親しい友達に軽く「今何してる？」と聞く|期限を過ぎたことを怒って命令する|丁寧な構文と clarify は業務にも自然。口語で使えないわけではない。
58|C|親しい友人に「明日は難しいけど土曜なら行けるよ」とDMするなら？||Tomorrow's tricky, but Saturday works for me.|Regrettably, I am unavailable tomorrow; however, Saturday is feasible.|I cannot attend any future meetings whatsoever.|tricky / works for me は日常的に自然。第二の文も意味は近いが改まった文体。
58|L|どういう申し出？|I'll get back to you once I've checked the details.|詳細確認後に返事する|詳しい話は聞きたくない|今すぐ確定すると宣言|get back to you は連絡を返す。会話・業務双方で自然。
58|P|返信が遅れたことを謝り、今日中に返事すると、友人のDMと取引先へのメールで言い分けよう。|友人へのDM：Sorry for the late reply! I'll get back to you today.|取引先へのメール：Apologies for the delayed response. I'll follow up by the end of today.|意図を変えず、関係と媒体に合う語調にできたか。
59|M|交渉で何を提案している？|That deadline is tight. Would there be any room to extend it?|期限が厳しいので延長の余地があるか相談|期限を無視することを決めた|絶対に仕事を受けない|room to extend は変更の余地。確定した延長ではない。
59|C|予定が合わなくなった。相手に確認して妥協案を提示するなら？||I can't make six. Would seven work for you instead?|I'm coming at seven whether you like it or not.|Let's forget everything.|制約を伝え、相手の都合を尋ねる。
59|L|何を合意したい？|I can help with the first part, but I'd need someone else to handle the rest.|最初の部分だけ担当可能、残りは別の人が必要|全て引き受ける|どの部分も協力できない|can help with と need someone else で条件と範囲を明確化。
59|P|友人との旅行で希望する予算が違う。自分の上限を伝え、両方が納得できる代案を出そう。|I'd like to keep it within my budget. Could we stay somewhere cheaper and spend more on activities?|That hotel is a bit over my budget. Is there a place in the middle that works for both of us?|希望・制約・代案を示し、相手にも選択の余地があるか。
60|M|何を理解して次に確認すべき？|I'm interested in the idea, but I'm not ready to make that kind of commitment right now.|関心はあるが今は約束を決める段階ではない。何が必要か確認できる|関係や提案を全面的に拒否した|確約したので追加確認は不要|interest と commitment を区別し、right now の範囲も保つ。
60|C|相手の意見に部分的に同意し、詳細が不明なときに自然な返答は？||I agree with the general idea. Could you tell me what you have in mind for the details?|I completely agree, so there's nothing more to discuss.|You're wrong because I don't understand.|部分同意・理解確認・追加質問を一度に行う。
60|L|この相手が希望するのは？|I'd like to keep talking about it, but I need some time to think before we decide what to do next.|話し合いを続けたいが次の行動を決める前に考える時間が必要|話し合いを永久にやめたい|今すぐ行動を決定したい|keep talking と need time の両方を保持して理解する。
60|P|友人に共同プロジェクトを提案された。魅力を認めつつ、自分の懸念を述べ、追加質問と次の行動を提案しよう。|It sounds exciting, but I'm a bit concerned about the time commitment. How much work do you expect each week? Maybe we could start with a small trial.|I like the idea. Before I decide, could we talk about the cost and how we'd share the work? Let's make a rough plan first.|理解・自分の意見・条件・質問・次の提案を組み合わせられたか。
`;
const units = Object.create(null);
for (const row of rows.trim().split('\n')) {
  const [n,kind,...v] = row.split('|');
  const unit='u'+n, id=unit+'-'+kind.toLowerCase();
  const question=kind==='P'
    ? {id,unit,kind,prompt:v[0],models:[v[1].trim(),v[2].trim()],criteria:v[3]}
    : {id,unit,kind,prompt:v[0],stimulus:v[1],options:v.slice(2,5),correct:0,explain:v[5]};
  (units[unit] ||= []).push(question);
}
window.COURSE_EXERCISES={schemaVersion:1,units,forUnit:id=>(units[id]||[]).slice()};
})();
