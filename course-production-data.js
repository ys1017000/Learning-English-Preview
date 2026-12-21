/* 新しい発話・応用問題。各ユニットに短い発話と別の場面を一問ずつ。
   回答例は一例。自己確認であり、自動採点や外部送信はしない。
   unit|発話のお題|回答例|確認点|応用のお題|回答例|確認点 */
(function(){
'use strict';
const rows=`
01|友人があなたの弟を駅まで送ったと伝えよう。|My friend took my brother to the station.|友人が行動する側、弟が送られる側になっているか。|受付で、忘れ物を見つけたのはあなたではなく店員だったと説明する。|A staff member found my bag, not me.|行動した人と物の関係が明確か。not me で訂正できているか。
02|空腹だが今は仕事をしている、と話そう。|I'm hungry, but I'm working right now.|状態と動作の文型を混同していないか。|旅行中、友人に普段は朝食を作るが今日は忙しいと伝える。|I usually make breakfast, but I'm busy today.|習慣には一般動詞、忙しい状態には be を使えているか。
03|公園で犬を二匹見た。そのうち一匹が近づいてきたと話そう。|I saw two dogs in the park. One of them came up to me.|複数と、そのうち一つを区別できているか。|友人に初めて訪れる店を提案した後、その店の場所を説明する。|There's a bakery near here. The bakery is next to the bank.|初出と再言及が自然か。代名詞で受けてもよい。
04|この鍵は私のではなく彼のだと伝えよう。|These keys aren't mine. They're his.|mine と his を使って持ち主を示せたか。|会議室で、二人が同じ形のペンを持っている。相手のペンか確かめ、自分のは黒いと伝える。|Is this your pen? Mine is black.|your と mine の使い分け、質問と自分の情報が伝わるか。
05|相手の英語が聞きやすく、ゆっくり話してくれたと伝えよう。|Your English was easy to follow. You spoke slowly.|状態と話す速さを表現できたか。|ホテルの口コミを友人に説明する。部屋は静かだが、受付の対応は遅かった。|The room was quiet, but the staff processed our check-in slowly.|静かな状態と遅い動作の違いが伝わるか。Slow service でもよい。
06|相手が今家にいるか、明日仕事をするか聞こう。|Are you at home now? Do you work tomorrow?|be の疑問と一般動詞の疑問を区別したか。|店で商品が在庫にあるか、カードで払えるかを確認する。|Is this in stock? Can I pay by card?|商品の状態と支払いの可否を質問できたか。
07|平日は電車に乗るが、週末はめったに乗らないと話そう。|I take the train on weekdays, but I rarely do on weekends.|習慣と頻度を示せたか。|旅行先で、普段は飲まないが今はコーヒーを飲んでいると説明する。|I don't usually drink coffee, but I'm having some now.|普段と今をはっきり分けたか。
08|金曜の夜7時に劇場の入口で会おうと提案する。|Let's meet at the theater entrance at seven on Friday evening.|地点、時刻、曜日を適切に示したか。|待ち合わせで相手は駅の外、自分は構内にいる。場所の違いを伝えて移動すると言う。|I'm inside the station. I'll come out to meet you.|内外を混同せず、次の行動を示したか。
09|旅行先で財布をなくし、今探していると伝えよう。|I lost my wallet, and I'm looking for it now.|lose と look for を混同していないか。|友人が眼鏡を探している。あなたは机の上で見つけたと伝える。|I found your glasses on the desk.|find は発見、look for は探す行動として使えたか。
10|住んでいる場所と週末の楽しみを紹介して、相手にも聞く。|I live near the river. I like hiking on weekends. How about you?|自分の情報と相手への質問があるか。|交流会で仕事を聞かれた。仕事内容を簡単に説明し、相手の仕事にも関心を示す。|I help companies with their computer systems. What do you do?|簡潔な自己紹介と自然な質問になっているか。
11|昨日雨にぬれ、家で着替えたと話そう。|I got wet in the rain yesterday, so I changed my clothes at home.|出来事を過去形で伝えたか。|予約に遅れた理由を店員に説明する。バスが来なかったので歩いてきた。|The bus didn't come, so I walked here.|否定の過去形と結果が明確か。
12|普段はオフィスで働くが今月は在宅勤務だと伝えよう。|I usually work at the office, but I'm working from home this month.|通常と一時的な状況を区別したか。|友人が電話をかけてきた。今料理中で、後で話せると伝える。|I'm cooking right now. Can I call you back later?|進行中の行動と次の提案を示したか。
13|友人の荷物が重そうなので、今手伝うと申し出る。|I'll help you with that.|その場での申し出になっているか。|既に土曜のチケットを取った。友人の誘いに、決まっている予定と日曜なら空いていることを返す。|I'm going to a concert on Saturday, but I'm free on Sunday.|確定した予定と代案が伝わるか。
14|この部屋で飲食はできるが、大きな音は出せないと説明する。|You can eat and drink here, but you can't make a lot of noise.|許可と禁止を区別したか。|宿泊先の利用案内を友人に伝える。鍵は返す必要があるが掃除は不要。|We have to return the key, but we don't have to clean the room.|don't have to は禁止でなく不要という意味になっているか。
15|新しい楽器を習い始める予定と、練習を楽しんでいることを伝える。|I'm planning to learn a new instrument, and I enjoy practicing.|plan to と enjoy doing を自然に使えたか。|駅へ歩く途中で写真を撮るために立ち止まった。友人に説明する。|I stopped to take a photo on my way to the station.|stop to do が目的を示しているか。
16|昨日より暖かいが先週ほど暖かくないと表現する。|It's warmer than yesterday, but not as warm as last week.|比較対象と程度の関係を正しく伝えたか。|二つのスマホから選ぶ。安い方で十分だが、高い方は電池が長持ちする。|The cheaper one is good enough, but the other one has better battery life.|価格と機能を分けて比較したか。
17|家族は自分にとって大切で、十分な休憩は仕事の能率に必要だと伝える。|My family means a lot to me. Getting enough rest is important for staying productive at work.|個人的な価値と目的・利益を混同していないか。|友人が毎日の散歩を大事にしている。自分も散歩は好きだが、今回は気分転換のために必要だと返す。|I love walking too, but right now I need a walk to clear my head.|好みと今の実用的な必要性が分かるか。to/for を無理に使う必要はない。
18|相手の旅行先と滞在日数を聞こう。|Where are you going? How long are you staying?|場所と期間に合った疑問詞を選んだか。|おすすめのレストランを教えてもらった。何を頼むべきか、その理由も聞く。|What should I order there? Why do you recommend it?|注文と推薦理由の質問が明確か。
19|寝不足なので今日は早く帰ると説明する。|I'm going home early because I didn't get enough sleep.|理由と結果が逆になっていないか。|雨で屋外イベントが中止になった。友人に代わりに映画へ行くことを提案する。|The outdoor event was canceled because of the rain, so let's go to the movies instead.|原因・結果・代案が自然につながるか。
20|店員に辛くない料理を勧めてもらおう。|Could you recommend something that isn't spicy?|希望と依頼が自然か。|注文した飲み物が来ていない。怒らずに状況を確認する。|Excuse me, I haven't gotten my drink yet. Could you check on it?|未着の事実と依頼を伝えたか。
21|その映画を以前見たことがあるが、いつかは覚えていないと話そう。|I've seen that movie before, but I don't remember when.|経験と不明な過去の時点を区別したか。|友人から傘を持っているか聞かれた。今朝なくしたので今は持っていないと答える。|I lost it this morning, so I don't have it with me.|具体的な過去と現在への影響を表せたか。
22|機械の使い方をようやく自分で理解したと話そう。|I finally figured out how to use it.|考えて理解した意味が伝わるか。|イベントが延期されたことをメールで知り、予定を変更したと話す。|I found out by email that the event was postponed, so I changed my plans.|情報を得たこととその結果を区別したか。
23|計画を立てたいので、相手に少し話す時間をもらおう。|Let's make a plan. Can you take a few minutes to talk?|make a plan と take time の組み合わせが自然か。|同僚が疲れている。休憩を取ってから昼食にしようと提案する。|Let's take a break and then have lunch.|自然な基本動詞の組み合わせで提案したか。
24|その知らせを聞いて安心し、ほっとしたと伝えよう。|I was relieved to hear the news. It was such a relief.|relieved と relief の品詞を使い分けたか。|プレゼンの成功で自信を取り戻したが、まだ練習が必要だと話す。|The presentation gave me confidence, but I still need more practice.|名詞・形容詞など文型に応じて選べたか。
25|相手の事情は分かったが結論には賛成していないと伝える。|I understand your situation, but I don't agree with your conclusion.|理解と同意を分けたか。|同僚が新ルールへの不満を話す。気持ちには共感するが、解決策にはまだ判断を下さない。|I can see why you're frustrated. I'm not sure about that solution yet.|感情への共感と提案への判断を混同しなかったか。
26|忙しい友人に今週でなく来週会えるか聞こう。|Could we meet next week instead?|相手に選択の余地を残して代案を示したか。|顧客から急な依頼を受けた。今日中は難しいが明日の正午なら可能と伝える。|I won't be able to do it today, but I can have it ready by noon tomorrow.|断る理由・可能な条件が明確で、相手に失礼でないか。
27|友人にこの箱を運ぶのを手伝ってと頼もう。|Could you help me carry this box?|could you を含む自然な依頼になっているか。|友人が忙しそうだ。今ではなく後で手伝ってくれるか、短く確認する。|Can you give me a hand later?|依頼の意味と later が伝わるか。模範音声のつながりにも耳を傾けよう。
28|最近新しい仕事を始め、まだ慣れている途中だと伝える。|I started a new job recently, and I'm still getting used to it.|最近の出来事と現在の状態を区別したか。|数か月前に始めた趣味を最近頻繁に楽しんでいる理由を話す。|I started painting a few months ago, and I've been doing it a lot lately because it helps me relax.|開始と継続、理由を自然につないだか。
29|相手の言葉が聞こえず、最後の部分だけもう一度頼む。|Sorry, could you repeat the last part?|聞こえなかった範囲が明確か。|同僚が納期は柔軟と言った。意味が分かるが具体的な変更範囲が不明なので確認する。|By flexible, do you mean we can move the deadline to next month?|聞き直す必要のある具体的な意味を明確にしたか。
30|相手が料理教室に通い始めたと聞いた。何を作るのが好きか尋ねる。|What do you enjoy making the most?|話題に沿って具体的に質問したか。|友人が引っ越しをしたと話す。新居についての感想と一つ具体的な質問を返す。|How are you settling in? What's your favorite thing about the new neighborhood?|相手の経験に沿って会話を広げたか。
31|結果にがっかりしたが誰かを責めるつもりはないと話そう。|I'm disappointed with the result, but I'm not blaming anyone.|失望と非難を混同していないか。|友人が発表を控えている。緊張しているのか楽しみにしているのか、決めつけずに聞く。|How are you feeling about the presentation? Nervous or excited, or a bit of both?|感情を断定せず、複数の可能性を残したか。
32|公共交通をもっと利用したい理由を一つ説明する。|I'd like to use public transport more because I can relax on the way.|意見と理由がつながっているか。|職場で会議を短くしたい。利点と具体的な方法を提案する。|I think shorter meetings would help us focus. For example, we could share updates in writing first.|立場、理由、具体例が明確か。
33|明日は雨かもしれないので予定を変える可能性があると話す。|It might rain tomorrow, so we may need to change our plans.|不確実な見込みを確定事項にしていないか。|同僚の新しい案には可能性があるが費用が心配だと伝える。|It could work, but I'm a bit concerned about the cost.|可能性と具体的な懸念を表したか。
34|もし近くに住んでいたらもっと頻繁に会えるのにと伝える。|If I lived closer, we could meet more often.|現在の事実と異なる仮想条件を示したか。|今夜雨なら家にいる予定だが、休みが一週間あったら旅をしたいと話す。|If it rains tonight, I'll stay home. If I had a week off, I'd go on a trip.|現実的な条件と仮想条件を区別したか。
35|あなたに料理を教えてくれた人を紹介する。|This is the person who taught me how to cook.|関係詞でどの人か説明したか。|友人にオススメの靴を説明する。雨の日でも使える、歩きやすい靴を探している。|I'm looking for shoes that are comfortable to walk in and work well in the rain.|関係詞などで条件を明確に結び付けたか。
36|今朝届いた荷物が壊れていたと話そう。|The package that was delivered this morning was damaged.|荷物の状態と届いた時点がわかるか。|駅で工事のため道が閉鎖されていると伝え、別ルートを提案する。|The road is closed for construction, so let's go another way.|行為者を無理に補わず、対象の状態と代案を述べたか。
37|その音楽を聴くと落ち着くと伝えよう。|That music makes me feel calm.|何が誰をどのような状態にするか明確か。|同僚の提案は会議を効率的にすると感じたが、内容は少し分かりづらかったと伝える。|I think your idea could make our meetings more efficient, but I found the details a little confusing.|make と find の補語で結果・評価を伝えたか。
38|映画館に着いた時には映画が始まっていたと話す。|The movie had already started when I got to the theater.|過去の到着より先に始まったことが伝わるか。|面接で以前の仕事について聞かれた。転職する前に別の資格を取っていたと話す。|I'd already earned that qualification before I changed jobs.|出来事の前後関係を明確にしたか。
39|今日は早く帰りたい。明日の予定が早く、準備も必要なためだと話す。|I'd like to leave early today because I have an early start tomorrow and still need to prepare.|結論と理由を自然につないだか。|友人との旅行を一日延ばしたい。費用に問題がなく、相手も空いているという条件を示す。|I'd love to stay an extra day if it's within our budget and you're free.|希望と条件が聞き取りやすく整理されたか。
40|最近始めた趣味について、きっかけ・楽しさ・今後を短く話す。|I started baking because I wanted a new hobby. I enjoy trying different recipes, and I'd love to bake bread next.|きっかけから今後まで順序を保ったか。|旅行のおすすめ先を聞かれた。場所・魅力・注意点を30〜60秒程度で説明する。|I'd recommend the lakeside town. It's quiet and has great walking trails. Just check the bus schedule because buses aren't frequent.|結論、理由、実用的な注意点を自分の言葉で述べられたか。
41|自分が約束を守ることを大切にする理由を話す。|Keeping my promises matters to me because it helps build trust.|価値観と理由が明確か。|友人は自由を重視する。自分も尊重するが、他人への配慮も必要と考えることを例とともに伝える。|I value freedom too, but I think we should consider how our choices affect others. For instance, I'd let someone know before changing shared plans.|自分の価値観・相手への理解・具体例があるか。
42|友人のことを気にかけているが、無理に話さなくてもよいと伝える。|I care about you, but you don't have to talk about it if you don't want to.|気遣いと相手の選択を伝えたか。|友人に助言を求められた。信頼はしているが、今回の判断には不安があると正直に返す。|I trust you, but I'm a little worried about this particular decision.|相手への信頼と個別の判断への懸念を区別したか。
43|将来海外で働いてみたいが今はまだ計画段階ではないと話す。|I'd love to work abroad someday, but I haven't made any concrete plans yet.|願望を確定した計画として伝えていないか。|面談で今後の希望を聞かれた。技術を深めたいが管理職になるかは決めていない。|I'd like to develop my technical skills further, but I haven't decided whether I want to move into management.|希望・未確定の進路を区別したか。
44|高くても長く使えるなら価値があると考えていると伝える。|I think it's worth paying more if it'll last a long time.|価格と長期の価値を区別したか。|旅行仲間が高い宿を提案した。魅力はあるが予算を超えるので代案を探したい。|It looks lovely, but it's over my budget. Could we find something more affordable?|価値を否定せず予算という制約を示したか。
45|自分の国でよく見られる習慣だが、全員がそうするわけではないと伝える。|It's common in my country, but not everyone does it.|一般的傾向と個人差を区別したか。|相手が他国の人は時間に厳しくないと話す。地域や個人による差もあると穏やかに返す。|That might be true in some situations, but I don't think we can generalize. It depends on the person and the context.|集団全体に決めつけず状況と個人差を示したか。
46|公共のルールは全員に公平に適用されるべきだと理由を添えて述べる。|I think rules should apply equally to everyone because people deserve fair treatment.|主張と理由を明確にしたか。|友人がニュースの情報を根拠に政策へ反対している。懸念は理解し、情報源を確認したいと伝える。|I can see why that worries you. Do we know where those figures came from? I'd like to check before drawing a conclusion.|懸念・根拠の確認・判断保留を区別したか。
47|相手の説明の一部には賛成だが解決策には疑問があると述べる。|I agree with part of what you're saying, but I'm not convinced by the proposed solution.|同意する範囲と疑問の対象を明確にしたか。|会議で全員が賛成している案に対し、判断には費用の情報が必要だと伝える。|I can see the benefits, but I'd like to know more about the cost before I make up my mind.|利点を認めつつ判断を保留したか。
48|冗談のつもりだったが相手が不快に感じたなら謝ると伝える。|I meant it as a joke, but I can see how it might have sounded hurtful. I'm sorry.|意図と受け取られ方を分け、相手を責めていないか。|同僚があなたの短いメッセージを怒っていると解釈した。急いでいただけだと説明し、言い方を認める。|I wasn't angry; I was just in a rush. I can see how my message came across that way, though.|意図の説明が相手の感じ方の否定になっていないか。
49|料金を安くしたい利用者と、適切な対価が必要な提供側の両方に言及する。|Customers want affordable prices, but providers also need to be paid fairly.|双方の立場をそれぞれ説明したか。|在宅勤務について、集中しやすい人と対面の方が働きやすい人の立場を考えて提案する。|Some people focus better at home, while others benefit from being in the office. A flexible policy might work for both.|両面と条件を扱い、一方を決めつけなかったか。
50|相手が人生で大事にすることと、それが変わった経験を尋ねる。|What's most important to you in life? Has anything changed the way you think about it?|答えを誘導せず掘り下げる質問か。|友人が仕事にやりがいを感じないと言った。理由を推測せず具体的に尋ねる。|What feels missing for you at work? Is it the work itself, or something else?|相手の意図を決めつけず、答えやすい問いを作れたか。
51|電車の遅延と待ち合わせ場所の変更だけを要点として伝える。|My train's delayed. Can we meet at the café instead?|結論のみを短く、必要な情報を落とさず述べたか。|同僚に複雑な進捗を知らせる。資料は完成したが確認待ち、公開は明日を予定。|The report is ready. We're waiting for approval and plan to publish it tomorrow.|重要三点を残し、不要な経緯を省いたか。
52|affordable が出てこない想定で「無理なく払える値段」と表現する。|It's a price I can afford.|難しい単語なしでも意味を維持したか。|相手が sustainable の意味を尋ねた。環境の話として、長く続けても負担を増やしにくい方法と説明する。|It's a way of doing things that we can keep up without causing too much harm to the environment.|文脈に合う意味を簡単な単語で説明したか。
53|trust を具体的な行動の例を使って説明する。|To me, trust means believing that someone will do what they say they'll do.|抽象語を行動で説明したか。|公平さと、すべての人に同じ対応をすることは違う場合があると例を添える。|Fairness doesn't always mean treating everyone exactly the same. For example, someone with a disability might need extra support to have the same opportunity.|概念の境界と具体例が明確か。
54|「安いが遠く、通勤時間が長いため引っ越しを迷っている」という相手の意見を要約する。|You're considering moving because it's cheaper, but you're worried about the longer commute.|自分の判断を加えず要旨を正確に返したか。|同僚は会議の回数を減らすことには賛成だが、緊急時には集まりたいと言った。短く確認する。|So you'd prefer fewer regular meetings, but you still want to meet when something urgent comes up, right?|条件付きの意見を強い断定に変えていないか。
55|突然趣味について質問された。考える時間を取り、自分が楽しいと感じることを話す。|Let me think. I really enjoy making things, especially when I can learn a new skill.|間を置く表現の後、内容に移れたか。|会話中に適切な単語が出てこない。「相手の立場になって考える」と簡単な言葉で説明し続ける。|I can't think of the exact word, but I mean trying to imagine how things feel from someone else's point of view.|止まらず意図を伝える工夫ができたか。
56|反対の意見を述べる前に、相手の理由が分かると伝える。|I see why you feel that way, but I look at it a little differently.|理解と異論を両立したか。|相手は費用削減が最優先だと言う。品質の最低条件を示し、共通の基準を探る。|I agree that costs matter, but we need to maintain a certain level of quality. Can we agree on a minimum standard?|相手の主張を認めつつ具体的な反論と対話の提案があるか。
57|友人が忙しすぎると冗談交じりに話した。冗談か本気か確認する。|Are you joking, or has it really been that busy?|言葉の意図を決めつけず確認したか。|友人が料理を焦がした後「I'm a great chef.」と言う。状況に合う軽い反応を返す。|Well, at least we've got a good story to tell! Want a hand with another batch?|皮肉の可能性を考え、からかいすぎず自然に返したか。
58|親しい友人に返事が遅れたことを短く謝る。|Sorry I took so long to reply!|親しい相手に自然な語調か。|同じ返信遅れを取引先へのメールで伝える。謝罪と次の連絡時期を明示する。|I apologize for the delayed response. I'll send you an update tomorrow.|書き言葉として丁寧か。謝罪に加えて必要な約束を示したか。
59|指定された時間が難しいため、別の時間を提案する。|That time doesn't work for me. Would a little later be okay?|制約と代案を率直に示したか。|共同作業で担当量が多すぎる。できる範囲と、残りを分担する提案をする。|I can handle the first two tasks, but I don't have time for all of them. Could we split the rest?|自分の限界と現実的な代案が明確か。
60|相手の意見の意味を確認してから、自分の立場を一言添える。|Do you mean you'd rather keep things the way they are? I'd be open to trying something new.|相手の意図の確認と自分の意見を区別したか。|友人との旅行計画で相手が迷っている。予算か日程か聞き、無理なく決められる代案を示す。|Is it the cost or the timing you're unsure about? We could take a shorter trip if that makes things easier. What do you think?|理解の確認・代案・対話を組み合わせたか。
`.trim().split('\n').map(line=>line.split('|'));
const byUnit=new Map(rows.map(([n,p,m,c,t,tm,tc])=>['u'+n,[
 {id:'u'+n+'-production-speak',unit:'u'+n,kind:'P',prompt:p,models:[m],criteria:c},
 {id:'u'+n+'-production-transfer',unit:'u'+n,kind:'P',prompt:t,models:[tm],criteria:tc}
]]));
// コース内の問題とは別の自由練習。回答例は一例。
const freeRows=`
01|友人に、友人の姉があなたに地図をくれたと伝える。|Your sister gave me a map.|誰が誰に何を渡したか。
02|相手に自分は大丈夫で、毎日家で料理をすると伝える。|I'm fine. I cook at home every day.|状態と習慣を使い分ける。
03|新しい皿を一枚買い、色を説明する。|I bought a plate. It's blue.|初出の冠詞と代名詞。
04|同じ色のコートが二着ある。相手のは長い方だと伝える。|The longer one is yours.|所有代名詞で対象を示す。
05|友人の演奏は力強く、上手だったと伝える。|You played really well. Your performance was powerful.|動作の様子と演奏の特徴を分ける。
06|友人に眠いか、普段早く寝るか尋ねる。|Are you sleepy? Do you usually go to bed early?|状態と習慣を質問する。
07|毎週走っているが、今週はまだ走っていないと話す。|I run every week, but I haven't run yet this week.|反復と今週の状況を示す。
08|日曜の午前中にカフェの中で会うことを提案。|Let's meet inside the café on Sunday morning.|曜日・時間帯と場所が明確か。
09|店でバッグを見たが、買わなかったと説明する。|I saw a bag at the store, but I didn't buy it.|見ることと買うことを正確に表現する。
10|初対面の人に、最近楽しんでいることを一つ紹介し、質問を返す。|I've been enjoying photography lately. What do you like doing?|情報を一つ共有し、会話を続ける。
11|先週友人と劇場に行き、帰りに食事したと話す。|I went to the theater with a friend last week, and we had dinner on the way home.|過去の出来事の順序。
12|いつもは別の支店で働くが、今日はこの支店にいると説明。|I usually work at another branch, but I'm working here today.|普段と今日の一時的な違い。
13|荷物が届いたら連絡すると約束する。|I'll let you know when it arrives.|未来の約束と時を表す節。
14|公園は入場無料だが、犬にはリードが必要だと説明する。|You can enter for free, but you have to keep your dog on a leash.|許可と必要条件。
15|窓を閉めたことを覚えているが、鍵をかけたかは不明と説明。|I remember closing the window, but I'm not sure if I locked it.|実際の行動を覚えているという意味。
16|二つの商品を比べ、軽い方が自分には持ち運びやすいと説明。|This one's lighter, so it's easier for me to carry.|比較と自分への利点。
17|友達との時間は個人的に大切で、事前の準備は発表の成功に重要だと説明する。|Time with my friends matters to me. Preparation is important for a successful presentation.|個人の価値と目的に関わる重要性。
18|道に迷い、駅への行き方と所要時間を尋ねる。|How do I get to the station from here? How long does it take?|方法と時間を尋ねる。
19|空席がなかったため少し待つことにしたと伝える。|There were no seats available, so we decided to wait a little.|原因と結果のつながり。
20|アレルギーがある想定で、料理にナッツが入っているか店員に確認する。|Does this contain nuts? I have a nut allergy.|確認したい成分と理由を明確にする。
21|今までにその街へ二回行ったが、最後は三年前だと話す。|I've been to that city twice. My last visit was three years ago.|経験と過去の時点。
22|友人との約束がキャンセルになり、代わりに家で過ごしたと話す。|Our plans fell through, so I stayed home instead.|fall through など予定の不成立を自然に伝える。
23|相手から助言をもらい、決断に時間をかけると返す。|Thanks for the advice. I'll take some time to make a decision.|take time と make a decision。
24|同じ出来事について「驚いた」と「驚きだった」の二通りで伝える。|I was surprised. It was a real surprise.|形容詞と名詞。
25|相手が悩んでいることを話した。理解したことを示すが助言は求められるまでしない。|That sounds hard. I can see why you feel that way.|共感を賛否や解決策と混同しない。
26|友人との電話を翌日に変えたいと頼む。|Would it be okay if we talked tomorrow instead?|柔軟な依頼と代案。
27|音声の依頼を聞き、手伝えるかどうか短く返してみる。|Sure, I'll do it after lunch.|弱い音を補って依頼を理解し、具体的に返す。|Could you pick it up for me after lunch?
28|何年も続けていることと最近の変化を話す。|I've played tennis for years, but lately I've been playing less often.|継続期間と最近の頻度の区別。
29|相手が「The fee is included.」と言う。何に含まれるか聞く。|What exactly is the fee included in?|具体的な不明点。
30|相手が旅行から帰った。意外だったことを尋ねる。|Was there anything that surprised you on your trip?|体験を掘り下げる。
31|楽しみにしていた予定がなくなって残念だが、仕方ないと伝える。|I'm disappointed, but I understand why it had to be canceled.|感情と事情への理解。
32|読書を習慣にしたい理由を具体的に述べる。|I'd like to read more because it helps me learn new things and unwind.|立場と理由。
33|友達が遅れる可能性はあるが確かなことは分からないと言う。|They might be running late, but I'm not sure.|推測と未確定を保つ。
34|もしもっと時間があれば別の言語も学びたいと話す。|If I had more time, I'd learn another language.|仮想条件と希望。
35|レストランを探す友人に、地元の人が通う店を紹介する。|I know a place that a lot of locals go to.|関係詞で店を特定する。
36|予約が別の日に変更されていると知らせる。|The reservation has been moved to another day.|変更された対象と状態。
37|友人のメッセージで元気が出たと伝える。|Your message made me feel better.|原因と変化した状態。
38|会場に着いた時、友人は既に帰っていたと説明する。|When I got there, my friend had already left.|過去の基準時より先の出来事。
39|新しい仕事を受けたいが、条件が明確になってから判断したいと述べる。|I'd like to take the job, but I want to know the terms before I decide.|希望、留保、条件。
40|最近印象に残った出来事を、状況・行動・感想の順で話す。|I got lost on a walk last weekend. A stranger helped me find my way, and I was really grateful.|時系列と感想。
41|自分にとって誠実さとは何か、日常の例で説明する。|To me, honesty means being open about what I can and can't promise.|抽象的な価値を行動に結び付ける。
42|親しい友人への感謝を伝え、相手の助けが心強かったと話す。|I really appreciate your support. It made me feel less alone.|感謝と感情の対象が明確か。
43|今後伸ばしたい能力とその理由を話す。|I'd like to get better at explaining my ideas because communication matters in my work.|希望と理由。断定は不要。
44|割り勘の提案をし、自分の希望を明確にする。|How about splitting the bill? I'd prefer to pay for what I ordered.|負担方法の希望と相手への提案。
45|自国の習慣について、理由は一つではないと説明する。|It's a common custom, but people follow it for different reasons.|文化全体を一つの理由に還元しない。
46|社会問題について意見があるが、根拠をもっと調べたいと述べる。|I have concerns about it, but I'd like to look at more evidence before taking a firm position.|立場と確信度を分ける。
47|相手の目標には同意するが、手段には別案があると伝える。|I agree with the goal, but I think there might be a better way to achieve it.|目標と方法への賛否を区別。
48|相手を急かす意図はなかったが、そう聞こえたかもしれないと説明する。|I didn't mean to rush you, but I can see how it sounded that way.|意図と伝わり方。
49|観光客と地域住民のそれぞれの希望を考えて提案する。|Visitors want to explore the area, while residents need peace and quiet. Clear visitor guidelines could help both groups.|両者の利益と案を説明。
50|相手が「最近優先順位が変わった」と言った。何が変化したか尋ねる。|What's become more important to you recently, and what made that change?|意図を決めつけず尋ねる。
51|会議の開始が10分遅れ、場所は同じと短く知らせる。|The meeting will start ten minutes late. Same room.|必要な二点を簡潔に伝える。
52|overwhelmed を使わず、やることが多く対応しきれない気持ちを伝える。|I've got so much to do that I don't know where to start.|意味の核を保った言い換え。
53|自立と孤立の違いを具体的な例で説明する。|Being independent means you can manage your own life, but it doesn't mean you have to do everything alone.|概念の区別と補足。
54|相手は費用より安全性を優先し、時間に余裕があると言った。要約して返す。|So safety matters more to you than the cost, and we're not in a rush, right?|優先事項と時間の条件を維持。
55|急に意見を求められた。考えがまとまっていないことを伝え、第一印象を話す。|I haven't thought it through yet, but my first impression is that it could be useful.|判断の暫定性を示しながら会話を続ける。
56|相手の反論を受けて、自分の考えを変える条件を説明する。|I'd be willing to change my mind if we had evidence that it works better in practice.|主張を固定せず判断条件を示す。
57|相手が「Well, that went smoothly.」と言ったが、直前に機械が止まった。軽く返す。|Not exactly our best day, huh? Let's see if we can fix it.|状況を踏まえ、皮肉を断定せずに反応。
58|友人に添付漏れを伝えるDMと、取引先に同じことを伝えるメールを考える。|Hey, I think you forgot the attachment. / I couldn't find the attachment. Could you please resend it?|意味は同じでも相手・書き言葉に合う語調か。
59|予約変更をしたいが追加料金は払えない。条件と代案を相談する。|I'd like to change the booking, but I can't pay an extra fee. Are there any dates I can switch to for free?|希望・制約・代替の質問。
60|相手が提案を断った。理由を確認し、選択肢を示して会話を続ける。|Is it the timing that doesn't work, or would you prefer something else? We can find another option.|相手の理由を決めつけず選択肢を示す。
`.trim().split('\n').map(line=>line.split('|'));
const freeByUnit=new Map(freeRows.map(([n,p,m,c,a])=>['u'+n,{id:'u'+n+'-production-free',prompt:p,examples:m.split(' / '),criteria:c,mode:a?'audio-first':'text',listeningText:a||''}]));
window.COURSE_PRODUCTION={forUnit(id){return byUnit.get(id)||[];},free(id){return freeByUnit.get(id);}};
})();
