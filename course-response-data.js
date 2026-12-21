/* 会話の反応：場面・相手の音声・回答例・確認点。2問目は固定の追加質問。
   実際の回答をもとに分岐するAI会話ではない。回答例は学習者自身の事実を要求しない。 */
(function(){
'use strict';
const rows=`
01|友人と週末の話|Who cooked dinner at your place last night?|My sister cooked dinner for us.|誰が何をしたか、主語と動詞を明確に。|What did you do after dinner?|I washed the dishes.|自分がした行動を付け足す。
02|友人からの連絡|How are you doing right now?|I'm a little tired, but I'm fine.|今の状態を be で表す。|What do you usually do after work?|I usually go for a walk.|現在の状態と普段の行動を区別。
03|飲食店で|What would you like to drink?|I'd like a glass of water, please.|量や数を自然に表現。|Would you like another glass?|Yes, please. That would be great.|another や a glass の意味を理解して返す。
04|忘れ物の確認|Is this your umbrella?|No, mine is blue.|所有格・所有代名詞を区別。|Do you know whose umbrella this is?|It might be my friend's.|持ち主が不確かなら断定しない。
05|映画の感想|How was the movie last night?|It was really funny.|形容詞で感想を伝える。|How did the actors speak?|They spoke quite naturally.|話す様子を副詞などで表す。
06|予定の相談|Are you free this evening?|Yes, I'm free after seven.|質問の意図に合う返答。|Do you want to grab dinner?|Sure! Where should we go?|誘いへの返答か、代案を示す。
07|日常の雑談|How often do you cook at home?|I cook at home most days.|頻度を表現。|What do you usually make?|I usually make pasta or soup.|普段の習慣を追加。
08|待ち合わせ|Where should I meet you tomorrow?|Let's meet outside the station.|地点を自然に伝える。|What time works for you?|Around six in the evening.|時刻を具体化。
09|買い物|What are you looking for?|I'm looking for a birthday gift.|探している対象を伝える。|Did you find anything you liked?|Not yet, but I'm still looking.|探す行動と見つけた結果を区別。
10|初対面の交流会|What do you like doing on weekends?|I'm into hiking and music.|自分の趣味を自然に伝える。|How did you get into that?|A friend introduced me to it.|きっかけを付け足す。
11|昨日の出来事|What did you do yesterday?|I met a friend and went shopping.|過去の行動を話す。|Did you do anything else?|Yes, I bought a book on my way home.|過去の具体的な出来事を追加。
12|電話中|What are you up to right now?|I'm making dinner.|今していることを表す。|When can I call you back?|In about half an hour.|次の行動・時刻を伝える。
13|週末の予定|Do you have any plans for Saturday?|I'm going to visit a museum.|予定・意図を表す。|Can I join you?|Of course! I'll send you the details.|その場での判断や申し出。
14|施設の案内|Can we bring food into this room?|Yes, but we have to clean up afterward.|許可と義務を区別。|Do we have to book a table first?|No, we don't have to.|義務がないことと禁止を区別。
15|趣味の話|What do you enjoy doing after work?|I enjoy playing the piano.|enjoy doing 等で活動を表現。|Is there anything new you want to try?|I'd like to learn how to sing.|希望の不定詞と活動を区別。
16|商品の比較|Which of these two bags do you prefer?|I prefer the smaller one. It's easier to carry.|好みと比較の理由。|Is the other one much more expensive?|Not much, but it's a bit heavier.|比較の観点を追加。
17|大切にしているもの|What's something that's really important to you?|Music is important to me. It helps me relax.|個人的な価値を表現。|What helps you stay healthy or focused?|Getting enough sleep is important for my health.|目的・機能に結びつく重要性。
18|旅行の相談|I'm thinking of visiting your town.|Great! When are you planning to come?|相手に必要な情報を質問。|I'll be there for the weekend. Any suggestions?|What kind of places do you like?|話題に合った具体的な追加質問。
19|予定変更|Why did you leave the party early?|I had an early meeting, so I went home.|原因と結果をつなぐ。|Are you free to meet another day?|Yes, my schedule is lighter next week.|別の日に会える理由。
20|レストラン|Are you ready to order?|Yes. Could I have the soup and some bread?|注文を自然に伝える。|Would you like anything else?|No, that's all for now. Thanks!|必要なもの・不要なものを伝える。
21|旅行経験|Have you ever been to Australia?|No, but I've always wanted to go.|経験と現在の希望を区別。|When was your last trip abroad?|I went to Korea last year.|特定の過去の時点を表現。
22|機械の不具合|Did you find out why the printer wasn't working?|Not yet, but I'm trying to figure it out.|知る・考えて解決するを区別。|What will you do if you can't fix it?|I'll ask someone to take a look.|自然な問題解決の表現。
23|仕事の相談|I'm getting tired. What should we do?|Let's take a break.|take a break 等の自然な組み合わせ。|How can we avoid wasting time later?|Let's make a plan before we start again.|make a plan 等で次の提案。
24|プレゼン後|How did you feel when it was over?|I felt relieved.|状態を表す形容詞。|Why did you feel that way?|It was a relief to know everything went well.|感情の理由・名詞表現。
25|友人の愚痴|I'm upset because they changed the plan without telling me.|I can see why you're upset.|相手の感情を受け止め、同意と区別。|Do you think I should say something?|Maybe. You could ask why they changed it first.|助言を断定しすぎない。
26|誘いへの返事|Would you like to come over on Friday?|I'd love to, but I have plans. How about Sunday?|親しみを保ちつつ代案を出す。|Sunday works. Shall we have lunch?|That sounds great. What time?|受諾と具体化。
27|同僚からの依頼|Could you pick me up at the station?|Sure. What time do you get in?|依頼の意味を聞き取って返す。|I'll get there at about eight. Is that okay?|Yeah, that works for me.|弱形・連結を含む自然な音声への反応。
28|久しぶりの会話|What have you been up to lately?|I've been practicing guitar a lot.|最近継続している活動。|How's that going?|Pretty well, but I still need more practice.|近況と感想。
29|曖昧な説明|We need to get this sorted out sometime soon.|What do you mean by soon? Do you have a date in mind?|曖昧な点を具体的に聞く。|I mean sometime before Friday.|Got it. Does Thursday work for you?|理解した内容を踏まえ質問。
30|趣味の話|I've started taking pottery classes.|Oh, nice! What made you want to try that?|相手の話に沿った追加質問。|I wanted to try something creative.|What do you enjoy most about the classes?|回答を受け、話題を深掘り。
31|友人が公演について話す|I'm frustrated that they keep changing the dates.|That sounds really frustrating. Is it hard to rearrange your plans?|もどかしさを理解。相手が怒っていると決めつけない。|I'm also a bit disappointed because I was looking forward to it.|I can understand that. You were excited about going.|期待外れの残念さを理解。
32|仕事の雑談|Do you think working from home is a good idea?|I think it can be helpful because people save time commuting.|意見と理由。|Can you give me an example?|For example, I can use that extra time to exercise.|具体例を出す。
33|外出の計画|It might rain tomorrow. Should we cancel?|We could wait until tomorrow morning to decide.|不確実さと代案。|What if it's still raining then?|We might want to do something indoors.|可能性のある選択肢。
34|休暇の会話|What would you do if you had a month off?|I'd travel around Japan.|仮定と希望を表す。|Would you actually be able to take that much time off?|Probably not, but I wish I could.|現実の可能性と願望を区別。
35|買い物・おすすめ|What kind of phone are you looking for?|I'm looking for one that has a good camera.|特徴を説明。|Do you know anyone who could recommend one?|I know someone who works in a phone shop.|人を関係節で説明。
36|イベントの変更|Did you hear what happened to the concert?|Yes, I heard it was postponed.|起きたことを受動態等で説明。|Do we need to do anything about our tickets?|I think they'll be accepted on the new date.|事実と推測を区別。
37|感想・経験|How did you feel after that conversation?|It made me feel more confident.|何が自分をどう感じさせたか。|Was there anything difficult about it?|I found it hard to explain my feelings.|困難だったことを説明。
38|電車に遅れた話|Why did you miss the train?|It had already left when I got to the station.|過去の時点より前の出来事。|Had you checked the timetable before leaving?|Yes, but I'd underestimated how long it would take.|先に行った行動を説明。
39|誘いへの条件|Can you join us for dinner tomorrow?|I'd love to, as long as we don't start too late.|参加の意思と条件。|Why do you need to finish early?|I have to get up early the next day.|条件の理由を説明。
40|経験を語る会話|Tell me about something you tried even though you were nervous.|At first, I was scared of speaking in public. But I ended up enjoying it.|2文以上で経緯と結果。|What did you learn from that experience?|I learned that practice can make a big difference.|経験からの学び。
41|価値観の話|What matters most to you in life?|For me, the most important thing is being able to make my own choices.|個人的な価値を説明。|What does that look like in everyday life?|It means making decisions without feeling pressured by others.|抽象的な価値を具体化。
42|人間関係の話|What makes you feel respected by a friend?|I really appreciate it when someone listens without judging me.|感謝・尊重の対象を具体化。|What if you disagree with each other?|I think it's important to be honest and respectful at the same time.|違いと相手への配慮。
43|将来の話|Where do you see yourself in five years?|I'd love to be doing more creative work, but I haven't made a firm plan yet.|希望と未確定の計画を区別。|What would help you get there?|I think I need more experience and time to explore my options.|条件や次の行動。
44|お金の話|Is there anything you think is worth spending extra money on?|I think it's worth paying more for things I use every day.|価格に対する価値の判断。|How do you decide when something is too expensive?|I compare the benefits with what I can afford.|判断基準を具体化。
45|文化の話|Do people usually take their shoes off at home where you live?|It's common to do that, but not every household has the same rules.|傾向と個人差を区別。|Why do you think that habit developed?|One reason might be to keep indoor spaces clean.|理由を断定せず説明。
46|社会・公共政策の話|What do you think about making public transport more affordable?|I support the idea because it could make travel easier for more people.|立場と理由。|Are there any downsides we should consider?|I'm concerned about how to cover the cost in the long run.|反対側の観点も検討。
47|意見が異なる会話|I think everyone should work from the office five days a week.|I see your point, but I'm not convinced that it's the best option for everyone.|共感・同意・反対を区別。|What would be a better approach?|It might depend on the kind of work people do.|代案や条件を示す。
48|誤解を解く会話|What you said earlier sounded a little harsh.|I'm sorry it came across that way. I didn't mean to hurt you.|影響を認めつつ意図を伝える。|What were you trying to say?|I wanted to explain my own concerns, not criticize you.|意図をより具体的に説明。
49|複数の視点を考える|Why do you think some people prefer living in big cities?|I can see why they enjoy having more opportunities.|自分以外の視点を考える。|What about people who prefer smaller towns?|They might value peace and a closer community more.|別の視点を公平に説明。
50|深い会話|Has anything changed the way you think about success?|I've started to value having time for myself more than I used to.|経験と価値観の変化を自分の言葉で話す。|What do you think led to that change?|I realized that being busy all the time didn't make me happier.|変化のきっかけと理由。
51|簡潔な説明|Can you explain why the meeting was postponed in a few words?|The main point is that we need more time to prepare.|要点を簡潔に伝える。|So what do we need to do next?|In short, we need to agree on a new date.|結論・次の行動。
52|言い換え|Sorry, I don't know what you mean by compromise.|It's a way to reach an agreement by giving up a little on both sides.|難しい語を易しい表現で説明。|Can you give me an example?|If we want different things for dinner, we could choose a place that serves both.|具体例。
53|抽象概念の会話|What does independence mean to you?|To me, it means making my own choices.|抽象概念を自分の言葉で定義。|Does that mean you never need help from anyone?|No, being independent doesn't necessarily mean doing everything alone.|極端な解釈を修正。
54|計画を確認する会話|We can meet next week, but only if my project is finished by Monday.|So you mean we might need to change the plan if it isn't finished?|条件を正確に要約・確認。|Exactly. I'll know by Tuesday morning.|Got it. You'll let me know on Tuesday, then?|確認した内容を踏まえる。
55|とっさの質問|If you could learn one new skill instantly, what would it be?|Let me think. I guess I'd choose drawing.|間を自然に埋めて回答。|Why that particular skill?|I'd love to be able to express ideas without words.|理由を自分の言葉で付け足す。
56|議論|I think the cheapest option is always the best.|I see your point, but sometimes quality matters more than price.|論点に対する反論。|How could we decide between the two?|What if we compared how long each one would last?|具体的な判断方法を提案。
57|冗談や含みのある会話|Well, that went exactly as planned, didn't it?|You mean everything went wrong? That's one way to put it!|文脈や語調次第で皮肉になり得る。断定せず確認。|Yeah, we got lost twice and missed the bus.|At least we have a funny story to tell.|状況を受けた軽いユーモア。
58|仕事での連絡|I'm still waiting for the file you promised to send.|Sorry about the delay. I'll send it by the end of today.|謝罪と具体的な対応。|Could you let me know once it's ready?|Of course. I'll let you know as soon as I send it.|仕事相手に明確に約束。
59|予定の交渉|Can we meet at seven on Thursday instead?|Thursday doesn't work for me. Could we meet on Friday instead?|希望を明確にしつつ代案。|I'm busy on Friday. What about Saturday morning?|Saturday morning could work. How about ten?|双方の条件を調整。
60|総合会話|I'm not sure this plan works for both of us.|What part of it concerns you the most?|相手の懸念を決めつけず確認。|I think we need a bit more flexibility with the timing.|In that case, we could keep the date open and decide closer to the day.|理解した懸念に基づき提案。
`.trim().split('\n').map(s=>s.split('|'));
const byUnit={};
for(const [n,scene,a,modelA,checkA,b,modelB,checkB] of rows){const unit='u'+n;byUnit[unit]=[{id:unit+'-react-1',unit,scene,audio:a,model:modelA,criteria:checkA},{id:unit+'-react-2',unit,scene,audio:b,model:modelB,criteria:checkB}];}
window.COURSE_RESPONSE={forUnit:id=>byUnit[id]||[]};
})();
