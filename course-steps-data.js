/* Independent initial step bank: sentence assembly, constrained blank, unseen check.
   A sentence assembly asks for the supplied chunks in the model order, not all possible English. */
(function(){
'use strict';
const raw=`
01|彼女が私を手伝った。|She / helped / me.|The teacher ___ the student.|helped|helping|help|犬が男の子を追いかけた。|The dog chased the boy.|The boy chased the dog.|The dog was chased by the boy.
02|私は今忙しい。|I'm / busy / right now.|He ___ in a café.|works|is work|working|今日は疲れているが働いている。|I'm tired, but I'm working today.|I tired, but I work today.|I'm work today because tired.
03|私はバナナを二本買った。|I / bought / two bananas.|I saw a cat. ___ cat was black.|The|A|An|まだ特定していない店を探す。|Let's find a shop.|Let's find the shop we visited.|Let's find shops we booked.
04|この鍵は彼のものだ。|These keys / are / his.|That is ___ coat.|her|hers|she|自分のノートを指して「私のだ」。|It's mine.|It's my.|It's me.
05|彼女は静かに話した。|She / spoke / quietly.|The music sounds ___.|beautiful|beautifully|beauty|彼は慎重な運転者だ。|He's a careful driver.|He drives careful.|He's carefully driver.
06|あなたはその映画が好き？|Do / you / like / that movie?|___ she at home?|Is|Does|Do|友達が車を持っているか尋ねる。|Do you have a car?|Are you have a car?|Have you a car yesterday?
07|普段は夜に読書する。|I / usually / read / at night.|She ___ walks to school.|often|is often|often is|普段はバスだが今日は歩いている。|I usually take the bus, but I'm walking today.|I am always walking today.|I walked every day tomorrow.
08|木曜の7時に会おう。|Let's meet / at seven / on Thursday.|We arrived ___ the airport.|at|on|into|旅行の出発日を月曜日だと伝える。|We leave on Monday.|We leave at Monday.|We leave in Monday.
09|何か音が聞こえた。|I / heard / a sound.|Please listen ___ the instructions.|to|at|with|音声が聞こえるか確認する。|Can you hear me?|Can you listen me?|Can you look at me?
10|銀行で働いています。|I / work / at a bank.|I'm interested ___ art.|in|at|on|初対面の人に余暇の過ごし方を尋ねる。|What do you do in your free time?|What are you doing at work right now?|What did you do yesterday?
11|昨夜映画を見た。|I / watched / a movie / last night.|We ___ home early yesterday.|went|go|have go|昨日スマホを忘れたことを伝える。|I forgot my phone yesterday.|I forget my phone yesterday.|I'm forgetting my phone yesterday.
12|今は友人を待っている。|I'm / waiting for / a friend.|I'm ___ with my cousin this week.|staying|stay|stayed|今この瞬間、料理をしていることを伝える。|I'm cooking dinner right now.|I cook dinner every day.|I cooked dinner last week.
13|あとで手伝うよ。|I'll / help you / later.|Look at those clouds. It's going ___ rain.|to|for|at|突然の依頼を受け、今その場で手伝うと決めた。|Sure, I'll help.|I helped yesterday.|I was going to help last year.
14|ここで泳いではいけない。|You / can't / swim here.|You have ___ show your ticket.|to|for|at|明日は休んでもよいと言われた。|You can take tomorrow off.|You have to work tomorrow.|You must take tomorrow off.
15|ギターを弾くのが好きだ。|I / enjoy / playing / guitar.|I decided ___ early.|to leave|leaving|leave|忘れずに鍵をかけるよう頼む。|Remember to lock the door.|Remember locking the door.|Stop locking the door.
16|こちらの方がずっと安い。|This one / is / much cheaper.|It's not as large ___ yours.|as|than|to|AはBほど遠くない。|A isn't as far as B.|A is farther than B.|A is just as far as B.
17|この仕事には忍耐が必要だ。|Patience / is important / for this job.|This photo is important ___ me personally.|to|at|on|祖父の手紙に思い入れがある。|My grandfather's letters mean a lot to me.|My grandfather's letters are required for my job.|My grandfather's letters are expensive.
18|なぜ早く帰ったの？|Why / did you / leave early?|___ did you put the keys?|Where|Who|When|会議がどれくらい続くか聞く。|How long will the meeting last?|How often do you meet?|How far is the meeting room?
19|疲れていたので休んだ。|I / rested / because / I was tired.|It was cold, ___ we went inside.|so|because|although|雪でも出かけたことを伝える。|Although it was snowing, we went out.|We went out because it stopped snowing.|It snowed, so we stayed home.
20|水をもう一杯お願いします。|Could I / have / another glass of water?|I'd like ___ pay by card.|to|for|at|試着したいと店員に言う。|Could I try this on?|Could I take this back yesterday?|Could I turn this off?
21|財布をなくした。|I've / lost / my wallet.|She's lived here ___ 2020.|since|for|during|今も継続している勤務期間を伝える。|I've worked here for five years.|I worked here for five years and left.|I'll work here in five years.
22|その件を調べてみる。|I'll / look into / it.|We ran ___ of milk.|out|off|up|予定を延期したい。|Can we put it off until next week?|Can we pick it up next week?|Can we turn it down forever?
23|会議の準備をしよう。|Let's / get / ready / for the meeting.|Can you ___ me a favor?|do|make|take|ミスをしたことを認める。|I made a mistake.|I took a mistake.|I had a mistake made by you.
24|その提案は役に立った。|That suggestion / was / helpful.|We need to make a ___.|decision|decide|decisive|彼女が自信を持って話した。|She spoke confidently.|She spoke confidence.|She was spoke confident.
25|それは大変だったね。|That / sounds / tough.|I see what you ___.|mean|means|meaning|友人の経験を認めるが賛否はまだ示さない。|I can see why you felt that way.|You're absolutely right about everything.|You're wrong to feel that way.
26|少し手伝ってくれる？|Could you / give me / a hand?|Would you mind ___ the window?|opening|open|to open|誘いは断るが別の日を提案する。|I can't make it tonight. How about Sunday?|I don't want to see you again.|Sure, I'm definitely free tonight.
27|ちょっと見せてくれる？|Could you / show me / for a second?|I'd like a cup ___ tea.|of|at|on|自然な会話で of が弱く発音されやすい例は？|a cup of coffee|a strong emphasis on OF|a pause after every word
28|最近写真に夢中だ。|I've been / getting into / photography.|What have you been ___ lately?|up to|down to|away with|最近の変化を聞く。|How have things been going lately?|Where were you born?|What's the exact date today?
29|最後の部分を説明してくれる？|Could you / explain / the last part?|What do you mean ___ that?|by|at|for|「時間が必要」の意味が不明。|Do you mean you need a few more days?|So you've decided to cancel.|I know exactly what you mean.
30|それについてもっと聞かせて。|Tell me / a bit more / about that.|What made you ___ that decision?|make|made|making|相手が仕事を辞めると言ったので理由を聞きたい。|What led you to that decision?|What's your favorite color?|You shouldn't do that.
31|少しがっかりしている。|I'm / a little / disappointed.|I felt ___ when I heard the good news.|relieved|relief|relieving me|怒りよりも期待外れを表したい。|I'm disappointed that it didn't work out.|I'm absolutely furious with you.|I'm thrilled it failed.
32|私には時間が一番重要だ。|For me, / time / matters most.|One reason is ___ it's more flexible.|that|what|which|意見に一つの根拠を付ける。|I prefer walking because it helps me relax.|Walking. Anyway, next topic.|Everyone must agree with me.
33|少し遅れるかもしれない。|I / might / be a little late.|If possible, I'd ___ to join.|like|likes|liking|参加できるかまだ分からない。|I might be able to come.|I'll definitely be there.|I can't come under any circumstances.
34|時間があれば習うのに。|If I had time, / I'd / take lessons.|If I ___ you, I'd wait.|were|am|will be|過去にもっと早く出ていれば、と後悔する。|If I'd left earlier, I wouldn't have missed it.|If I leave now, I'll catch it.|I left earlier and caught it.
35|昨日会った人だ。|That's / the person / I met yesterday.|The book ___ you lent me was great.|that|who|where|近くにある店を説明する。|There's a shop that sells local cheese.|There's a shop who sell local cheese.|There's a shop what is selling local cheese.
36|昨日その橋は閉鎖された。|The bridge / was closed / yesterday.|The window was ___ by the wind.|broken|broke|breaking|誰が書いたかより報告書の完成を強調。|The report has been completed.|The report has completed the writer.|The report completed itself yesterday.
37|その知らせに安心した。|The news / made / me / feel better.|I found the explanation ___.|helpful|helpfully|help|窓を開けっぱなしにした。|I left the window open.|I left the window opened me.|I made the window opening.
38|到着する前に終わっていた。|It / had ended / before we arrived.|She had already ___ when I called.|left|leave|leaving|店に着く前に予約がキャンセルされていた。|The booking had been canceled before I arrived.|The booking will be canceled after I arrive.|I canceled after arriving.
39|賛成だが条件がある。|I'm in favor, / as long as / we stay within budget.|I'm willing to help ___ we share the work.|if|so|despite|結論と理由を簡潔に伝えて断る。|I can't come because I have an appointment.|I have a reason, and things happen, maybe.|I can come, so I won't.
40|最初は不安だったが楽しめた。|At first I was nervous, / but / I ended up enjoying it.|What surprised me ___ the friendly staff.|was|were|be|旅行の感想を出来事からつなげる。|We got lost, but we discovered a lovely park.|A park. Lost. Trip.|Every trip is perfect.
41|私にとって信頼が大切だ。|Trust / is something / I really value.|I care ___ how my choices affect others.|about|at|to|価値観は共有したいが全ての意見一致は不要。|Shared values matter to me, but we don't have to agree on everything.|You must agree with every opinion I have.|Our values don't matter at all.
42|気持ちを整理する時間が必要だ。|I need / some time / to sort out my feelings.|I don't want to rush ___ a decision.|into|at|on|親しさはあるが恋愛感情はまだ不明。|I enjoy being around you, but I'm not sure how I feel romantically.|I'm certain we're in love.|I can't stand spending time with you.
43|新しい仕事を探すことを検討中だ。|I'm thinking about / looking for / a new job.|I'm hoping ___ take on more responsibility.|to|for|at|興味はあるが転職は決めていない。|I'm considering a change, but I haven't decided yet.|I've already accepted another job.|I'm never changing jobs.
44|今は支出を抑えたい。|I'm trying / to cut back / on spending.|That's a bit ___ my budget.|over|underneath of|above of|値段より費用に見合う価値を判断したい。|I want to know if it's worth the money.|I always buy the most expensive one.|The price alone tells me everything.
45|その習慣は地域によって異なる。|That custom / varies / from region to region.|It's common in some places, but not ___.|everywhere|everyone|everything|文化の一般論を個人に当てはめない。|It's common there, but individuals may see it differently.|Everyone from there thinks the same way.|Culture never affects behavior.
46|誰もが公平に扱われるべきだ。|Everyone / deserves / to be treated fairly.|I support measures that ___ people's rights.|protect|protects|protecting|対策の目的は支持するが人権侵害には反対。|I support the aim, but not measures that violate people's rights.|Any method is fine if the goal is good.|I oppose the aim and every solution.
47|一部は同意するが全部ではない。|I agree / with part of it, / but not all of it.|I'll reserve judgment ___ I know more.|until|because of|during|今は判断材料が足りない。|I don't know enough to take a position yet.|I agree with everything.|I reject it completely.
48|そんなつもりではなかった。|That's / not what / I meant.|I didn't mean ___ upset you.|to|for|at|誤解が起きた際に意図を説明する。|I meant it as a suggestion, not a criticism.|You're too sensitive to understand.|It doesn't matter what I meant.
49|別の見方もある。|There's / another way / to look at it.|From their point of ___, it makes sense.|view|look|vision of|両方の立場を認めるが判断は保留。|I can see both sides, but I'm still undecided.|Both sides must be wrong.|I agree with one side completely.
50|その考えに至った理由を聞きたい。|I'd like to understand / what led you / to that view.|What matters most ___ you in that situation?|to|at|on|相手の大切にすることを深掘りする。|Why is that particularly important to you?|Let's not talk about your reasons.|You should adopt my priorities.
51|要点は時間が足りないことだ。|The main point / is that / we need more time.|To put it simply, we're ___ of time.|short|small|few|細部より最優先の論点を述べる。|The key issue is whether we can finish on time.|Let me list every detail before the issue.|All issues are equally important.
52|別の言い方をすると費用が高すぎる。|In other words, / it / costs too much.|By flexible, I mean it can be ___.|changed|changing it|change|「reluctant」を簡単に説明する。|Not really willing to do something.|Very eager to do something.|Absolutely unable to do anything.
53|公平さは必ずしも平等と同じではない。|Fairness / isn't necessarily / the same as equality.|It depends ___ how we define success.|on|at|by of|同じ数量と公平な配分を区別する。|Equal amounts may not always be fair.|Equal always means fair in every sense.|Fairness only means identical amounts.
54|彼は可能性があると言っただけだ。|He only said / that / it was possible.|She hasn't made a final decision ___.|yet|already|ever since|確約ではなく条件付き提案を要約。|They might agree if the costs are lower.|They have agreed regardless of cost.|They rejected every option.
55|ちょっと考えさせて。|Let me / think about that / for a second.|That's an interesting question. I'd probably ___ yes.|say|said|saying|急な質問に少し考えてから答えたい。|Let me think for a moment.|I refuse to answer anything.|I've already made a final decision.
56|その根拠をもう少し知りたい。|I'd like to know / more about / the evidence.|That claim doesn't necessarily ___ the facts.|reflect|reflects|reflecting|主張の一般化に疑問を示す。|Does that apply in every situation, though?|You're ignorant.|That must be true for everyone.
57|字面通りとは限らない。|It / might not / be meant literally.|I think they were ___ around.|joking|joke|joked|友人が雨で濡れた直後に「Lovely weather.」と言う。最も文脈に合う解釈は？|皮肉の可能性が高いが口調も考える。|必ず天気を褒めている。|必ず自分を嫌っている。
58|確認したら明日連絡するね。|I'll check it / and / let you know tomorrow.|Please ___ me know if you have questions.|let|make|have|友人のDMで「すぐ確認する」と自然に言う。|I'll check now!|I shall undertake an immediate investigation.|An official investigation is hereby mandated.
59|代わりに来週はどう？|Would / next week / work instead?|Could we find a solution that works ___ both of us?|for|at|on|予算上限を超える案に代案を出す。|That's over my budget. Could we try a cheaper option?|I'll pay anything, even if I can't afford it.|Your idea is ridiculous.
60|意図は理解したが検討したい。|I see your point, / but / I'd like to think it over.|Before committing, I'd like to know ___ about the costs.|more|most of|many|共同企画に関心はあるが条件を確認したい。|I'm interested. Could we discuss the details before I commit?|I'm fully committed already.|I have no interest in discussing it.
`;
const bank={};
for(const line of raw.trim().split('\n')){
 const [n,bPrompt,chunks,blank,correct,d1,d2,tPrompt,tCorrect,t1,t2]=line.split('|'),u='u'+n;
 bank[u]=[
  {id:u+'-build',kind:'B',prompt:bPrompt,chunks:chunks.split(' / '),explain:'意味と語のまとまりを確認し、指定された語句で英文を組み立てます。'},
  {id:u+'-fill',kind:'F',prompt:'空欄に入る表現を選ぼう。',stimulus:blank,options:[correct,d1,d2],correct:0,explain:'完成文：'+blank.replace('___',correct)},
  {id:u+'-test',kind:'T',prompt:tPrompt,options:[tCorrect,t1,t2],correct:0,explain:'この場面に合う表現：'+tCorrect}
 ];
}
// A second independent check: audio comprehension without a visible transcript.
const audio=`
01|The boy called his sister.|男の子が姉妹に電話した|姉妹が男の子に電話した|男の子が母に電話した
02|I'm cold, but I like winter.|寒いが冬は好き|冬が嫌いで暑い|冬の間働いていない
03|I bought an apple and some grapes.|リンゴ一個とブドウをいくつか買った|リンゴとブドウを一個ずつ買った|リンゴだけ買った
04|Is this pen yours or mine?|このペンはあなたのか私のか|このペンは彼女のか|このペンは新品か
05|He explained it patiently.|彼が辛抱強く説明した|彼が説明を急いだ|忍耐について説明した
06|Does your brother live nearby?|兄弟が近所に住むか質問|兄弟が近所に住むと断定|兄弟が近所にいると否定
07|We rarely eat out during the week.|平日はめったに外食しない|平日はいつも外食する|週末は必ず外食する
08|I'll see you at the entrance at half past two.|2時半に入口で会う|2時に出口で会う|3時半に店内で会う
09|I looked for my wallet, but I couldn't find it.|財布を探したが見つからなかった|財布を見つけて探し始めた|財布を見なかっただけ
10|I grew up near the coast, but I live in the city now.|海沿いで育ち今は都市に住む|都市で育ち今は海沿い|ずっと海沿いに住む
11|We stayed at a hotel last Friday.|先週金曜ホテルに泊まった|今週金曜泊まる予定|毎週金曜泊まる
12|She's working from home this month.|今月は自宅勤務している|先月だけ自宅勤務した|自宅を建てている
13|We've booked the tickets. We're flying on Tuesday.|予約済みで火曜に飛行機に乗る予定|火曜に予約を始める|火曜は飛行機に乗らない
14|You don't have to bring anything.|何も持っていく必要はない|何も持っていってはいけない|必ず何か持っていく
15|I forgot to send the message.|メッセージを送るのを忘れた|送った記憶を忘れた|送るのをやめると決めた
16|It's slightly more expensive, but it's closer.|少し高いが近い|少し安いが遠い|価格と距離が同じ
17|Having a quiet space is important to her.|静かな空間が彼女には大切|静かな空間を彼女のために建設する|彼女の仕事には静けさが絶対必要と断定
18|How often do you visit your family?|家族を訪ねる頻度を聞く|家族までの距離を聞く|家族の人数を聞く
19|I took an umbrella in case it rained.|雨に備えて傘を持った|雨がすでにやんだから傘を捨てた|雨を降らせるため傘を持った
20|Could we have the bill, please?|会計をお願いしている|注文を取り消している|席を予約している
21|I've been here since Monday.|月曜からずっとここにいる|月曜だけここにいた|来週月曜にここへ来る
22|I finally figured out how it works.|仕組みがようやく分かった|仕組みを壊した|仕組みを諦めた
23|Let's take a break before we make a decision.|決める前に休憩しよう|休憩せず今決めよう|既に決めたから休もう
24|Her response was thoughtful.|彼女の返答はよく考えられていた|彼女は何も考えなかった|彼女の考えは必ず正しい
25|That must have been frustrating.|それはもどかしかっただろうと共感|相手を責めている|出来事を喜んでいる
26|I'd love to, but I've already got plans.|行きたいが既に予定がある|行くと確約した|誘いに興味がないと断定
27|What are you up to this evening?|今晩何をしているか尋ねる|昨日何をしたか尋ねる|今晩どこから帰るか尋ねる
28|I've been pretty busy with work recently.|最近仕事でかなり忙しい|これから仕事を始める|以前だけ忙しかった
29|Could you give me an example of what you mean?|意図を具体例で説明してほしい|相手の意見を否定した|話題を変えてほしい
30|What originally inspired you to start painting?|絵を描き始めたきっかけを尋ねる|絵をやめた理由を尋ねる|絵の値段を尋ねる
31|I'm relieved we sorted it out.|解決してほっとしている|解決して腹を立てている|まだ解決していない
32|I'd rather stay here because it's quieter.|静かなのでここにいたい|騒がしい場所へ移りたい|どこでも同じだと思う
33|She could be running late.|彼女は遅れているかもしれない|彼女は必ず遅れる|彼女は既に到着した
34|If we had more space, we could invite everyone.|もっと場所があれば全員を招けるのに|既に全員招いた|場所があっても誰も招かない
35|That's the café where we first met.|初めて会ったカフェだ|初めて行ったことのないカフェだ|これから会う予定のカフェだ
36|The event was postponed because of the weather.|天候のためイベントは延期された|天候がよく開催が早まった|主催者が天候を延期した
37|I found the instructions confusing.|説明が分かりにくいと感じた|説明を見つけられなかった|自分が説明を混乱させた
38|By the time I got there, everyone had eaten.|着いた時点で皆食べ終えていた|着いてから皆が食べ始めた|皆はまだ食べていなかった
39|I'm happy to help, provided we finish by five.|5時までに終わる条件で協力する|5時以降でも無条件で協力する|協力する気はない
40|It wasn't what I expected, but I'm glad I tried it.|期待とは違ったが挑戦してよかった|期待通りで絶対後悔している|挑戦しなかった
41|I value independence, but that doesn't mean I never need help.|自立を大切にするが助けが不要とは言わない|助けは絶対に必要ない|自立には価値がない
42|I feel close to you, but I'm not ready to define our relationship.|親しさはあるが関係を定義する準備はまだない|交際を正式に決めた|親しさを感じない
43|I'd like a role that gives me room to grow.|成長の余地がある役割がほしい|同じ役割から変化したくない|広い部屋だけがほしい
44|I don't mind paying more if the quality is better.|質が良ければ高く払ってもよい|値段が上がれば必ず拒否する|品質に関係なく高額を払う
45|It's considered polite in some cultures, but not all.|一部の文化で礼儀正しいとされる|すべての文化で共通の礼儀|どの文化でも失礼
46|I share the concern, but I question whether that policy would help.|懸念は共有するが政策の有効性に疑問|政策も含め全面賛成|懸念自体を否定
47|I can see the logic, but I'm not convinced.|論理は分かるが納得はしていない|全面的に納得した|論理が一切理解できない
48|I was trying to be helpful, not to tell you what to do.|助ける意図で指図したかったわけではない|命令する意図だった|助ける気はなかった
49|That makes sense from your perspective, but others may see it differently.|相手の視点では納得できるが別の見方もある|誰もが同じ見方だ|相手の視点は完全に無意味
50|What worries me is not the change itself, but how it might affect others.|変化そのものより他者への影響が心配|変化なら何でも反対|他者への影響は気にしない
51|In short, we need more information before we decide.|決める前に追加情報が必要という要約|情報なしで決める|既に決めた
52|By affordable, I mean it won't cost more than we can comfortably pay.|無理なく払える範囲という意味|必ず無料という意味|高額なほどよいという意味
53|Being consistent doesn't mean treating every situation identically.|一貫性は全状況を同じに扱うこととは限らない|必ず全状況を同じに扱うべき|一貫性は不要
54|They said it was unlikely, not impossible.|可能性は低いが不可能ではない|絶対不可能|可能性が高い
55|Off the top of my head, I'd say it's worth a try.|とっさの意見では試す価値がある|十分調査した結論だ|絶対に試すべきでない
56|The study suggests a link, but it doesn't establish cause and effect.|関連は示唆するが因果を確立しない|因果を証明した|関連すら一切ない
57|Well, that went better than expected. I was worried for nothing.|思ったよりうまくいき心配不要だった|予想より悪かった|まだ結果が分からない
58|I'll run it by my manager and get back to you.|上司に相談して返事する|既に上司が承認した|返事はしないと宣言
59|I can agree to that if we review the arrangement next month.|来月見直す条件なら同意できる|条件なしで永久に同意|すべての条件を拒否
60|I'd be open to trying it on a small scale before making a bigger commitment.|大きな約束の前に小規模で試すことに前向き|今すぐ全面的に確約|試すことも拒否
`;
for(const line of audio.trim().split('\n')){
 const [n,stimulus,a,b,c]=line.split('|'),u='u'+n;
 bank[u].push({id:u+'-test-audio',kind:'L',prompt:'音声だけで話し手の意味を確認しよう。',stimulus,options:[a,b,c],correct:0,explain:'音声の意味：'+a});
}
const focus=`
01|主語＝動作する人・物|動詞＝行動・状態|目的語＝動作の対象
02|be＝状態・存在|work＝働く|be + 形容詞／一般動詞
03|a / an＝初出の一つ|the＝特定できる対象|複数形＝複数の数えられる物
04|my / your＝名詞の前の所有格|mine / yours＝所有代名詞|me / him＝目的語
05|careful＝慎重な|carefully＝慎重に|形容詞は名詞・状態、副詞は動作などを修飾
06|Are you...?＝状態を確認|Do you...?＝習慣や行動を確認|not / don't＝否定
07|usually＝普段は|rarely＝めったに〜ない|現在形＝習慣、進行形＝進行中
08|at＝地点・時刻|in＝内部・期間|on＝曜日・日付・接触面
09|hear＝聞こえる|listen to＝聞く|look for＝探す
10|work in＝業界・分野|be into＝夢中である|in my free time＝余暇に
11|過去形＝過去の出来事|was / were＝過去の状態|yesterday / last night＝過去時点
12|be + -ing＝進行中・一時的|stay＝滞在する|currently＝現在
13|will＝判断・約束・予測|be going to＝意図・見通し|plan to＝予定する
14|can＝能力・許可|have to＝必要性|mustn't＝禁止
15|to + 動詞原形＝目的・意図など|動名詞 -ing＝行為など|stop / remember は後続形式で意味が変わる
16|than＝比較対象|as ... as＝同程度|much / slightly＝比較の程度
17|important to＝価値・大切さ|important for＝目的・利益への必要性|mean a lot to＝思い入れ・大切さ
18|what＝内容・物事|where＝場所|how long / how often＝期間・頻度
19|because＝理由|so＝結果|although＝譲歩
20|I'd like＝希望を伝える|Could I...?＝許可・依頼|try on＝試着する
21|have + 過去分詞＝経験・結果・継続|since＝起点|for＝期間
22|put off＝延期する|look into＝調べる|figure out＝理解・解決する
23|get ready＝準備する|make a decision＝決める|take a break＝休憩する
24|decide＝決める（動詞）|decision＝決定（名詞）|decisive＝決定的・決断力のある
25|I see＝なるほど|That sounds...＝それは〜そう|I get what you mean＝言いたいことが分かる
26|Could you...?＝依頼|Would you mind...?＝依頼・確認|I can't make it＝都合がつかない
27|弱形＝強調しない機能語の短い発音|連結＝隣り合う音がつながる現象|脱落＝音が聞こえにくくなる場合
28|lately / recently＝最近|get into＝興味を持ち始める|be up to＝何をしているか
29|mean by＝〜で何を意味する|clarify＝明確にする|Do you mean...?＝理解確認
30|What led you to...?＝きっかけ・経緯|How come...?＝理由（口語）|in the first place＝そもそも
31|disappointed＝がっかりした|uneasy＝落ち着かない・不安|relieved＝ほっとした
32|I think＝意見|because＝理由|for example＝具体例
33|would＝仮定・丁寧さなど|could＝可能性・過去の能力など|might＝不確かな可能性
34|If + 過去形＝現在の仮定|would + 原形＝仮定の結果|If + had + 過去分詞＝過去の仮定
35|who＝人（関係詞）|that / which＝物などを説明|where＝場所の説明
36|be + 過去分詞＝受動態|written / broken＝過去分詞|being + 過去分詞＝進行中の受動
37|make + 人 + 原形＝人に〜させる|find + 物 + 形容詞＝〜と感じる|leave + 物 + 形容詞＝状態を保つ
38|had + 過去分詞＝過去の基準時より前|by the time＝〜するまでに|already＝すでに
39|as long as＝〜という条件なら|provided＝〜を条件として|but＝対比・制約
40|at first＝最初は|end up -ing＝結局〜する|what surprised me was...＝驚いた点は〜
41|value＝大切にする|trust＝信頼|responsibility＝責任
42|comfortable＝安心できる|commitment＝約束・関与|sort out＝整理・解決する
43|consider＝検討する|look for＝探す|room to grow＝成長の余地
44|budget＝予算|afford＝支払う余裕がある|worth＝価値がある
45|custom＝慣習|tend to＝〜しがち|vary＝異なる
46|rights＝権利|policy＝政策|fair treatment＝公正な扱い
47|partly＝部分的に|convinced＝納得した|reserve judgment＝判断を保留する
48|intend＝意図する|misunderstand＝誤解する|clarify＝明確にする
49|perspective＝視点|point of view＝立場・見方|consider＝考慮する
50|what matters＝大切なこと|what worries me＝心配なこと|what led you to＝〜に至った理由
51|key issue＝主な論点|in short＝要するに|to put it simply＝簡単に言うと
52|in other words＝言い換えると|by X, I mean...＝Xで言いたいのは〜|reluctant＝気が進まない
53|fair＝公平な・公正な|equal＝等しい|consistent＝一貫した
54|possible＝あり得る|likely＝見込みが高い|conditional＝条件付きの
55|Let me think＝少し考えさせて|off the top of my head＝とっさに思うには|probably＝おそらく
56|claim＝主張|evidence＝根拠・証拠|cause and effect＝因果関係
57|literally＝文字通りに|sarcasm＝皮肉|on the fence＝判断がつかない
58|check＝確認（会話）|review＝見直し・確認（会話・業務）|investigate＝詳しく調査する
59|work for＝都合に合う|instead＝代わりに|compromise＝折り合い・妥協
60|see your point＝言いたいことは分かる|think it over＝よく考える|commit＝約束・関与を決める
`;
const terms={};for(const line of focus.trim().split('\n')){const [n,...v]=line.split('|');terms['u'+n]=v;}
window.COURSE_STEP_BANK={forUnit:id=>(bank[id]||[]).slice(),focus:id=>(terms[id]||[]).slice()};
})();
