/* Additional contextual practice: grammatically possible expressions with differing meaning/register. */
(function(){
'use strict';
const rows=`
01|友達が私に夕食を作ってくれた。誰が作ったかを正確に伝える。|My friend made me dinner.|I made my friend dinner.|My friend and I made dinner.|語順が変わると作った人・受け手が変わる。最後は一緒に作ったという意味。
02|「仕事中だが、体調はよい」と今の状態を伝える。|I'm working, but I feel fine.|I work, but I'm fine.|I'm fine with working.|1は今の行動と体調。2は習慣、3は働くことに抵抗がない。
03|友達と昨日話した映画館を指す。|Let's go to the cinema we talked about.|Let's go to a cinema.|Let's go to some cinemas.|the と説明で対象を共有。a は不特定の一つ。
04|友人のペンではなく自分のペンだと伝える。|That's mine, not yours.|That's me, not you.|That's yours, not mine.|mine/yours は所有物を表す。me/you は人物自体。
05|彼の発言は明確で、冷たかったとは言っていない。|He explained it clearly.|He explained it coldly.|He explained it briefly.|clearly は明確に、coldly は冷たい態度、briefly は簡潔に。
06|友人が今夜来られるか、都合を尋ねたい。|Are you free tonight?|Do you go out at night?|Aren't you coming tonight?|1は都合、2は習慣、3は来ると思っていた可能性がある。
07|めったに遅刻しないが、絶対ではない。|I'm rarely late.|I'm never late.|I'm usually late.|rarely はまれにあり得る。never はない、usually は普通そう。
08|ホテルを場所として示し、建物内かは断定しない。|I'm at the hotel.|I'm inside the hotel.|I'm outside the hotel.|at は施設・地点。inside/outside は内部・外部を明確にする。
09|音は聞こえたが注意深く聞いたわけではない。|I heard something.|I listened carefully.|I listened to the whole thing.|hear は音が入ること。listen は意識的に聞く行為。
10|趣味が共通か自然に聞きたい。|Are you into music, too?|What's your musical qualification?|Are you a professional musician?|into は好き・関心がある。資格・職業を問うのとは異なる。
11|昨日体調が悪かっただけ。今の体調は分からない。|I didn't feel well yesterday.|I don't feel well.|I haven't felt well lately.|1は過去の特定時点。2は現在、3は最近の継続。
12|今週だけ夜勤をしている。|I'm working nights this week.|I work nights.|I worked nights last year.|進行形＋this week は一時的な状況。現在形は習慣。
13|天候を見て雨になりそうと予測する。|It looks like it's going to rain.|I'll make it rain.|It rained yesterday.|going to は見通しにも使える。will は予測に使えるが2の make は降らせる意味。
14|会議に出てもいいが必須ではない。|You can join if you want.|You must join.|You mustn't join.|can は許可、must は強い義務、mustn't は禁止。
15|歩いている途中で立ち止まって電話をした。|I stopped to make a call.|I stopped making calls.|I kept making calls.|stop to do は目的、stop doing はその行為をやめる。
16|安いことは認めるが、品質は同等ではない。|It's cheaper, but not as good.|It's cheaper and just as good.|It's more expensive, but better.|not as good は同程度に達しない。
17|「あなたは私にとって大切な人だ」と感情を伝える。|You're important to me.|You're essential to the project.|Your feedback is important for my work.|to me は個人的な価値。仕事・プロジェクトへの必要性を言う他の文とは意図が違う。
18|相手が選んだ理由を、責めずに知りたい。|What made you choose that?|Why would you do such a thing?|What did you choose?|1は理由・経緯。2は文脈によって非難に聞こえやすい。3は選択した物。
19|雨でも予定通り行く。|I'll go even if it rains.|I'll go if it rains.|I'll go because it's raining.|even if は雨かどうかにかかわらず。if は雨が条件、because は理由。
20|友人と食べたい物を相談する。|What are you in the mood for?|What would you like to order, sir?|What are you required to eat?|in the mood for は今の気分を尋ねる口語。2は店員の注文確認にも自然。
21|宿題を終えたので今は自由だ。|I've finished my homework.|I was doing my homework.|I used to do my homework.|現在完了は現在につながる結果。2は過去進行、3は以前の習慣。
22|約束自体は残して、時間だけ早めたい。|Can we bring it forward?|Can we call it off?|Can we put it off?|bring forward は前倒し、call off は中止、put off は延期。
23|物の価格ではなく購入が価値に見合うか確認。|Is it worth getting?|How much does it cost?|Can I get it for free?|worth getting は価値への判断。価格や無料かとは別。
24|「自信がある」と状態を伝える。|I'm confident about it.|I spoke confidently about it.|I gained confidence from it.|confident は形容詞、confidently は動作、confidence は名詞。
25|相手の気持ちを理解したと伝え、正しいとは断定しない。|I can understand why you'd feel that way.|You're absolutely right.|You shouldn't feel that way.|共感と全面同意は別。3は感情を否定する印象になり得る。
26|忙しい同僚に、無理なら断ってもよい依頼をする。|Could you help if you have a minute?|You need to help me right now.|I assume you'll do this for me.|could と if で相手の余裕に配慮。2・3は義務や前提を押し出す。
27|聞き取りで「I should've called.」の意味を把握する。|電話すべきだった（実際はしなかった可能性が高い）。|これから電話すべきだ。|必ず電話した。|should've は should have の短縮。過去にするべきだったことを述べる。
28|最近忙しくて連絡できなかったことを伝える。|Things have been pretty hectic lately.|I'm always busy with everything.|I'm free at the moment.|hectic は慌ただしい、lately は最近。常に忙しいとは言っていない。
29|相手が使った曖昧な言葉を、自分の解釈と区別する。|When you say 'serious', what do you mean exactly?|So you mean we're definitely getting married.|You probably don't mean anything by that.|意図を確認し、勝手に結論を置かない。
30|相手が「旅行が好き」と言った。さらに具体的な経験を聞く。|What's been your favorite trip so far?|Do you like traveling?|Why don't you travel more often?|一度答えた内容を繰り返さず、経験を深掘りする。
31|相手を責めず、残念だった気持ちを話す。|I was a bit disappointed it didn't work out.|I'm disappointed in you.|I'm furious with you.|disappointed it didn't work out は結果への残念さ。in you は相手への失望。
32|主観的な経験を一般的な事実と区別する。|In my experience, it tends to work well.|It always works for everyone.|Nobody would ever disagree.|in my experience / tends to は範囲・傾向を限定する。
33|可能性を示すが、提案としても受け取られる言い方。|We could try another way.|We have to try another way.|We will try another way.|could は可能性・提案。have to は必要性、will は判断や決定。
34|相手に助言するが、その選択を強制しない。|If I were you, I'd wait a little.|You have no choice but to wait.|You're definitely waiting.|仮定法で自分ならどうするかを伝える。
35|説明を追加し、どの人か特定する。|The colleague who helped me is leaving.|The colleague is leaving, and I helped someone.|I'm leaving with my colleague.|who 以下で人を特定する。主語・行為の対象に注意。
36|配送が遅れた理由は知らない。責任を断定しない。|The package was delayed.|The driver delayed the package on purpose.|The customer forgot the package.|受動態は出来事を中心にし、行為者を断定しなくてよい。
37|相手の発言で自分が不安になったと伝える。|What you said made me feel uneasy.|I made what you said uneasy.|I made you feel uneasy.|make + 人 + 動詞原形。誰がどんな気持ちになったか。
38|連絡より前に既に別の予定を決めていた。|I'd already made plans when you texted me.|I made plans after you texted me.|I was making plans when you texted me.|過去完了は基準となる過去の出来事より前。進行形は同時進行。
39|参加に前向きだが時間だけ条件を提示。|I'd love to join, as long as I can leave early.|I'll join no matter how late it gets.|I wouldn't join even if I could leave early.|as long as で条件を明確にし、参加意欲も保つ。
40|過去の経験から変化した気持ちを伝える。|At first I felt out of place, but gradually I began to enjoy it.|I've always disliked it.|I enjoyed it immediately and nothing changed.|最初と徐々に変わった感情を順番に述べる。
41|譲歩はできるが大切な信念は守りたい。|I'm willing to compromise on some things, but not my core values.|I'm willing to give up all my beliefs.|I refuse to compromise on anything.|compromise on some things は部分的な譲歩。core values は中心的な価値観。
42|親しい相手に、大切に思うが恋愛の約束はまだできないと伝える。|You mean a lot to me, but I'm not ready to make a commitment.|You're everything to me, and I promise we'll be together.|You're useful to me, and that's all.|mean a lot to は大切さ。commitment は約束・継続的な関与を示し、感情と別。
43|今の仕事に不満というより、成長の機会が欲しい。|I'm looking for more room to grow.|I can't stand my current job.|I've decided to quit immediately.|room to grow は成長の余地。不満や退職決定を意味しない。
44|節約を優先、ただし価値のある体験には使う。|I'm careful with money, but I'm happy to spend it on meaningful experiences.|I hate spending any money.|I spend whatever I want without thinking.|careful with money は慎重さ。節約が極端な拒否を意味するわけではない。
45|文化習慣について個人差も含めて話す。|That's fairly common in some regions, but it varies from person to person.|Everyone in that country always does it.|Nobody from that country does it.|fairly common は傾向。varies で個人差を残す。
46|制度の目的に賛成だが副作用を心配している。|I support the goal, but I'm concerned about unintended consequences.|I support it regardless of the consequences.|I reject the goal entirely.|goal と consequences を分ける。unintended は意図しない影響。
47|相手の主張を否定せず、まだ納得していない。|I see your point, but I'm not entirely convinced.|I completely agree with you.|Your reasoning is obviously nonsense.|not entirely convinced は納得の程度を限定し、人格攻撃をしない。
48|悪意なく言ったが、誤解を招く言い方だったと認める。|I didn't mean it that way, but I can see how it sounded.|It was your fault for taking it that way.|My intention was good, so my wording was perfect.|意図と実際に与えた印象を分けて説明する。
49|相手の視点には納得できるが自分は別の結論。|I see why you'd think that, though I reach a different conclusion.|I see why you'd think that, so we agree completely.|I don't care how you see it.|理解と結論の一致は必ずしも同じではない。
50|親しい人との深い会話で、価値観を率直に聞く。|What do you need to feel understood in a relationship?|What is your officially declared position on relationships?|Why can't you just feel understood?|1は相手の経験や必要を聞く。2は硬く、3は非難のように響き得る。
51|細部は後回しにして一番大切なことを伝える。|The main thing is that we're both comfortable with the plan.|There are a great many things I might mention.|Every detail needs to be discussed before the main point.|main thing は核心を先に伝える口語。
52|「ambivalent」を難しい語を使わずに説明する。|I have mixed feelings about it.|I'm completely against it.|I don't care about it at all.|ambivalent は相反する気持ちを持つこと。反対や無関心とは別。
53|平等な負担と公正な負担が必ずしも一致しない。|An equal split may not be fair in every situation.|Equal and fair mean exactly the same thing.|Fairness means no one has to pay anything.|equal は同量、fair は公正さの評価。状況によって異なる。
54|相手は「条件次第で可能」と言っただけ。|They said it might be possible under certain conditions.|They confirmed it would definitely happen.|They ruled it out completely.|要約では可能性と条件を維持する。
55|急に聞かれ、とっさの意見だと断る。|Off the top of my head, I'd say we should wait.|After years of detailed research, we definitively must wait.|I've got nothing to say and never will.|off the top of my head は即興で思いついた見方、確定判断ではない。
56|因果関係が十分証明されていないと指摘する。|That may be a correlation, but it doesn't prove causation.|A correlation proves causation in every case.|All data is meaningless.|correlation は関連、causation は因果。根拠の強さを区別する。
57|友人が予定通りにいかず「Well, that's just perfect.」。|皮肉の可能性がある。状況と口調を確認する。|必ず状況を称賛している。|必ず私を嫌っている。|字面は肯定でも状況によって皮肉。感情を一つに断定しない。
58|親しい友人に、返信が遅れたけど問題が解決したと伝える。|Sorry for the late reply! It's all sorted now.|I hereby apologize for the delay in correspondence and confirm resolution.|Your inquiry has been formally closed without further action.|1は自然なDM、2は非常に改まった書き言葉、3は問い合わせ処理の通知に近い。意味も微妙に異なる。
59|希望案では難しいと伝え、相手の事情も確認する。|That won't work for me. What other options would work for you?|That won't work for me, so your preferences don't matter.|Fine, I'll agree even though it won't work.|制約を明確にし、他の選択肢を共同で探る。
60|提案に興味はあるが、今は条件のすり合わせが必要。|That sounds promising. Before deciding, can we talk through what it would involve?|Sounds great. I'm committing to it without any details.|I don't want to hear anything else about it.|promising は見込みがある、before deciding は未確定、talk through は詳細を話し合う。
`;
const bank={};
for(const row of rows.trim().split('\n')){
 const [n,p,a,b,c,e]=row.split('|'),id='u'+n;
 bank[id]={id:id+'-contrast',kind:'C',prompt:p,options:[a,b,c],correct:0,explain:e};
}
window.COURSE_CONTRAST={forUnit:id=>bank[id]?[bank[id]]:[]};
})();
