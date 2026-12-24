/* ユニット01：主語・動詞・目的語と、誰に何をするか。
   例文は翻訳・会話・リスニングで共通利用。最後の場面は初回の確認用に温存する。 */
(function(){
'use strict';
const raw=[
['make-food','make + 食べ物','（食べ物・飲み物を）作る','make は作る行為。誰のためかまで言う必要はない。make breakfast / make coffee / make lunch。',[
['朝の雑談','今朝、朝食を作った。','I made breakfast this morning.','What did you do this morning?','今朝は何をしたの？'],
['友人と電話','昨日の夜はカレーを作った。','I made curry last night.','What did you have for dinner yesterday?','昨日の夕食は何を食べたの？'],
['職場の休憩','今からコーヒーを淹れるよ。',"I'm going to make some coffee.",'Are you taking a break?','休憩するの？'],
['ピクニックの準備','明日はサンドイッチを作るつもり。',"I'm going to make sandwiches tomorrow.",'What food are you bringing tomorrow?','明日は何を持ってくるの？'],
['家での食事','昨日、スープを作ったよ。','I made soup yesterday.','What did you cook yesterday?','昨日は何を作ったの？'],
]],
['make-person','make 人 物','人に何かを作ってあげる','make 人 物 とすると、作ったものの受け手まで伝わる。for 人 を使う形も自然。',[
['友人に朝食を出す','君にパンケーキを作ったよ。','I made you pancakes.','Those look good. Are they for me?','おいしそう。私の分？'],
['同僚の休憩','あなたに紅茶を淹れたよ。','I made you some tea.','Did you make tea for everyone?','みんなの分の紅茶を淹れたの？'],
['帰宅した家族','お母さんに夕食を作った。','I made Mom dinner.','What did you do for Mom today?','今日はお母さんに何をしてあげたの？'],
['体調がよくない友人','スープを作ってあげるね。',"I'll make you some soup.","I don't feel like eating much.",'あまり食べる気がしないな。'],
['友人の誕生日','友達にケーキを作った。','I made my friend a cake.','What did you do for your friend’s birthday?','友達の誕生日に何をしたの？'],
]],
['buy-for','buy 物 for 人','人のために物を買う','buy 人 物 も自然。for で受け手を後から加えられる。buy a gift / buy a ticket。',[
['旅行のお土産','妹にお土産を買った。','I bought a souvenir for my sister.','Did you get anything on your trip?','旅行先で何か買った？'],
['家でお祝い','父にプレゼントを買った。','I bought a gift for my dad.','What did you do for your dad’s birthday?','お父さんの誕生日に何をしたの？'],
['ライブの相談','君の分のチケットを買うよ。',"I'll buy a ticket for you.",'I haven’t booked my ticket yet.','まだチケットを取っていないんだ。'],
['買い物帰り','隣人に花を買った。','I bought some flowers for my neighbor.','Who are those flowers for?','その花は誰のため？'],
['友人の引っ越し','友人にランプを買った。','I bought a lamp for my friend.','What did you get your friend for the new apartment?','友人の新居に何を買ったの？'],
]],
['give-hand','give 人 a hand','人を手伝う','give someone a hand は手助けをする口語表現。物を渡す give とは意味が違う。',[
['荷物を運ぶ友人','手伝おうか？','Can I give you a hand?','These boxes are really heavy.','この箱、すごく重いんだ。'],
['同僚が困っている','同僚を手伝った。','I gave my coworker a hand.','Why did you stay late at work?','どうして仕事で遅くまで残ったの？'],
['料理の準備','ちょっと手を貸してくれる？','Could you give me a hand?','Do you need any help in the kitchen?','キッチンで何か手伝おうか？'],
['イベント設営','あとで彼らを手伝うよ。',"I'll give them a hand later.",'Who’s going to help set up the chairs?','椅子を並べるのは誰が手伝う？'],
['新居の家具','家具を組み立てるのを手伝おうか？','Can I give you a hand with the furniture?','I still need to put the furniture together.','まだ家具を組み立てないといけないんだ。'],
]],
['send','send 人 物','人に物・情報を送る','send a message / send a photo / send a link。相手と送る物の順序に注目。send 物 to 人 も可。',[
['予定を決めた後','君にリンクを送ったよ。','I sent you the link.','Where can I find the details?','詳細はどこで見られる？'],
['職場','彼女にファイルを送った。','I sent her the file.','Did you share the document with her?','彼女に資料を共有した？'],
['旅行先','家族に写真を送ったよ。','I sent my family some photos.','Have you been in touch with your family?','家族と連絡を取っている？'],
['友人と待ち合わせ','あとで君に住所を送るね。',"I'll send you the address later.",'Where should I go?','どこに行けばいい？'],
['予約後','彼に確認メールを送った。','I sent him a confirmation email.','Does he know the booking is confirmed?','彼は予約が確定したことを知っている？'],
]],
['tell','tell 人 内容','人に情報を伝える','tell someone the truth / tell someone about something。tell は聞き手を取るのが基本。',[
['予定変更','彼に新しい時間を伝えた。','I told him the new time.','Does he know what time we’re meeting now?','彼は今の集合時間を知っている？'],
['相談','彼女に本当のことを話した。','I told her the truth.','Were you honest with her?','彼女に正直に話した？'],
['職場','上司に問題のことを伝えた。','I told my boss about the problem.','Does your boss know about the issue?','上司はその問題を知っている？'],
['友人からの電話','あとですべて話すよ。',"I'll tell you everything later.",'What happened?','何があったの？'],
['家族と旅行','両親に旅行のことを話した。','I told my parents about the trip.','Have your parents heard about your plans?','ご両親は旅行の予定を聞いている？'],
]],
['say','say 言葉 to 人','言葉を口にする','say は発した言葉に焦点。人を続けるなら to。say hello / say thank you / say something。',[
['帰り際','彼女にさよならを言った。','I said goodbye to her.','Did you talk to her before you left?','帰る前に彼女と話した？'],
['お礼','彼にありがとうと言った。','I said thank you to him.','Did you thank him?','彼にお礼を言った？'],
['職場で初対面','新しい同僚に挨拶した。','I said hello to my new coworker.','Did you meet the new person?','新しく来た人に会った？'],
['話がこじれた後','何か変なことを言ったかな？','Did I say something strange?','You seemed worried after that conversation.','あの会話の後、心配そうだったね。'],
['電話','彼女は僕に何も言わなかった。',"She didn't say anything to me.",'What did she say to you?','彼女は君に何て言ったの？'],
]],
['ask','ask 人 about 物事','人に〜について尋ねる','ask 人 about 物事。ask 人 for 物 は物や助けを求める。ask a question は質問する。',[
['旅行好きの友人','彼に旅行のことを聞いた。','I asked him about his trip.','What did you talk to him about?','彼と何について話したの？'],
['職場','同僚に会議について聞いた。','I asked my coworker about the meeting.','How did you find out about the meeting?','会議についてどうやって知ったの？'],
['お店','店員にその商品のことを聞いた。','I asked the clerk about the product.','Did you get any details about it?','詳しいことを聞けた？'],
['友人と計画','彼女に予定について聞くよ。',"I'll ask her about her plans.",'Do you know if she’s free?','彼女が空いているか知ってる？'],
['趣味の話','彼に新しいギターのことを聞いた。','I asked him about his new guitar.','What did you ask him?','彼に何を聞いたの？'],
]],
['show','show 人 物','人に物・情報を見せる','show 人 物 / show 物 to 人。show someone how to do はやり方を見せる。',[
['写真を見せる','君に写真を見せるね。',"I'll show you some photos.",'What was the place like?','そこはどんな場所だった？'],
['友人宅','彼に新しい部屋を見せた。','I showed him my new room.','Did he see your new place?','彼は新しい家を見た？'],
['職場','彼女に資料を見せた。','I showed her the document.','Has she seen the document?','彼女は資料を見た？'],
['スマホの操作','やり方を見せるよ。',"I'll show you how to do it.",'I don’t know how to use this app.','このアプリの使い方が分からない。'],
['駅で道案内','旅行者に地図を見せた。','I showed the traveler a map.','How did you help the traveler?','旅行者をどうやって助けたの？'],
]],
['bring','bring 人 物','人に物を持ってくる','bring は話題の場所・相手の方へ持ってくる。take はそこから別の場所へ持っていく場合に使う。',[
['家にいる友人','君に水を持ってくるね。',"I'll bring you some water.",'I’m really thirsty.','すごく喉が渇いたんだ。'],
['職場に到着','みんなにお菓子を持ってきたよ。','I brought everyone some snacks.','What’s in that bag?','その袋に何が入っているの？'],
['レストラン','メニューを持ってきてもらえますか？','Could you bring us the menu?','Is there anything you need?','何か必要なものはありますか？'],
['公園で会う','君にブランケットを持ってくるね。',"I'll bring you a blanket.",'It might get cold later.','あとで寒くなるかも。'],
['家族が体調不良','弟に薬を持っていった。','I brought my brother his medicine.','Did you help your brother today?','今日は弟を助けたの？'],
]],
['pick-up','pick 人 up','人を迎えに行く','pick up は迎えに行く・車などで拾う。代名詞は pick me up の順。物なら「受け取る」など別の意味も。',[
['駅で待ち合わせ','駅まで迎えに行くね。',"I'll pick you up at the station.",'Can you meet me when I get there?','着いたら会える？'],
['空港へ移動','空港で彼女を迎えた。','I picked her up at the airport.','How did she get to your house?','彼女はどうやって君の家に来たの？'],
['仕事終わり','7時に迎えに来てくれる？','Could you pick me up at seven?','What time do you finish work?','何時に仕事が終わるの？'],
['友人と外出','彼を家の前で迎えに行くよ。',"I'll pick him up outside his house.",'How is he getting to the party?','彼はどうやってパーティーに来るの？'],
['家族の予定','学校へ子どもたちを迎えに行った。','I picked the kids up from school.','What did you do after work?','仕事の後は何をしたの？'],
]],
['care','take care of 人・物','世話をする・対応する','人やペットなら世話をする、問題や用事なら対応する。look after は世話の意味が中心。',[
['友人の旅行','君の猫の世話をするよ。',"I'll take care of your cat.",'Who’s going to look after my cat?','誰が私の猫の世話をするの？'],
['仕事の相談','その問題は私が対応するよ。',"I'll take care of the problem.",'Can anyone deal with this issue?','誰かこの問題に対応できる？'],
['家族と会話','週末は祖母の世話をした。','I took care of my grandmother over the weekend.','What did you do over the weekend?','週末は何をしたの？'],
['イベント前','予約は私がやるよ。',"I'll take care of the booking.",'Who’s going to make the reservation?','誰が予約するの？'],
['旅行の準備','隣人が植物の世話をしてくれる。','My neighbor will take care of my plants.','Who will water your plants while you’re away?','留守中、誰が植物に水をやるの？'],
]]
];
// 意図に合う英文を自力で作ってから、成立する別の意図との違いを確認する。
const contrast=[
['make-food','朝ごはんの話。作った事実だけを伝えたい。','朝ごはんを作った。','I made breakfast.','朝食を作った。','I made you breakfast.','君に朝食を作った。','you を加えると受け手が明確になる。事実だけを述べても冷たいわけではない。'],
['make-person','友人に飲み物を出す。相手のために作ったことも伝えたい。','君にコーヒーを淹れたよ。','I made you some coffee.','君にコーヒーを淹れたよ。','I made some coffee.','コーヒーを淹れたよ。','make 人 物 / make 物 for 人 なら受け手が分かる。'],
['buy-for','友人に土産を渡す。誰のために買ったか明示したい。','君のためにこの本を買ったよ。','I bought this book for you.','君のためにこの本を買ったよ。','I bought this book.','この本を買った。','for you は受益者を示す。買ったというだけでは受け手は不明。'],
['give-hand','荷物を持つ友人。こちらから手伝いを申し出たい。','手伝おうか？','Can I give you a hand?','手伝おうか？','Could you give me a hand?','手伝ってくれる？','I と you を逆にすると申し出から依頼に変わる。'],
['send','同僚に資料の状況を説明する。送った事実を伝えたい。','彼女に資料を送った。','I sent her the document.','彼女に資料を送った。','She sent me the document.','彼女が私に資料を送った。','文の最初に置く主語が送り手。目的語の人は受け手。'],
['tell','同僚に会議の詳細を伝えたことを強調したい。','彼に会議について話した。','I told him about the meeting.','彼に会議について話した。','I mentioned the meeting to him.','彼に会議のことに触れた。','tell about は情報を伝える。mention は話題に触れる（詳しさは文脈による）。'],
['say','友人の言葉をそのまま伝える。','彼女が「大丈夫」と言った。','She said, “It’s okay.”','彼女は「大丈夫」と言った。','She told me it was okay.','彼女は私に大丈夫だと伝えた。','say で言葉そのものを引用できる。tell は伝えた相手にも焦点を置く。'],
['ask','彼が計画をどう思っているか、質問した。何かを頼んだのではない。','彼に計画について聞いた。','I asked him about the plan.','彼に計画について聞いた。','I asked him to make a plan.','彼に計画を立てるよう頼んだ。','ask about は情報を尋ね、ask 人 to は行動を頼む。'],
['show','料理の方法を実演してほしい。説明だけでなく見せてほしい。','どうやって作るか見せてくれる？','Could you show me how to make it?','どうやって作るか見せてくれる？','Could you tell me how to make it?','どうやって作るか教えてくれる？','show は実演・視覚的な提示、tell は言葉で説明する意味合い。'],
['bring','ソファで休んでいる。台所にいる家族に、ここまで届けてほしい。','水を持ってきてくれる？','Could you bring me some water?','水を持ってきてくれる？','Could you take some water to him?','彼のところに水を持っていってくれる？','bring は話題の到着点への移動、take は別の場所への移動。'],
['pick-up','駅で待つ友人。車で迎えに行くと伝えたい。','駅まで車で迎えに行くよ。',"I'll pick you up at the station.",'駅まで迎えに行くよ。',"I'll meet you at the station.",'駅で会おう。','pick up は迎えて連れて行く含み。meet は会うだけでもよい。'],
['care','職場で問題の対応を引き受けたい。','この問題は私が対応するよ。',"I'll take care of this.",'これはこちらで対応するよ。',"I'll look into this.",'これについて調べてみるよ。','take care of は対応を引き受ける。look into は調査するところに焦点。']
];
// 別場面でも同じ使い分けを取り出すための、第2セット。
contrast.push(
['make-food','週末の雑談。何を作ったかだけ答えたい。','昨日カレーを作った。','I made curry yesterday.','昨日カレーを作った。','I made my friend curry yesterday.','昨日友人にカレーを作った。','人を加えると誰のために作ったかまで表せる。'],
['make-person','誕生日の友人。相手のために作ると申し出る。','君にケーキを作るよ。',"I'll make you a cake.",'君にケーキを作るよ。',"I'll make a cake.",'ケーキを作るよ。','受け手が明確な表現を選ぼう。'],
['buy-for','チケット売り場。友人の分も買ったと伝えたい。','君の分のチケットを買ったよ。','I bought a ticket for you.','君の分のチケットを買ったよ。','I bought a ticket.','チケットを買った。','for you または bought you a ticket で受け手を示す。'],
['give-hand','家具を組み立てている。自分が助けを頼みたい。','ちょっと手を貸してくれる？','Could you give me a hand?','ちょっと手を貸してくれる？','Can I give you a hand?','手伝おうか？','依頼と申し出は主語・目的語の役割が逆。'],
['send','友人との写真の話。友人から自分に届いたと伝える。','彼が僕に写真を送ってくれた。','He sent me a photo.','彼が僕に写真を送ってくれた。','I sent him a photo.','僕が彼に写真を送った。','送り手と受け手を区別する。'],
['tell','同僚から問い合わせ。変更内容を既に彼女に伝えたと言いたい。','彼女に変更について話した。','I told her about the change.','彼女に変更について話した。','I mentioned the change to her.','彼女に変更のことを少し話した。','mention は話題に触れる意図、tell about は情報を伝える。'],
['say','子どもの発言を直接引用したい。','彼は「お腹が空いた」と言った。','He said, “I’m hungry.”','彼は「お腹が空いた」と言った。','He told me he was hungry.','彼は僕にお腹が空いたと伝えた。','引用と聞き手への情報伝達は焦点が異なる。'],
['ask','旅行の相談。おすすめの場所について質問する。','彼女におすすめの場所について聞いた。','I asked her about places to visit.','彼女におすすめの場所について聞いた。','I asked her to visit some places.','彼女にいくつかの場所を訪れるよう頼んだ。','ask about と ask 人 to do の違いを意識。'],
['show','スマホの使い方。実際に操作して見せてもらう。','使い方を見せてくれる？','Can you show me how to use it?','使い方を見せてくれる？','Can you tell me how to use it?','使い方を教えてくれる？','show は目で確認できる形の説明に向く。'],
['bring','仕事の休憩。自分のいる部屋へ資料を持ってきてほしい。','資料をここに持ってきてくれる？','Could you bring the document here?','資料をここに持ってきてくれる？','Could you take the document upstairs?','資料を上の階に持っていってくれる？','bring here と take upstairs の方向を使い分ける。'],
['pick-up','空港。友人を車で迎える。','空港まで迎えに行くね。',"I'll pick you up at the airport.",'空港まで迎えに行くね。',"I'll meet you at the airport.",'空港で会おう。','迎えに行くのか、そこで会うだけなのかを区別。'],
['care','旅行の手配。調査だけでなく予約を引き受けたい。','予約は任せて。',"I'll take care of the booking.",'予約は任せて。',"I'll look into the booking.",'予約について調べてみる。','対応を引き受ける表現と調べる表現を使い分ける。']
);
const elaborations=[
 [['It was pretty quick.','すぐできたよ。'],['I had some vegetables left over.','野菜が余っていたんだ。'],['Would you like some?','飲む？'],['We can eat them at the park.','公園で食べられるね。'],['It turned out really well.','とてもうまくできたよ。']],
 [['I hope you like them.','気に入ってくれるといいな。'],['You looked cold.','寒そうだったから。'],['She was busy all day.','母は一日中忙しかったから。'],['You can have it later if you want.','よかったら後で食べてね。'],['We shared it with everyone.','みんなで分けて食べたよ。']],
 [['She loves things from there.','妹はそこのものが好きなんだ。'],['I think he’ll like it.','気に入ってくれると思う。'],['We can go together.','一緒に行けるね。'],['It was her birthday.','彼女の誕生日だったんだ。'],['It should fit nicely in the living room.','リビングに合いそうだね。']],
 [['Let’s carry them together.','一緒に運ぼう。'],['There was a lot to do.','やることがたくさんあったんだ。'],['I still have to chop the onions.','まだ玉ねぎを切らなきゃ。'],['I’m free after lunch.','昼食後なら空いてるよ。'],['It looks like a two-person job.','二人でやったほうがよさそうだね。']],
 [['Let me know if it doesn’t open.','開けなかったら教えてね。'],['She needed it for the meeting.','彼女は会議で必要だったんだ。'],['They really enjoyed seeing them.','みんな写真を見て喜んでくれた。'],['It’s near the station.','駅の近くだよ。'],['He should have it now.','もう届いているはずだよ。']],
 [['He said it worked for him.','その時間で大丈夫だと言っていた。'],['I didn’t want to hide anything.','何も隠したくなかったんだ。'],['We’re looking for a solution now.','今、解決策を探しているよ。'],['It’s a long story.','長い話なんだ。'],['They seemed excited for me.','両親は楽しみにしてくれているみたい。']],
 [['We’ll see each other next week.','来週また会うよ。'],['He was really helpful.','とても助かったから。'],['He seemed nice.','感じがよさそうだった。'],['I hope I didn’t upset anyone.','誰かを嫌な気持ちにさせていないといいな。'],['I’m not sure why.','理由はよく分からない。']],
 [['He had a great time.','とても楽しかったそうだよ。'],['I wanted to know the time.','時間が知りたかったんだ。'],['I was thinking of buying it.','買おうかと思っていたんだ。'],['I’d like to arrange something soon.','近いうちに予定を決めたいな。'],['It looks really nice.','すごく良さそうだよ。']],
 [['It was such a beautiful place.','本当にきれいな場所だった。'],['He really liked it.','彼はとても気に入ったよ。'],['We discussed a few changes.','いくつか変更について話した。'],['It’s easier than it looks.','見た目より簡単だよ。'],['I think it helped.','役に立ったと思う。']],
 [['Would you like it cold?','冷たいのがいい？'],['Feel free to take one.','よかったら一つ取ってね。'],['We’re ready to order.','注文できるよ。'],['We can share it.','一緒に使えるね。'],['He’s feeling a little better now.','今は少し良くなったよ。']],
 [['Text me when you arrive.','着いたら連絡してね。'],['Her flight was on time.','彼女の便は定刻通りだった。'],['I’ll wait outside.','外で待ってるよ。'],['Then we’ll head to the party together.','それから一緒にパーティーに向かうよ。'],['We went home together.','その後一緒に帰ったよ。']],
 [['Have a great trip!','旅行を楽しんできてね！'],['I’ll let you know when it’s sorted out.','解決したら知らせるよ。'],['She needed some help around the house.','家のことで少し手助けが必要だったんだ。'],['I’ll confirm the time with everyone.','みんなに時間を確認するね。'],['They know how often to water them.','水やりの頻度を知ってくれているよ。']]
];
const targets=raw.map(([id,en,ja,note,rows],i)=>({id,en,ja,note,examples:rows.map(([scene,ja,en,audio,audioJa],slot)=>({id:id+'-'+slot,target:id,slot,scene,ja,en,audio,audioJa,more:elaborations[i][slot][0],moreJa:elaborations[i][slot][1]}))}));
const byId=id=>targets.find(t=>t.id===id);
const nuances=contrast.map(([target,scene,goal,en,ja,alt,altJa,note])=>({target,scene,goal,en,ja,alt,altJa,note}));
window.LEARNING_COURSE_DATA={targets,byId,nuances};
})();
