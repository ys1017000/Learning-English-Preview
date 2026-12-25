/* 反復教材の役割別バンク。旧例文のIDとslotはそのまま残す。
   recall: [場面, 和訳, 英文, 穴に入る語句]
   listen: [場面, 英文, 和訳, 誤訳1, 誤訳2, 聞くポイント]
   fast: [場面, 和訳, 英文]
   react: [場面, 相手の英文, 相手の和訳, 回答例, 回答例の和訳]
   transfer: [場面, 伝達条件, 回答例, 和訳, 確認点, 既習表現ID(任意)]
   contrast: [場面, 意図, [英文, 和訳, 選択理由, 許容解(任意), 最適例(任意)]×3]（未指定時は先頭が正解）
   check: [初回確認用の新しい場面, 和訳, 英文]
*/
(function(){
'use strict';
const D=window.LEARNING_COURSE_DATA;
const bank={
'make-food':{
 recall:[['朝の支度','先にコーヒーを淹れるね。',"I'll make coffee first.",'make coffee'],['昼休み','普段は自分で昼食を作る。','I usually make my own lunch.','make my own lunch']],
 listen:[['週末の話','We made dinner at home.','家で夕食を作った。','家で夕食を食べた。','家で夕食を注文した。','made と had / ordered の違い。'],['電話','She makes breakfast before work.','彼女は出勤前に朝食を作る。','彼女は仕事の後で朝食を作る。','彼女は出勤前に朝食を買う。','makes と before work に注目。']],
 fast:[['食事の計画','今夜はパスタを作らない？','Why don’t we make pasta tonight?'],['休日','姉が朝食を作っている。','My sister is making breakfast.']],
 react:[['夕食の相談','The restaurants are all closed. What should we do?','レストランが全部閉まっている。どうしよう？','Let’s make something at home.','家で何か作ろう。']],
 transfer:[['外食の予定がなくなった','家で何か作る提案をし、家にある食材も伝える。','Why don’t we make an omelet? We have plenty of eggs.','オムレツを作らない？ 卵がたくさんあるよ。','提案と具体的な食材が伝わるか。'],['休日の朝','普段は買うが今日は家で飲み物を用意すると説明し、相手にも聞く。','I usually buy coffee, but today I’ll make it at home. Do you want some?','普段はコーヒーを買うけど、今日は家で淹れるよ。飲む？','普段と今日の違い、相手への質問。']],
 check:[['友人との昼食','昨日は家でピザを作った。','We made pizza at home yesterday.']],
 contrast:[
 ['友人と夜ごはんの話','夕食を用意したのは自分だと伝える。',['I made dinner.','夕食を作った。','make は調理・準備したこと。'],['I had dinner.','夕食を食べた。','have は食べたこと。'],['I got dinner.','夕食を手に入れた。','買ったり用意したりして入手したこと。']],
 ['仕事の休憩中','飲み物を自分で用意するつもりだと話す。',["I'm going to make some tea.","紅茶を淹れるつもり。","make は用意する。"],["I'm going to get some tea.","紅茶を手に入れてくるつもり。","get は入手。作るかは不明。"],["I'm going to have some tea.","紅茶を飲むつもり。","have は飲むこと。"]]
 ]},
'make-person':{
 recall:[['友達の来訪','君に昼食を作っておいたよ。','I made you lunch.','made you lunch'],['家族の朝','毎朝、弟にお弁当を作るんだ。','I make my brother lunch every morning.','make my brother lunch']],
 listen:[['家族の会話','Dad made us sandwiches.','父が私たちにサンドイッチを作ってくれた。','私たちが父にサンドイッチを作ってあげた。','父が私たちとサンドイッチを作った。','Dad が作り手、us が受け手。'],['友人を招く','I can make you a snack.','君に何か軽いものを作ってあげられるよ。','君は私に軽食を作れるよ。','君と一緒に軽食を作れるよ。','I と you の役割。']],
 fast:[['帰宅した相手','何か温かいものを作ってあげようか？','Shall I make you something warm?'],['家族','姉が私にケーキを作ってくれた。','My sister made me a cake.']],
 react:[['寒い日に来客','I’m freezing! Is there anything hot to drink?','寒くて凍えそう！何か温かい飲み物はある？','I can make you some hot chocolate.','ココアを作ってあげられるよ。']],
 transfer:[['友人が疲れて訪ねてきた','相手のために簡単な食事を作ると申し出て、無理に食べなくていいと伝える。','I can make you a bowl of rice. You don’t have to eat it right away.','ご飯を用意できるよ。すぐに食べなくても大丈夫。','受け手への申し出と配慮。'],['来客前の相談','友人のために飲み物を作ったことと、どこに置いたかを説明する。','I made you a cup of cocoa. It’s on the kitchen table.','君にココアを淹れたよ。台所のテーブルにあるよ。','誰のためか、場所が伝わるか。']],
 check:[['夕食後','祖父が私たちにお茶を淹れてくれた。','My grandpa made us some tea.']],
 contrast:[
 ['友人が家に来たので、友人のために作ったサンドイッチを出す。','君のためにサンドイッチを作ったよ、と伝える。',['I made you a sandwich.','君にサンドイッチを作ったよ。','人を先に置く日常的な語順。受け手は you。',true],['I made a sandwich for you.','君のためにサンドイッチを作ったよ。','for you は誰のためかを表す。この場面ではどちらも自然で、大きなニュアンスの差はない。',true],['I made a sandwich with you.','君とサンドイッチを作ったよ。','with you は一緒に作った相手。この場面では意図と異なる。',false]],
 ['友人を自宅に招く','友人自身に飲み物を用意すると約束する。',["I'll make you a smoothie.","君にスムージーを作るね。","人＋物の語順。"],["I'll make a smoothie with you.","君とスムージーを作るよ。","共同作業になる。"],["I'll make myself a smoothie.","自分にスムージーを作るよ。","myself は自分が受け手。"]]
 ]},
'buy-for':{
 recall:[['旅の準備','友達に切符を買ってあげた。','I bought a ticket for my friend.','for my friend'],['お祝い','母に何か特別なものを買いたい。','I want to buy something special for Mom.','for Mom']],
 listen:[['買い物の話','He bought a book for his son.','彼は息子に本を買った。','息子が彼に本を買った。','彼は息子と本を買った。','for his son は受け手。'],['休憩','I bought lunch for everyone.','みんなの分の昼食を買った。','みんなと昼食を買った。','みんなから昼食を買った。','for / with / from の受け手・同行者・相手。']],
 fast:[['友達の誕生日','彼女に花を買わない？','Why don’t we buy some flowers for her?'],['映画館','私の分のチケットは買ってくれた？','Did you buy a ticket for me?']],
 react:[['友人と買い物','My brother loves puzzles, but I don’t know what to get him.','弟はパズルが好きだけど、何をあげたらいいか分からないんだ。','You could buy a puzzle book for him.','パズルの本を買ってあげてもいいね。']],
 transfer:[['プレゼント選び','誰へのプレゼントかと、相手が喜びそうな理由を伝える。','I’m going to buy a scarf for my aunt. She loves bright colors.','おばにスカーフを買うつもり。明るい色が大好きなんだ。','受け手と好みの理由。'],['イベントの申し込み','友人の分もチケットを買ったと知らせ、お金は後でいいと伝える。','I bought an extra ticket for you. You can pay me back later.','君の分もチケットを買ったよ。お金は後でいいよ。','受け手、追加の安心材料。']],
 check:[['旅行先','祖母にマグカップを買った。','I bought a mug for my grandma.']],
 contrast:[
 ['友人への贈り物','自分が友達への贈り物として選んだことを明示する。',['I bought a scarf for her.','彼女にスカーフを買った。','for は受益者。'],['I bought a scarf with her.','彼女とスカーフを買った。','with は同行。'],['I bought a scarf from her.','彼女からスカーフを買った。','from は売り手。']],
 ['お店で友人の分を頼まれた','自分が相手の分を買うと伝える。',["I'll buy one for you.","君の分も一つ買うね。","for you は相手が受益者。"],["I'll buy one with you.","君と一緒に一つ買うね。","一緒に買う意味。"],["I'll buy one from you.","君から一つ買うね。","相手から購入する。"]]
 ]},
'give-hand':{
 recall:[['引っ越し','少し手を貸してくれる？','Could you give me a hand for a minute?','give me a hand'],['職場','彼を手伝ってあげて。','Please give him a hand.','give him a hand']],
 listen:[['作業中','Can you give her a hand?','彼女を手伝ってくれる？','彼女は君を手伝える？','君を手伝おうか？','you が手伝う、her が受け手。'],['買い物','I’ll give you a hand with those bags.','その袋を運ぶのを手伝うよ。','その袋を君に渡すよ。','その袋を運ぶのを手伝ってくれる？','give a hand with と I’ll の申し出。']],
 fast:[['片付け','片付けを手伝ってきたよ。','I gave them a hand with the cleanup.'],['作業前','後で私たちを手伝える？','Can you give us a hand later?']],
 react:[['壊れた自転車','I can’t get this wheel off.','この車輪が外れないんだ。','Let me give you a hand with that.','それ、手を貸すよ。']],
 transfer:[['友人が忙しそう','具体的な手助けを申し出て、自分ができる時間も伝える。','I can give you a hand with the boxes after work. Does six work for you?','仕事の後で箱を運ぶのを手伝えるよ。6時で大丈夫？','手助けの内容と時間。'],['一人で準備中','相手に短時間の手助けをお願いし、何をしてほしいか伝える。','Could you give me a hand? I just need someone to hold this door open.','手を貸してくれる？ このドアを開けておいてほしいだけなんだ。','自然な依頼と具体的な内容。']],
 check:[['イベント終了後','片付けを手伝おうか？','Can I give you a hand with the cleanup?']],
 contrast:[
 ['一人で棚を動かせない','相手に手助けを頼む。',['Could you give me a hand with this shelf?','この棚を動かすのを手伝ってくれる？','give me a hand は依頼。'],['Could I give you a hand with this shelf?','この棚を動かすのを手伝おうか？','こちらからの申し出。'],['Could you hand me this shelf?','この棚を私に渡してくれる？','hand は物を手渡す動詞。']],
 ['友人が荷物を運んでいる','自分から手助けを申し出る。',['Let me give you a hand.','手を貸すよ。','こちらから手伝う。'],['Let me know if you need a hand.','手が必要なら教えて。','必要になったら知らせてという申し出。'],['Give me a hand, please.','手を貸して。','自分への手助けの依頼。']]
 ]},
'send':{
 recall:[['予約','予約の確認書を送ってくれる？','Can you send me the confirmation?','send me the confirmation'],['仕事','彼に新しい予定を送ったよ。','I sent him the new schedule.','sent him the new schedule']],
 listen:[['会議後','She sent us the notes yesterday.','昨日、彼女が私たちにメモを送ってくれた。','昨日、私たちが彼女にメモを送った。','今日、彼女が私たちにメモを送ってくれる。','She が送り手、us が受け手、yesterday。'],['待ち合わせ','Could you send the address to me?','私に住所を送ってくれる？','私が君に住所を送ろうか？','住所を教えてあげようか？','Could you と to me。']],
 fast:[['明日の計画','後でその写真を送るね。','I’ll send you the photo later.'],['情報共有','もう彼らに招待状を送った？','Have you sent them the invitations yet?']],
 react:[['旅行を予約した友人','I can’t find the booking details. Do you have them?','予約の詳細が見つからない。持ってる？','Yes, I’ll send you the confirmation now.','うん、今確認書を送るね。']],
 transfer:[['仕事の資料を求められた','ファイルを送る約束と、確認してほしい内容を伝える。','I’ll send you the spreadsheet this afternoon. Could you check the last column?','午後に表を送るね。最後の列を確認してくれる？','送付の約束と依頼。'],['友人に写真をシェア','送付済みと伝え、届いていなければ連絡してほしいと付け足す。','I sent you the pictures last night. Let me know if you didn’t get them.','昨晩写真を送ったよ。届かなかったら教えて。','いつ、誰に、届かない場合の対応。']],
 check:[['お店への問い合わせ','店員さんが、くわしい内容をメールで送ってくれた。','The clerk sent me an email with the details.']],
 contrast:[
 ['資料の受け渡しを説明','こちらから相手へメールを送信したことを明示。',['I sent her the email.','彼女にメールを送った。','I が送り手。'],['She sent me the email.','彼女が私にメールを送った。','送り手と受け手が逆。'],['I got the email from her.','彼女からメールを受け取った。','自分は受け手。']],
 ['同僚に住所を頼む','こちらに住所を送ってほしい。',['Could you send me your address?','住所を送ってくれる？','me が受信者。'],['Could I send you my address?','私の住所を送ってもいい？','送り手が自分。'],['Could you show me your address?','住所を見せてくれる？','送付は含まない。']]
 ]},
'tell':{
 recall:[['予定の共有','みんなに変更のことを伝えて。','Please tell everyone about the change.','tell everyone about'],['相談','何が起きたか話してくれる？','Can you tell me what happened?','tell me']],
 listen:[['職場','I told her about the delay.','彼女に、遅れのことを伝えた。','彼女から、遅れのことを聞いた。','彼女に遅れるよう頼んだ。','told her about は情報伝達。'],['友人へ','He told me to wait outside.','彼は私に外で待つよう言った。','私は彼に外で待つよう言った。','彼は私が外で待っていたと話した。','tell 人 to do は指示。']],
 fast:[['相談','本当のことを彼らに伝えるべきだよ。','You should tell them the truth.'],['予定変更','彼女にはまだ新しい場所を伝えていない。','I haven’t told her the new location yet.']],
 react:[['仕事でトラブル','Does your manager know what happened?','上司は何が起きたか知っている？','Not yet. I’ll tell her about it this afternoon.','まだ。午後に彼女にそのことを話すよ。']],
 transfer:[['友人との予定が変わった','変更を誰に伝えるかと、まだ伝えていない理由を話す。','I need to tell Sam about the change. I haven’t had a chance to call yet.','サムに変更のことを話さないと。まだ電話する機会がなかったんだ。','相手と理由。'],['大切な相談','本当の気持ちを伝えたいと切り出し、相手の考えも聞く。','I want to tell you how I really feel. What do you think about all this?','本当の気持ちを伝えたい。このことについてどう思う？','情報や気持ちを伝える意図と相手への質問。']],
 check:[['翌日の予定','彼に集合場所を伝えてくれる？','Could you tell him where we’re meeting?']],
 contrast:[
 ['同僚に変更連絡','内容を伝達したことを強調する。',['I told her about the new deadline.','新しい締切のことを彼女に伝えた。','tell は情報を届ける。'],['I mentioned the new deadline to her.','彼女に新しい締切のことを少し話した。','mention は話題への言及。'],['I asked her about the new deadline.','彼女に新しい締切について聞いた。','ask は質問。']],
 ['友人が理由を聞く','遅れた事情を詳しく知りたい。',['Can you tell me why you were late?','遅れた理由を教えてくれる？','tell 人＋情報。'],['Can you tell me to be on time?','時間を守るよう私に言ってくれる？','tell 人 to は指示。'],['Can you ask me why I was late?','私が遅れた理由を質問してくれる？','自分への質問を依頼。']]
 ]},
'say':{
 recall:[['知人と別れる','みんなにおやすみって言って。','Say goodnight to everyone.','Say goodnight'],['会話の振り返り','何かおかしいこと言った？','Did I say anything weird?','say anything weird']],
 listen:[['会議の後','She said something about the budget.','彼女は予算について何か言った。','彼女が予算を尋ねた。','彼女が予算について何も言わなかった。','something about と anything / nothing。'],['会話','He didn’t say that to me.','彼はそのことを私には言わなかった。','私はそのことを彼には言わなかった。','彼は私にそう言った。','didn’t、to me に注意。']],
 fast:[['伝言','彼らによろしく伝えてね。','Say hi to them for me.'],['意見交換','そういうことが言いたかったんじゃないんだ。','That’s not what I was trying to say.']],
 react:[['友人が聞き落とした','What did the cashier say?','店員は何て言ってた？','She said we can pay at the counter.','カウンターで払えるって言ってた。']],
 transfer:[['会話で誤解された','言ったことが誤解されたと感じ、伝えたかったことを説明する。','I said it was difficult, not impossible. I meant we might need more time.','難しいと言ったんだ。無理という意味じゃない。もっと時間がいるかもってこと。','言った言葉と意図を区別。'],['友人の報告を聞く','相手が言った言葉を引用し、自分がどう感じたかを話す。','She said, “Take your time.” That made me feel better.','彼女は「ゆっくりでいいよ」と言った。それで気が楽になった。','引用と自分の感想。']],
 check:[['聞き違い','彼は何と言った？','What did he say?']],
 contrast:[
 ['友だちに「彼、何て答えたの？」と聞かれた。','問題ないという彼の返事を伝える。',['He said, “No problem.”','彼は「問題ないよ」と言った。','say は、言った言葉をそのまま伝えられる。',true],['He told me it wasn’t a problem.','彼は、問題ないと言っていたよ。','tell 人 で、中身を伝える。この場面ではどちらも自然。',true],['He asked if there was a problem.','彼は、問題があるか聞いた。','ask if は「〜かどうか聞く」。返事ではなく質問になる。',false]],
 ['相手がぽつりと言った一言が、よく聞き取れなかった。','聞き取れなかった言葉を、もう一度言ってもらう。',['Sorry, what did you say?','ごめん、何て言ったの？','say は口にした言葉。Sorry を付けると、やわらかく聞き返せる。',true],['Sorry, could you say that again?','ごめん、もう一度言ってくれる？','もう一度言ってほしいと頼む形。これも自然。',true],['Sorry, what do you mean?','ごめん、どういう意味？','mean は意味や意図。言葉は聞こえたが、意味が分からないとき。',false]]
 ]},
'ask':{
 recall:[['友人との会話','彼女に新しい仕事のことを聞いた。','I asked her about her new job.','asked her about'],['学校','先生に試験のことを聞こう。','Let’s ask the teacher about the exam.','ask the teacher about']],
 listen:[['駅','I asked him about the bus.','彼にバスのことを尋ねた。','彼にバスを頼んだ。','彼にバスに乗るよう頼んだ。','ask about は情報、ask for / ask to は依頼。'],['店','She asked me for advice.','彼女は私に助言を求めた。','彼女は私に助言について質問した。','私は彼女に助言を求めた。','for advice と主語に注目。']],
 fast:[['趣味','彼にバンドのことを聞いてみたら？','Why don’t you ask him about his band?'],['出張','彼らにホテルのことを聞いた？','Did you ask them about the hotel?']],
 react:[['旅行計画','Do you know whether the museum is open on Mondays?','その美術館が月曜に開いているか知ってる？','I’m not sure. I’ll ask someone at the hotel about it.','分からないな。ホテルの人に聞いてみるよ。']],
 transfer:[['友人の新しい仕事','仕事のことを質問して、相手が話しやすいように一つ具体的な質問もする。','Can I ask you about your new job? What do you enjoy most about it?','新しい仕事のことを聞いてもいい？ 一番楽しいのは何？','質問への許可と具体的な質問。'],['同僚が詳しい','友人に旅行先を聞いたが、まだホテルの情報が必要だと説明する。','I asked a friend about places to visit, but I still need to find a hotel.','友達に観光地のことは聞いたけど、まだホテルを探さなきゃ。','得た情報と不足する情報。']],
 check:[['習い事の話','彼にレッスンについて聞いてみるよ。','I’ll ask him about the lessons.']],
 contrast:[
 ['友人のおすすめを知りたい','おすすめの店の情報を尋ねる。',['I asked her about the restaurant.','彼女にその店のことを聞いた。','about は話題・情報。'],['I asked her for a table.','彼女に席を用意してほしいと頼んだ。','for は求めるもの。'],['I asked her to book a table.','彼女に席の予約を頼んだ。','to do は行動を頼む。']],
 ['仕事のことで迷って、くわしい彼に相談した。','アドバイスを求めたと伝える。',['I asked him for some advice.','彼に助言を求めた。','ask 人 for は「〜を求める」。advice に s は付けない。',true],['I asked him what I should do.','どうすればいいか、彼に聞いた。','ask 人 what 〜 で、相談の中身を言う形。これも自然。',true],['I asked him about his job.','彼に、彼の仕事のことを聞いた。','ask 人 about は話題。助言がほしいとは伝わらない。',false]]
 ]},
'show':{
 recall:[['スマホ','その写真を見せてくれる？','Could you show me that picture?','show me'],['道案内','彼に、地図で駅への行き方を教えた。','I showed him how to get to the station.','showed him how']],
 listen:[['職場','He showed her the results.','彼は彼女に結果を見せた。','彼女は彼に結果を見せた。','彼は彼女と結果を見た。','show は視覚的に示す。'],['料理','Could you show me how to chop this?','これの切り方を見せてくれる？','これの切り方を私が見せようか？','これを切ってくれる？','show me how はやり方の提示。']],
 fast:[['新しい趣味','今度、ギターの弾き方を見せるよ。','I’ll show you how to play the guitar sometime.'],['友人宅','彼らに庭を見せた。','We showed them the garden.']],
 react:[['駅の券売機','I’m not sure which button to press.','どのボタンを押せばいいか分からない。','I’ll show you which one to press.','どれを押すか見せるよ。']],
 transfer:[['アプリの使い方を聞かれた','自分が実演すると申し出て、相手にも試してもらう。','Let me show you how it works. Then you can try it yourself.','どう動くか見せるね。そのあと自分で試してみて。','実演の申し出、次の行動。'],['友達と写真を見る','写真を見せると提案し、どんな場所か一言説明する。','I’ll show you the pictures from the hike. The view from the top was amazing.','ハイキングの写真を見せるよ。頂上からの景色が最高だったよ。','提示と具体的な感想。']],
 check:[['新しい料理','彼女は私にソースの作り方を見せてくれた。','She showed me how to make the sauce.']],
 contrast:[
 ['動作を直接確認したい','機械の使い方を実演してほしい。',['Could you show me how it works?','動かし方を見せてくれる？','実演や視覚に焦点。'],['Could you tell me how it works?','仕組みを教えてくれる？','言葉による説明でもよい。'],['Could you do it for me?','代わりにやってくれる？','自分が覚えるのではなく相手に依頼。']],
 ['地図を開いて道を案内する','実際に地図を見せたい。',['Let me show you on the map.','地図で示すね。','視覚的に示す。'],['Let me tell you where it is.','どこにあるか教えるね。','言葉で伝える。'],['Let me take you there.','そこに連れていくよ。','現地へ同行する。']]
 ]},
'bring':{
 recall:[['家で待つ相手','毛布を持ってきてくれる？','Could you bring me a blanket?','bring me'],['集まり','みんなに飲み物を持ってきた。','I brought everyone some drinks.','brought everyone']],
 listen:[['家での会話','Can you bring me my phone?','私の携帯を持ってきてくれる？','私の携帯を持っていってくれる？','君の携帯をここに持ってきてくれる？','bring me と my phone に注目。'],['訪問の予定','I’ll bring some cookies to your place.','君の家にクッキーを持っていくね。','君の家からクッキーを持ち帰るね。','君が私の家にクッキーを持ってくるね。','話題の到着点 your place へ。']],
 fast:[['職場','彼が私に傘を持ってきてくれた。','He brought me an umbrella.'],['友人と集まる','明日、カードゲーム持ってきてくれる？','Can you bring a card game tomorrow?']],
 react:[['外での集まり','We forgot to get cups for the drinks.','飲み物用のコップを用意し忘れた。','I can bring some from home.','家から持っていけるよ。']],
 transfer:[['ピクニックの準備','必要な物を持っていくと申し出て、ほかに必要なものを聞く。','I’ll bring some paper plates. Is there anything else we need?','紙皿を持っていくよ。他に必要なものはある？','到着点への持参と追加質問。'],['職場の同僚を助ける','必要な書類を持ってきたと伝え、置き場所を説明する。','I brought you the forms. I’ve left them on your desk.','書類を持ってきたよ。机に置いておいたよ。','受け手・物・置き場所。']],
 check:[['家の中','私にタオルを持ってきてくれる？','Could you bring me a towel?']],
 contrast:[
 ['自宅に人を招く','自分がいる場所へ飲み物を持参してほしい。',['Can you bring some juice here?','ここにジュースを持ってきてくれる？','bring は話題の到着点へ。'],['Can you take some juice there?','そこへジュースを持っていってくれる？','take はここから別の場所へ。'],['Can you get some juice?','ジュースを用意してくれる？','get は入手に焦点。']],
 ['友人が帰るところ','この荷物を別の場所へ持っていくよう頼む。',['Could you take this bag to the car?','この袋を車に持っていってくれる？','ここから車へ運ぶ。'],['Could you bring this bag back here?','この袋をここに持ち帰ってくれる？','話題の到着点がここ。'],['Could you pick up this bag?','この袋を拾う／受け取ってくれる？','移動先は指定していない。']]
 ]},
'pick-up':{
 recall:[['旅行','駅まで私たちを迎えに来てくれる？','Can you pick us up at the station?','pick us up'],['学校帰り','午後に娘を迎えに行かないと。','I need to pick my daughter up this afternoon.','pick my daughter up']],
 listen:[['予定調整','She’ll pick me up around noon.','彼女が昼ごろ私を迎えに来る。','私が昼ごろ彼女を迎えに行く。','彼女が昼ごろ私を車で送り届ける。','She が迎えに行く、around noon。'],['電話','I picked him up before lunch.','昼食の前に彼を迎えに行った。','昼食の後に彼を迎えに行った。','昼食の前に彼が私を迎えに来た。','before と I / him に注目。']],
 fast:[['夜の外出','帰りに私を迎えに来てもらえる？','Could you pick me up on your way home?'],['旅行','彼らをホテルまで迎えに行った。','We picked them up at the hotel.']],
 react:[['友達が到着','My train gets in at eight, but there’s no bus after that.','電車は8時に着くけど、その後バスがないんだ。','No worries. I can pick you up at eight.','大丈夫。8時に迎えに行けるよ。']],
 transfer:[['友人が初めて街に来る','車で迎えに行くことを伝え、待っていてほしい場所を具体的に知らせる。','I’ll pick you up outside the library. Wait by the main entrance.','図書館の外まで迎えに行くよ。正面入口のそばで待ってて。','迎えと具体的な待ち場所。'],['予定が変わった','今日は迎えに行けなくなったと伝え、代わりの案を出す。','Sorry, I can’t pick you up tonight. Could we meet at the restaurant instead?','ごめん、今夜迎えに行けない。代わりにレストランで会える？','できなくなったことと代案。']],
 check:[['休日','駅に着いたら迎えに行くね。','I’ll pick you up when you get to the station.']],
 contrast:[
 ['友人が荷物を持って到着','車で迎えて一緒に移動すると明示する。',['I can pick you up outside the hotel.','ホテルの外まで迎えに行けるよ。','迎えて移動する。'],['I can meet you outside the hotel.','ホテルの外で会えるよ。','会うこと、移動は不明。'],['I can drop you off outside the hotel.','ホテルの外まで送れるよ。','送り届ける。']],
 ['家族を、駅まで車で送っているところ。','送って、そこで降ろすと伝える。',["I'll drop you off at the entrance.","入口で降ろすね。","drop 人 off は、送って降ろすこと。",true],["I'll let you out at the entrance.","入口で降ろすね。","let 人 out は「（車から）降ろす」。これも自然。",true],["I'll pick you up at the entrance.","入口まで迎えに行くね。","pick 人 up は迎えに行くこと。あとで迎えに来る約束になる。",false]]
 ]},
'care':{
 recall:[['ペットの世話','旅行中は犬の世話をしてくれる？','Could you take care of the dog while I’m away?','take care of'],['仕事','その予約なら、もうしておいたよ。','I took care of the reservation.','took care of']],
 listen:[['職場','I’ll take care of the emails.','メールの対応は私がするよ。','メールについて調べるよ。','メールの対応を君に頼むよ。','take care of は引き受ける。'],['家族','He took care of the kids all day.','彼は一日中子どもたちの世話をした。','彼は一日中子どもたちを心配した。','子どもたちが一日中彼の世話をした。','took care of と all day。']],
 fast:[['会議の準備','会場の手配は誰が担当する？','Who’s going to take care of the venue?'],['旅行','友達が犬の世話をしてくれる。','A friend will take care of my dog.']],
 react:[['食事の会計','Should we split the bill?','割り勘にしようか？','I’ll take care of the bill this time.','今回は私が払うよ。']],
 transfer:[['友人が忙しい','自分が一つの用事を引き受け、相手には別のことを任せる。','I’ll take care of the tickets. Could you check what time the concert starts?','チケットは任せて。コンサートの開始時間を確認してくれる？','役割分担が明確か。'],['仕事の問題','すぐ対応できない理由と、対応する予定を伝える。','I’m in a meeting right now, but I’ll take care of it as soon as I’m free.','今は会議中だけど、手が空いたらすぐに対応するよ。','理由と対応の見通し。']],
 check:[['友人との旅行','ホテルの手配は彼女がしてくれた。','She took care of the hotel booking.']],
 contrast:[
 ['自分が会場の予約を引き受ける','調べるだけでなく予約する責任を負う。',["I'll take care of the reservation.","予約は任せて。","引き受ける。"],["I'll look into the reservation.","予約について調べてみる。","調べる段階。"],["I'll check the reservation.","予約を確認するよ。","確認に焦点。"]],
 ['疲れている友人に言葉をかける','自分自身を大切にしてねと伝える。',['Take care of yourself.','自分のことを大切にしてね。','自分自身の世話・健康。'],['I’ll take care of you.','私が君の世話をするよ。','自分が相手を世話する。'],['I care about you.','君を大事に思っているよ。','気持ちや関心。']]
 ]}
};
/* ユニット02は横断出題の検証用。残りのユニットは教材品質を確認してから拡充する。 */
const second=[
 {id:'be-ready',en:'be ready for / to',ja:'準備ができている',note:'ready は形容詞なので be と組み合わせる。for ＋名詞、to ＋動詞。get ready は準備する過程。',base:[['出発前','出発する準備ができたよ。','I’m ready to go.'],['会議前','彼女は会議の準備ができている。','She’s ready for the meeting.'],['食事の前','注文する準備はできた？','Are you ready to order?']],bank:{
 recall:[['出張の支度','旅行の準備はできた？','Are you ready for the trip?','ready for'],['移動','まだ出発する準備ができていない。','I’m not ready to leave yet.','ready to']],
 listen:[['会社','We’re ready to start now.','今、始める準備ができている。','今、始める準備をしているところだ。','今、始めたところだ。','ready は準備ができている状態。'],['準備中','She’s getting ready for the party.','彼女はパーティーの準備をしている。','彼女はパーティーの準備ができている。','彼女はパーティーから帰ってきている。','getting ready は過程。']],
 fast:[['予定','まだ準備できてないの？','Aren’t you ready yet?'],['会議','5分で準備できるよ。','I’ll be ready in five minutes.']],
 react:[['ハイキング','Can we leave now, or do you need a minute?','もう出発できる？ それとも少し時間が必要？','I’m ready. Let’s go.','準備できたよ。行こう。']],
 transfer:[['出発前のやり取り','準備ができたと伝え、駅で相手を迎えると申し出る。','I’m ready to leave. I can pick you up at the station.','出発する準備ができたよ。駅まで迎えに行けるよ。','状態と迎えの申し出。','pick-up'],['仕事の準備','発表の準備がまだできていないと伝え、必要な時間を相談する。','I’m not quite ready for the presentation. Could I have another ten minutes?','まだ発表の準備ができきっていないんだ。あと10分もらえる？','状態と追加時間の相談。']],
 check:[['外出前','彼らは今すぐ出発する準備ができている。','They’re ready to leave right now.']],
 contrast:[['外出の直前','準備がすでにできた。',['I’m ready to go.','出発する準備ができている。','状態。'],['I’m getting ready to go.','出発する準備中。','過程。'],['I’m on my way.','向かっている途中。','移動中。']],['試験を控えて','準備はまだ途中だと伝える。',['I’m getting ready for the exam.','試験の準備をしている。','過程。'],['I’m ready for the exam.','試験の準備ができている。','状態。'],['I took the exam.','試験を受けた。','過去の行動。']]
 ]}},
 {id:'be-late',en:'be late / run late',ja:'遅れている・遅れそう',note:'be late は時刻に遅れている状態。run late は予定より進行が遅れている。leave late は出発が遅い。',base:[['待ち合わせ','遅れてごめん。','Sorry I’m late.'],['友人に連絡','少し遅れそう。','I’m running a bit late.'],['家族','今日は出発が遅かった。','We left late today.']],bank:{
 recall:[['仕事','会議に遅れそうなんだ。','I’m running late for the meeting.','running late'],['学校','彼は今日も遅刻した。','He was late again today.','was late']],
 listen:[['電話','I might be a little late.','少し遅れるかもしれない。','少し早く着くかもしれない。','すでに少し遅れて着いた。','might は可能性、be late は遅れ。'],['出張','Our train is running ten minutes late.','電車が10分遅れている。','電車は10分前に出発した。','電車は10分後に発車する。','running late の遅延。']],
 fast:[['同僚への連絡','遅れないと思うよ。','I don’t think I’ll be late.'],['待ち合わせ','また遅れそうだね。','Looks like we’re running late again.']],
 react:[['友人からの連絡','We’ve already ordered. Are you close?','もう注文したよ。近くまで来てる？','Sorry, I’m running late. I’ll be there in ten minutes.','ごめん、遅れてる。10分で着くよ。']],
 transfer:[['待ち合わせに遅れそう','遅れると知らせ、後で新しい到着時刻を送ると伝える。','I’m running a bit late. I’ll send you my arrival time in a minute.','少し遅れそう。すぐ到着時刻を送るね。','状況と次の連絡。','send'],['職場','遅れそうな理由を伝え、先に始めていいと伝える。','I’m going to be a few minutes late because of traffic. Please start without me.','渋滞で数分遅れそう。先に始めててください。','理由と配慮。']],
 check:[['友だちに電話','少し遅れているけど、もうすぐ着くよ。','I’m running a little late, but I’m almost there.']],
 contrast:[['約束の時刻が迫る','まだ途中で、到着が遅れそう。',['I’m running late.','遅れそう。','予定に対して遅れた進行。'],['I left late.','出発が遅かった。','出発時刻だけ。'],['I’m taking my time.','ゆっくりやっている。','意図的に時間をかける。']],['電車が来ない','電車が予定より遅れている。',['The train is running late.','電車が遅れている。','現在の遅延。'],['The train left late.','電車が遅れて出発した。','発車時刻。'],['I missed the train.','電車に乗り遅れた。','自分が乗れなかった。']]
 ]}},
 {id:'be-worried',en:'be worried about / worry about',ja:'〜を心配している',note:'be worried about は心配している状態。worry about は心配するという行為や習慣。be concerned about はやや改まった懸念にも。',base:[['試験前','試験のことが心配だ。','I’m worried about the exam.'],['友人','彼は天気を心配している。','He worries about the weather.'],['家族','私のことは心配しなくていいよ。','Don’t worry about me.']],bank:{
 recall:[['仕事','締切が心配だ。','I’m worried about the deadline.','worried about'],['友人','そんなに失敗を心配しないで。','Don’t worry so much about making mistakes.','worry so much about']],
 listen:[['電話','I’m a little worried about her.','彼女のことが少し心配だ。','彼女は私のことが少し心配だ。','彼女に少し腹が立っている。','worried about her の対象。'],['旅行','You don’t need to worry about the tickets.','チケットのことは心配しなくていい。','チケットのことを心配したほうがいい。','チケットは取れないので心配だ。','don’t need to は必要がない。']],
 fast:[['会議','彼らはその変更を心配している？','Are they worried about the change?'],['体調','これ以上心配しないで。','Don’t worry about it anymore.']],
 react:[['同僚の相談','The client hasn’t replied yet. How do you feel about that?','顧客からまだ返信がない。どう思う？','I’m a bit worried about the delay.','遅れが少し心配だね。']],
 transfer:[['友人と旅行の相談','旅程が心配と伝え、友人に予定を尋ねる。','I’m a little worried about the timing. Can I ask you about your plans?','時間が少し心配。予定について聞いてもいい？','心配の対象と具体的な質問。','ask'],['友人が不安そう','自分も以前に不安だったと共感し、何が心配か聞く。','I was worried about starting a new job too. What are you most worried about?','私も新しい仕事を始めるのが心配だったよ。一番何が心配？','共感と相手への質問。']],
 check:[['予約確認','彼女は予約のことを心配している。','She’s worried about the booking.']],
 contrast:[['友人に寄り添う','相手の健康が気がかり。',['I’m worried about you.','君のことが心配。','気がかり。'],['I’m upset with you.','君に腹を立てている。','不満。'],['I’m worried about what you said.','君が言ったことが心配。','心配の対象は発言。']],['仕事の報告','遅延への懸念を落ち着いて伝える。',['I’m concerned about the delay.','遅延が懸念されます。','やや改まった懸念。'],['I’m annoyed about the delay.','遅延にいら立っている。','感情的な不満。'],['I’m confused about the delay.','遅延の事情がよく分からない。','理解できない状態。']]
 ]}},
 {id:'work-on',en:'work on / work in',ja:'取り組む／〜の分野で働く',note:'work on は取り組む対象。work in は業界・場所。be working on は進行中の作業。',base:[['自己紹介','IT業界で働いている。','I work in IT.'],['近況','新しい曲に取り組んでいる。','I’m working on a new song.'],['職場','彼女は病院で働いている。','She works in a hospital.']],bank:{
 recall:[['家での作業','今は報告書を作っているところ。','I’m working on the report now.','working on'],['仕事の話','彼は金融業界で働いている。','He works in finance.','works in']],
 listen:[['趣味','She’s working on her pronunciation.','彼女は発音の改善に取り組んでいる。','彼女は発音を教える職場で働いている。','彼女は発音がもう完璧だ。','work on は対象への取り組み。'],['初対面','I work in education.','教育分野で働いている。','教育に関する一つの課題に取り組んでいる。','教育機関で勉強している。','work in は分野。']],
 fast:[['職場','一緒にこの問題に取り組める？','Can we work on this together?'],['近況','最近、自分の英語に取り組んでいる。','I’m working on my English these days.']],
 react:[['友人の質問','What have you been up to lately?','最近何してるの？','I’m working on a small project at home.','家で小さなプロジェクトに取り組んでいるよ。']],
 transfer:[['同僚が仕事を尋ねる','資料に取り組んでいると答え、完成したら見せると伝える。','I’m working on the presentation. I can show you the slides when they’re ready.','発表に取り組んでいるよ。準備できたらスライドを見せるね。','取り組む対象と提示の約束。','show'],['趣味の会話','最近取り組んでいることと、なぜ始めたのかを話す。','I’m working on my cooking skills because I want to make more meals at home.','家で料理する機会を増やしたいから料理の腕を磨いている。','対象と動機。']],
 check:[['仕事の近況','彼らは新しい計画に取り組んでいる。','They’re working on a new plan.']],
 contrast:[['初対面で職業を説明','業界を知らせる。',['I work in design.','デザイン分野で働いている。','work in は分野。'],['I’m working on a design.','デザイン案に取り組んでいる。','具体的な対象。'],['I work with designers.','デザイナーと仕事をする。','一緒に働く人。']],['趣味で改善中','英語の発音を磨いている。',['I’m working on my accent.','発音を磨いている。','取り組みの対象。'],['I’m working with an accent coach.','発音のコーチと取り組んでいる。','一緒に働く人。'],['I’m working in a language school.','語学学校で働いている。','職場。']]
 ]}},
 {id:'feel-like',en:'feel like + 名詞 / -ing',ja:'〜したい気分・〜の気分',note:'feel like に名詞や -ing を続けると今の気分。want to は希望一般にも。feel は状態を述べることもある。',base:[['休日','散歩したい気分。','I feel like going for a walk.'],['食事','今日はピザの気分だ。','I feel like pizza today.'],['体調','ちょっと疲れを感じる。','I feel a bit tired.']],bank:{
 recall:[['夜','今夜は出かけたい気分じゃない。','I don’t feel like going out tonight.','feel like'],['カフェ','何か冷たいものが飲みたい気分。','I feel like having something cold.','feel like having']],
 listen:[['休日','I feel like staying in tonight.','今夜は家で過ごしたい気分。','今夜は外出したい気分。','今夜は家にいなければならない。','feel like は気分、stay in は家にいる。'],['友人の話','She doesn’t feel like talking right now.','彼女は今は話したい気分ではない。','彼女は今すぐ話したい。','彼女は話すことができない。','doesn’t feel like は気分であり能力ではない。']],
 fast:[['食事前','今日は何を食べたい気分？','What do you feel like eating today?'],['休日','もう少し歩きたい気分なんだ。','I feel like walking a bit more.']],
 react:[['友人から誘い','Do you want to go to a crowded bar tonight?','今夜は混んでるバーに行かない？','I don’t really feel like going out. How about a quiet night at home?','あまり出かけたい気分じゃないんだ。家でゆっくりするのはどう？']],
 transfer:[['友人が泊まりに来た','自分は料理したい気分だと伝え、相手のために何か作ると申し出る。','I feel like cooking tonight. I can make you some pasta if you like.','今夜は料理したい気分。よければパスタを作ってあげるよ。','気分と受け手への申し出。','make-person'],['友人からの誘い','今は活動する気分ではないと柔らかく断り、別の日を提案する。','I don’t really feel like hiking today. Could we go next weekend instead?','今日はあまりハイキングの気分じゃないんだ。代わりに来週末に行かない？','気分と代案。']],
 check:[['雨の朝','今日は家でのんびりしたい気分。','I feel like taking it easy at home today.']],
 contrast:[['友人から昼食の誘い','今の気分として軽く伝える。',['I feel like having noodles.','麺類を食べたい気分。','その時の気分。'],['I like noodles.','麺類が好き。','一般的な好み。'],['I need to have lunch.','昼食を食べなきゃ。','必要性。']],['予定を相談','今日は外に出る気分ではないと柔らかく言う。',['I don’t really feel like going out.','あまり出かけたい気分じゃない。','今の気分。'],['I can’t go out.','外出できない。','都合・能力などで不可能。'],['I don’t like going out.','外出が好きではない。','一般的な好み。']]
 ]}},
 {id:'have-time',en:'have time for / to',ja:'〜の時間がある',note:'have time は一般動詞 have。for ＋名詞、to ＋動詞。be free は予定が空いている状態。make time は時間を作る。',base:[['友人に連絡','今少し時間ある？','Do you have a minute?'],['週末','散歩する時間はあるよ。','I have time to go for a walk.'],['昼休み','お昼の時間がない。','I don’t have time for lunch.']],bank:{
 recall:[['仕事','今は話す時間がない。','I don’t have time to talk right now.','have time to'],['休日','週末は趣味の時間がある。','I have time for my hobbies on weekends.','have time for']],
 listen:[['コーヒー','Do you have time for a quick coffee?','さっとコーヒーを飲む時間はある？','コーヒーを淹れるのが速い？','すぐコーヒーを持ってきてくれる？','have time for は時間の余裕。'],['スケジュール','I made time to see my friends.','友達に会う時間を作った。','友達に会う時間が自然に空いていた。','友達に会う時間がなかった。','made time は意識的に時間を作る。']],
 fast:[['電話','後で話す時間ある？','Do you have time to talk later?'],['仕事','今日は昼食の時間を作れるよ。','I can make time for lunch today.']],
 react:[['同僚から相談','Can we go over this together before the meeting?','会議前にこれを一緒に確認できる？','Sure, I have a few minutes now.','うん、今少し時間あるよ。']],
 transfer:[['知人が引っ越しを準備中','夕方は時間があると伝え、手伝うと申し出る。','I have some time this evening. I can give you a hand with the move.','今夜は少し時間があるよ。引っ越しを手伝えるよ。','時間の余裕と手助け。','give-hand'],['忙しい友人との予定','今週は時間がないことと、来週なら会えると伝える。','I don’t have much time this week, but I’m free next Thursday.','今週はあまり時間がないけど、来週の木曜は空いてるよ。','時間の制約と代案。']],
 check:[['移動前','朝食を取る時間がまだあるよ。','We still have time for breakfast.']],
 contrast:[['会話をお願いする','今、少し時間が取れるか聞く。',['Do you have a minute?','今、少し時間ある？','短時間の余裕。'],['Are you free this weekend?','週末は空いてる？','特定の予定の空き。'],['Can you make time next week?','来週時間を作ってくれる？','調整して時間を確保する依頼。']],['忙しくても友人に会う','意識して時間を確保する。',['I’ll make time for you.','君のために時間を作るよ。','意識的に確保。'],['I have time for you now.','今なら君に使える時間があるよ。','現在の空き。'],['I’m free for now.','今のところ空いてるよ。','予定が空いている。']]
 ]}}
];
const units=[{id:'u01',title:'基本の語順・日常で使う12表現',goal:'誰が誰に何をするか、自然な語順で伝える。',targets:D.targets.slice()}, {id:'u02',title:'be動詞と一般動詞',goal:'状態・行動・気分・時間の余裕を区別して会話に使う（横断練習の検証用）。',targets:[]}];
const norm=s=>s.replace(/[’‘]/g,"'").toLowerCase().replace(/[.!?。]/g,'').trim().replace(/\s+/g,' ');
const examples=(t,base,b)=>{
 const add=(role,p)=>{const slot=t.examples.length; t.examples.push({id:t.id+'-'+slot,target:t.id,slot,role,...p});return slot;};
 if(base)for(const [scene,ja,en] of base)add('base',{scene,ja,en});
 for(const [scene,ja,en,gap] of b.recall)add('recall',{scene,ja,en,gap});
 for(const [scene,en,ja,wrong1,wrong2,tip] of b.listen)add('listen',{scene,en,ja,distractors:[wrong1,wrong2],tip});
 for(const [scene,ja,en] of b.fast)add('fast',{scene,ja,en});
 for(const [scene,audio,audioJa,en,ja] of [...b.react,responseMore[t.id]])add('react',{scene,audio,audioJa,en,ja});
 for(const [scene,goal,en,ja,tip,related] of b.transfer)add('transfer',{scene,goal,en,ja,tip,related});
 for(const [scene,ja,en] of b.check)add('check',{scene,ja,en});
};
// 返答課題には別の相手発話を必ず複数用意する。
const responseMore={
 'make-food':['休日の昼','There’s leftover rice in the fridge. What shall we have for lunch?','冷蔵庫に残りご飯があるよ。お昼は何にする？','We could make some fried rice.','チャーハンを作ってもいいね。'],
 'make-person':['友人の誕生日','I’m trying not to eat too much sugar.','砂糖をあまり食べないようにしているんだ。','I can make you a fruit salad instead.','代わりにフルーツサラダを作ってあげられるよ。'],
 'buy-for':['友人の引っ越し','She doesn’t have any plants in her new place yet.','彼女の新居にはまだ植物がないんだ。','Let’s buy a plant for her.','彼女に植物を買ってあげよう。'],
 'give-hand':['家の掃除','I need to move this table, but it’s too heavy.','このテーブルを動かしたいけど重すぎるんだ。','I’ll give you a hand moving it.','動かすのを手伝うよ。'],
 'send':['友人の旅行','I’d love to see where you stayed.','どこに泊まったか見たいな。','I’ll send you a few pictures of the place.','その場所の写真を何枚か送るよ。'],
 'tell':['友人の計画変更','Do the others know we’re meeting at a different café?','ほかのみんなは別のカフェで会うことを知ってる？','I’ll tell them about the change.','変更のことをみんなに伝えるね。'],
 'say':['仕事の会話','How did your team react when you announced the news?','知らせたとき、チームはどんな反応だった？','One of them said, “That’s great news!”','一人が「それはいい知らせだね！」と言ったよ。'],
 'ask':['授業の後','How did you find out when the next class is?','次の授業がいつか、どうやって知ったの？','I asked another student about the schedule.','ほかの生徒に時間割のことを聞いたよ。'],
 'show':['趣味','What does your new painting look like?','新しい絵はどんな感じ？','I can show you a photo of it.','写真を見せられるよ。'],
 'bring':['持ち寄りの会','We have plenty of food, but no ice.','食べ物は十分あるけど氷がないんだ。','I’ll bring some ice when I come over.','そっちに行くとき氷を持っていくよ。'],
 'pick-up':['家族の電話','The last bus just left. How am I going to get home?','最終バスが出ちゃった。どうやって帰ろう？','I can pick you up if you tell me where you are.','どこにいるか教えてくれたら迎えに行けるよ。'],
 'care':['友人との予約','We still need someone to book the room.','まだ誰かが部屋を予約しないとね。','I can take care of that today.','今日は私がそれをやれるよ。'],
 'be-ready':['職場の打ち合わせ','Everyone is here. Shall we begin?','みんな揃ったね。始めようか？','I’m ready when you are.','そちらが準備できたらいつでも始められるよ。'],
 'be-late':['友人からメッセージ','The show starts in ten minutes. Where are you?','あと10分で始まるよ。今どこ？','I’m running late, so go in without me.','遅れそうだから、先に入ってて。'],
 'be-worried':['友達と話す','You seem distracted today. Is something wrong?','今日は上の空みたいだね。何かあった？','I’m worried about my interview tomorrow.','明日の面接が心配なんだ。'],
 'work-on':['オンラインの会話','Why are you still at your computer?','なんでまだパソコンの前にいるの？','I’m working on a proposal for tomorrow.','明日の提案書に取り組んでいるんだ。'],
 'feel-like':['友人とのランチ','Are you in the mood for something spicy?','辛いものが食べたい気分？','Not really. I feel like having something light.','あまり。何か軽いものが食べたい気分。'],
 'have-time':['友達から電話','Do you want to catch up now?','今、少し近況を話さない？','I have time for a quick chat.','少し話す時間ならあるよ。']
};
const contrasts=[];
const extraCombined=[
 ['待ち合わせの準備','支度ができたら迎えに行くと知らせ、時間を確認する。','I’ll be ready in ten minutes. Shall I pick you up at your place?','10分で準備できるよ。家まで迎えに行こうか？','準備の見通し・迎えの申し出。','pick-up'],
 ['友人に遅刻を連絡する','到着が遅れそうだと説明し、集合場所を送るよう頼む。','I’m going to be late. Could you send me the new meeting point?','遅れそうなんだ。新しい集合場所を送ってくれる？','遅れの説明と情報の依頼。','send'],
 ['共同作業で不安がある','時間配分が心配だと伝え、同僚に詳しい予定を聞く。','I’m worried about how much time we have. I’ll ask the manager about the schedule.','どれだけ時間があるか心配だ。上司に予定について聞いてみるよ。','懸念と情報の確認。','ask'],
 ['友人が趣味の近況を尋ねる','取り組んでいる曲を紹介し、一部を見せると提案する。','I’m working on a new guitar piece. Let me show you the intro.','新しいギター曲に取り組んでいるよ。イントロを見せるね。','取り組む対象と提示。','show'],
 ['友人と朝ごはん','温かいものが食べたい気分と伝え、相手の分も何か用意すると話す。','I feel like having some porridge. I can make you a bowl too.','おかゆを食べたい気分。君の分も作れるよ。','気分と誰のためか。','make-person'],
 ['時間の空いた休日','午後なら少し時間があると伝え、相手の庭仕事を手伝うと申し出る。','I have some free time this afternoon. Do you need a hand in the garden?','午後は少し時間があるよ。庭仕事を手伝おうか？','時間の余裕と手助けの申し出。','give-hand']
];
const extraTransfer=[
 ['友人と出かける準備','まだ準備が終わっていないと伝え、あとどのくらいかかるかを話す。','I’m not ready yet. Give me another five minutes and I’ll be right down.','まだ準備できてない。あと5分で下に行くよ。','準備の状態と見通し。'],
 ['職場へ向かっている','遅れていると伝え、相手への影響を減らす行動を提案する。','I’m running late, so could someone else take the first call?','遅れそうなので、誰か最初の電話に出てもらえる？','遅れと対応の提案。'],
 ['友人の引っ越しを聞く','心配している点と、応援していることを伝える。','I’m a little worried about the cost, but I hope it all works out for you.','費用が少し心配だけど、うまくいくといいね。','心配の対象と応援。'],
 ['職場の雑談','今の作業と、どこが難しいかを説明する。','I’m working on a new design. Getting the colors right is tricky.','新しいデザインに取り組んでいるよ。色をうまく合わせるのが難しい。','作業対象と具体的な難しさ。'],
 ['友人と休日の過ごし方を相談','今の気分を説明し、相手の希望も尋ねる。','I feel like spending the afternoon outside. What would you like to do?','午後は外で過ごしたい気分。君は何をしたい？','気分と相手への質問。'],
 ['同僚が相談したいと言う','今は時間がないと伝え、話せる時間を提案する。','I don’t have time right now. Can we talk after lunch?','今は時間がないんだ。昼食の後に話せる？','時間の制約と具体的な代案。']
];

function install(t,b,base){
 examples(t,base,b);
 b.contrast.forEach(([scene,goal,...options],slot)=>contrasts.push({target:t.id,slot,scene,goal,options:options.map(([en,ja,note,accepted,best],i)=>({id:i,en,ja,note,correct:accepted??i===0,...(best===true&&accepted!==false?{best:true}:{})}))}));
}
for(const t of units[0].targets){t.unit='u01';install(t,bank[t.id]);}
for(const [i,row] of second.entries()){
 row.bank.transfer.push(extraTransfer[i],extraCombined[i]);
 const t={id:row.id,en:row.en,ja:row.ja,note:row.note,unit:'u02',examples:[]};
 units[1].targets.push(t);D.targets.push(t);install(t,row.bank,row.base);

}
const secondNuance=[
['be-ready','友人が迎えに来る直前','あと少しで準備できると話す。','I’m almost ready.','もう少しで準備できるよ。','I’m ready.','準備できたよ。','almost は完了間近。'],
['be-ready','仕事で新しい挑戦を任された','心の準備ができたと伝える。','I’m ready for a new challenge.','新しい挑戦への準備ができている。','I’m getting ready for it.','その準備中なんだ。','ready は状態、getting ready は準備過程。'],
['be-late','会議前に知らせる','まだ会場へ向かっているが遅れそうだと話す。','I’m running a little behind.','少し予定より遅れてる。','I’m late.','遅刻している。','running behind は予定に対して遅れている。'],
['be-late','遅刻して到着した','到着した時点で遅れを謝る。','Sorry I’m so late.','すごく遅れてごめん。','Sorry I left late.','出発が遅くてごめん。','到着時点の状態と出発の遅さ。'],
['be-worried','友人がまだ帰宅していない','相手に起きたことが心配と伝える。','I’ve been worried about you.','ずっと君のことが心配だったよ。','I’ve been thinking about you.','ずっと君のことを考えていたよ。','worried は心配、thinking は考えているだけ。'],
['be-worried','仕事でスケジュールが厳しい','落ち着いて業務上の懸念を伝える。','I’m concerned about the timeline.','日程に懸念があります。','I’m nervous about the presentation.','発表に緊張している。','concerned は懸念、nervous は緊張。'],
['work-on','仲間との雑談','個人の課題に取り組んでいると伝える。','I’m working on my fitness.','体力づくりに取り組んでいる。','I work in the fitness industry.','フィットネス業界で働いている。','on は対象、in は業界。'],
['work-on','職場で自己紹介する','どんな人たちと働くのかを話す。','I work with a team of engineers.','エンジニアのチームと働いている。','I work on engineering projects.','技術系のプロジェクトに取り組んでいる。','with は協働する人、on は対象。'],
['feel-like','休日の朝','今の気分として何か甘いものが食べたいと伝える。','I feel like having something sweet.','何か甘いものが食べたい気分。','I love sweet things.','甘いものが大好き。','今の気分と一般的な好み。'],
['feel-like','久しぶりに友人と会う','今は少し一人になりたい気分と伝える。','I feel like having some time to myself.','少し一人の時間がほしい気分。','I need some time to myself.','一人の時間が必要。','feel like は気分、need は必要性を強く示す。'],
['have-time','友人が相談したいと言う','今少しなら話を聞けると伝える。','I’ve got a few minutes to talk.','話す時間が数分あるよ。','I can make time later.','後で時間を作れるよ。','今の余裕と後から確保する時間。'],
['have-time','仕事で予定がいっぱい','時間を調整して会うつもりだと伝える。','I’ll try to make some time this week.','今週なんとか時間を作ってみるよ。','I’ve got some free time this week.','今週は少し自由な時間がある。','調整する意図とすでにある余裕。']
];
// 旧版の申し出／依頼は同じ一文の繰り返しになっていたため、意図は維持して場面と文を変更。
const giveNuances=D.nuances.filter(q=>q.target==='give-hand');
Object.assign(giveNuances[0],{scene:'友人が本をたくさん運んでいる。こちらから手助けを申し出る。',goal:'本を運ぶのを手伝おうか？',en:'Can I give you a hand with those books?',ja:'その本を運ぶのを手伝おうか？',alt:'Could you give me a hand with these books?',altJa:'この本を運ぶのを手伝ってくれる？'});
Object.assign(giveNuances[1],{scene:'夕食の片付け中。自分が少し助けを求めたい。',goal:'皿を片付けるのを少し手伝ってくれる？',en:'Could you give me a hand with the dishes?',ja:'皿を片付けるのを少し手伝ってくれる？',alt:'I can give you a hand with the dishes.',altJa:'皿を片付けるのを手伝えるよ。'});
D.nuances.push(...secondNuance.map(([target,scene,goal,en,ja,alt,altJa,note])=>({target,scene,goal,en,ja,alt,altJa,note})));
D.units=units;D.unit=id=>units.find(u=>u.id===id)||units[0];
D.contrasts=contrasts;D.normalise=norm;
// p42: 01の比較は同じ語彙・近い意図で判断できるように修正。
// 既存の比較slotと例文slotは維持。複数の自然な表現には無理に優劣を付けない。
const compare=(target,slot,scene,goal,options)=>{
 const q=contrasts.find(x=>x.target===target&&x.slot===slot);
 Object.assign(q,{scene,goal,options:options.map(([en,ja,note,correct,best],id)=>({id,en,ja,note,correct,...(best===true&&correct?{best:true}:{})}))});
};
compare('make-food',0,'友人と夕食の話。自分で材料を加熱して料理した。','夕食を自分で作ったことを伝える。',[
 ['I made dinner.','夕食を作った。','make は準備・作成全般。料理した場合にも自然。',true],
 ['I cooked dinner.','夕食を料理した。','cook は加熱して料理すること。この場面ではどちらも自然。',true],
 ['I got dinner.','夕食を手に入れた。','get は買う・調達することも含み、調理したとは限らない。',false]]);
compare('make-food',1,'休憩中。茶葉とお湯があり、自分で紅茶を淹れる。','紅茶を淹れると伝える。',[
 ["I'll make some tea.",'紅茶を淹れるね。','make tea は日常的な言い方。',true],
 ["I'll brew some tea.",'紅茶を淹れるね。','brew は抽出する行為を具体的に表す。',true],
 ["I'll get some tea.",'紅茶を用意してくるね。','get は調達する意味で、淹れることは明示しない。',false]]);
compare('make-person',1,'友だちが、テーブルのケーキを見て「これ、どうしたの？」と聞いた。','ケーキを it で言い、相手のために作ったと伝える。',[
 ["I made it for you.",'あなたのために作ったんだ。','物が it のときは make it for 人 が基本。受け手は後ろに置く。',true],
 ["I made you it.",'（この語順はふつう使わない）','物が it のとき、make 人 物 の形はふつう避ける。it を先に言う。',false],
 ["I made it with you.",'あなたと一緒に作った。','with は一緒に作った人。だれのためかは伝わらない。',false]]);
compare('buy-for',0,'友達に贈るため、自分でスカーフを買った。','彼女への贈り物として買ったことを伝える。',[
 ['I bought a scarf for her.','彼女にスカーフを買った。','for は誰のためか。',true],
 ['I bought her a scarf.','彼女にスカーフを買った。','人＋物も自然。この場面ではほぼ同じ。',true],
 ['I bought a scarf with her.','彼女とスカーフを買った。','with は同行者であり、贈り先とは限らない。',false]]);
compare('buy-for',1,'友人はお金を後で払うと言っている。あなたが友人の分も購入する。','相手の分を買う、と伝える。',[
 ["I'll buy one for you.",'君の分も一つ買うね。','one のように物が短い場合も自然。',true],
 ["I'll get one for you.",'君の分も一つ用意するね。','買い物の場面なら get も購入の意味で自然。',true],
 ["I'll buy one with you.",'君と一緒に一つ買うね。','相手と共同で買う意図。',false]]);
compare('give-hand',0,'棚を動かしたいが、一人では重い。友人に頼む。','自分を手伝ってもらえるよう頼む。',[
 ['Could you give me a hand with this shelf?','この棚のことで手を貸してくれる？','give me a hand は口語的な依頼。',true],
 ['Could you help me move this shelf?','この棚を動かすのを手伝ってくれる？','help 人 (to) 動詞。具体的な行動を示せる。',true],
 ['Could I give you a hand with this shelf?','この棚のことで君を手伝ってもいい？','I が手伝う側。申し出になり、意図が逆。',false]]);
compare('give-hand',1,'友人が重い荷物を運んでいる。自分はすぐ手伝える。','今、自分から手助けを申し出る。',[
 ['Let me give you a hand.','手を貸すよ。','give a hand は日常的な申し出。',true],
 ['Let me help you with those bags.','その荷物を運ぶのを手伝うよ。','help 人 with 物事も自然。',true],
 ['Let me know if you need a hand.','手が必要だったら教えてね。','支援の意思はあるが、今すぐ手伝うと言ってはいない。',false]]);
compare('send',0,'同僚に、メールはもう送信したと報告する。','彼女にそのメールを送ったと伝える。',[
 ['I sent her the email.','彼女にメールを送った。','人＋物。受信者を先に言う。',true],
 ['I sent the email to her.','彼女にメールを送った。','to は到達先。ほぼ同じ意味で自然。',true],
 ['I forwarded her email.','彼女のメールを転送した。','forward は受け取ったものを転送する。her email は彼女のメール。',false]]);
compare('send',1,'電話で住所を聞いたが、文字で受け取りたい。','相手に住所を送ってもらう。',[
 ['Could you send me your address?','住所を送ってくれる？','you が送る人、me が受信者。',true],
 ['Could you send your address to me?','住所を私に送ってくれる？','to me も受信者で、意図は同じ。',true],
 ['Could you tell me your address?','住所を教えてくれる？','tell は情報を得る依頼だが、文字で送るとは限らない。',false]]);
compare('tell',0,'締切が変わったので、同僚に忘れず新日時を知らせた。','新しい締切を知らせたことを明確に伝える。',[
 ['I told her about the new deadline.','新しい締切のことを彼女に伝えた。','tell は情報を伝達する。',true],
 ['I let her know about the new deadline.','新しい締切のことを彼女に知らせた。','let 人 know は相手に知ってもらう、自然な通知表現。',true],
 ['I mentioned the new deadline to her.','彼女に新しい締切のことを話題に出した。','mention は言及。十分に伝えたかは明示しない。',false]]);
compare('tell',1,'友人が、めずらしく大きく遅れて着いた。何があったのか知りたい。','遅れた理由を教えてほしいと尋ねる。',[
 ['Can you tell me why you were late?','遅れた理由を教えてくれる？','why の後ろは「主語＋動詞」の順。言い方によっては責めて聞こえるので、心配なときは Did something happen? も自然。',true],
 ['Can you explain why you were late?','遅れた理由を説明してくれる？','explain は理由の説明を求める。口調によっては説明責任を求める感じにもなる。',true],
 ["Can you let me know if you'll be late?",'遅れそうなら知らせてくれる？','これから遅れるときの連絡を頼む言い方。もう遅れた理由は聞いていない。',false]]);
compare('ask',0,'最近ある店に行った友人。料理や雰囲気を聞いた。予約は頼んでいない。','その店について情報を尋ねたと伝える。',[
 ['I asked her about the restaurant.','彼女にその店について聞いた。','about は質問の話題。',true],
 ['I asked her for a restaurant recommendation.','彼女におすすめの店を教えてもらうよう頼んだ。','for は求める情報・物。特定の店の感想とは異なる。',false],
 ['I asked her to book a table.','彼女に席の予約を頼んだ。','ask 人 to は行動の依頼。',false]]);
compare('show',0,'使ったことのない機械がある。相手に実際に操作して見せてほしい。','言葉だけでなく実演を頼む。',[
 ['Could you show me how it works?','動く仕組みを見せてくれる？','show は実演・視覚的提示を含みやすい。',true],
 ['Could you tell me how it works?','仕組みを教えてくれる？','tell は情報を言葉で伝えても成立し、実演までは明示しない。',false],
 ['Could you explain how it works?','仕組みを説明してくれる？','explain は理解できるよう説明する。実演は必須でない。',false]]);
compare('show',1,'道を聞かれ、スマホの地図を開いて指で道順を示す。','これから行き方を案内すると伝える。',[
 ['Let me show you how to get there.','そこへの行き方を見せるね。','show は見せて示す。画面を見せる場面に、いちばん合う。',true,true],
 ['Let me tell you how to get there.','そこへの行き方を教えるね。','tell は言葉で伝える言い方。地図を見せながらでも自然。',true],
 ['Let me look up how to get there.','そこへの行き方を調べるね。','look up は調べる。もう地図は出ているので、この場面には合わない。',false]]);
compare('bring',0,'自分の家でパーティーをする。家で準備をしながら、来る友人に電話で頼む。','自分のいる所まで、ジュースを持ってきてもらう。',[
 ['Can you bring some juice to the party?','パーティーにジュースを持ってきてくれる？','bring は話し手・聞き手や話題の到着点への移動。',true],
 ['Can you take some juice to the party?','パーティーにジュースを持っていってくれる？','take は、話し手のいる所ではない場所へ運ぶとき。自分が家で待っているこの場面には合わない。ほかの人の家のパーティーに持っていってもらうなら自然。',false],
 ['Can you get some juice for the party?','パーティー用にジュースを用意してくれる？','get は入手・調達。会場への持参は明示しない。',false]]);
compare('bring',1,'自宅で留守番するあなた。外出する友人に、玄関の荷物を車へ運ぶよう頼む。','荷物を車まで運んでもらうように頼む。',[
 ['Could you take this bag to the car?','この荷物を車に持っていってくれる？','今いる場所を出発点として運ぶ。',true,true],
 ['Could you bring this bag to the car?','この荷物を車に持ってきてくれる？','車を到着点と見る言い方。これも自然。自分も車へ行くときに、特に合う。',true],
 ['Could you get this bag from the car?','車からこの荷物を取ってきてくれる？','from は起点。移動方向が逆。',false]]);
compare('pick-up',0,'ホテルに到着した友人。車で迎えて一緒に移動する。','待ち合わせ場所へ車で迎えに行くと伝える。',[
 ['I can pick you up outside the hotel.','ホテルの外まで迎えに行けるよ。','pick up は迎えて車などで移動する。',true],
 ['I can collect you from the hotel.','ホテルまで迎えに行けるよ。','collect は特にイギリス英語で人を迎える意味でも自然。',true],
 ['I can meet you outside the hotel.','ホテルの外で会えるよ。','meet は会うこと。車で迎えるとは限らない。',false]]);
compare('care',0,'会場の予約がまだ済んでいない。自分が予約手続きを引き受ける。','予約を任せて、と伝える。',[
 ["I'll take care of the reservation.",'予約は任せて。','take care of は必要な対応を引き受ける。',true],
 ["I'll handle the reservation.",'予約は私が対応するよ。','handle は処理・対応する。これも自然。',true],
 ["I'll look into the reservation.",'予約について調べるよ。','look into は調査。手続き完了まで引き受けるとは限らない。',false]]);
compare('care',1,'疲れている友人と別れ際に話す。相手自身の健康を気遣う。','自分のことを大切にしてね、と伝える。',[
 ['Take care of yourself.','自分を大切にしてね。','take care of は世話・健康に気を配る。',true],
 ['Look after yourself.','体に気をつけてね。','look after も世話をする意味で自然。',true],
 ['I care about you.','君を大切に思っているよ。','care about は気持ち・関心。相手に自分を大切にするよう促す意味ではない。',false]]);
const relatedTips={
 'wait by':'wait by は目印のすぐそば。wait at は待ち合わせ地点、wait for は待つ相手・物、wait outside は外で待つ。',
 'pick 人 up ＋ wait by':'pick 人 up は迎える。wait by は目印のすぐそば、wait at は地点、wait for は待つ相手、wait outside は外で待つ。',
 'collect 人':'collect 人 は特にイギリス英語で迎えに行くこと。pick 人 up も自然。',
 'give 人 a ride':'車などに乗せて移動する。pick 人 up は迎えに行くことまで表す。',
 'help 人 do':'help 人 (to) do は to の有無どちらも可能。help 人 with 物事も使える。',
 'brew tea':'brew は「お湯で抽出する」こと。ふだんは make some tea で十分。Shall I 〜? はイギリスでよく使う申し出で、Do you want me to 〜? も自然。',
 'bring anything':'Shall I 〜? はイギリスでよく使う。Should I bring anything? / Can I bring anything? も自然。',
 'bring 物（今いる所へ）':'今いる所へ持ってくるのを忘れた、なので bring。家を出るときの見方なら take も使う。',
 'tell 人 when':"when you're leaving は「いつ出るか」。Tell me when you leave. は「出るときに知らせて」の意味になりやすい。",
 'mean to say':"didn't mean to say は「言うつもりはなかった」。言いたいことがちがって伝わったときは、That's not what I meant.",
 'assist 人 with':'assist は help より改まった案内・業務などでよく使う。',
 'let 人 know if':'let 人 know は知らせる。if のあとは「〜なら」。「〜かどうか」を知らせて、の意味になることもある（Let me know if you can come.）。'
};
const qualityNotes={
 'make-food':'make は調理・準備全般（make coffee / make a sandwich）。cook は火を通す調理、brew はお茶やコーヒーの抽出。get は入手、have は食べる・飲むこと。make dinner と cook dinner は料理した場合どちらも自然。',
 'make-person':'make 人 物 / make 物 for 人 はどちらも自然。for は誰のためか。物が it の場合は make it for you が一般的。with は一緒に作る相手。受け手を示さない make breakfast も使える。',
 'buy-for':'buy 人 物 / buy 物 for 人 はほぼ同義。for はだれのためか、from は買った店や相手、with はいっしょに買った人。get 人 物 も買い物の文脈で自然だが、get は購入以外の入手も含む。',
 'give-hand':'give 人 a hand / lend 人 a hand は口語の手助け。help 人 (to) do / help 人 with 物事は、どんな場面でも使いやすい。assist は業務・案内などでやや改まる。Can I help you? は申し出、Can you help me? は依頼。',
 'send':'send 人 物 / send 物 to 人 はどちらも自然。to は届く先、for は誰のためか。物が it なら send it to me が一般的。send a message / link / reminder / package。forward は届いたものの転送。',
 'tell':'tell 人 内容 / tell 人 about ＋話題 / tell 人 to do（指示）/ tell 人 what / how 〜（情報）。let 人 know は知らせる、mention は少し言及する、explain は理解できるよう説明する。tell のあとは why you were late の順（were you にしない）。',
 'say':'say は発した言葉に焦点（say hello to 人 / say that ...）。tell は聞き手への情報伝達。explain は理解できるよう説明する。explain it to me が一般的で explain me it とはしない。',
 'ask':'ask 人 about 話題、ask 人 for 欲しいもの、ask 人 to do 頼む行動、ask 人 if / what 〜 知りたい内容。Can I ask you...? は自分が尋ねる許可、Can you ask her...? は相手への依頼。ask のあとは where she lives の順（does she live にしない）。',
 'show':'show 人 物 / show 物 to 人 は自然。show 人 how/what/where/which ... to do はやり方等を示す。show 人 how/where/what 主語＋動詞も使える。tell は言葉による伝達、explain は理解できる説明。必ずしも排他的でない。',
 'bring':'bring は話し手・聞き手や話題の到着点へ運ぶ視点、take は出発点から別の場所へ。行き先が同じでも視点で変わる。get は入手、bring back は持ち帰る、take back は戻す。',
 'pick-up':'pick 人 up は迎える・拾う・受け取る。人が代名詞なら pick me up。collect 人 は特に英で迎える意味。give 人 a ride は車に乗せる（迎えに行く意味は必須でない）。drop 人 off は降ろす。',
 'care':'take care of は世話・対処、look after は人や動物の世話、handle は処理・対応、deal with は問題や状況への対処。care about は大切に思う、care for は世話をする意味でも使う。'
};
for(const t of units[0].targets)t.note=qualityNotes[t.id];
// 短文の関連練習。mainの初回チェック等には混ぜず、追加slotとして保存IDを維持。
// [場面, 和訳, 英文, 今回の語句, 旧型ID(任意)]
const relatedBank={
 'make-food':[
 ['朝','コーヒーを淹れてくれる？','Could you make some coffee?','make coffee'],
 ['帰宅','夕食はまだ作っていない。',"I haven't made dinner yet.",'make dinner'],
 ['昼食','何か簡単なものを作ろう。',"Let's make something simple.",'make something simple'],
 ['料理','今日はスープを作っているんだ。',"I'm making soup today.",'make soup'],
 ['休日','彼はよく自分でパンを焼く。','He often makes his own bread.','make bread'],
 ['休憩','緑茶を淹れようか？','Shall I brew some green tea?','brew tea'],
 ['夕食','今日は誰が料理するの？',"Who's cooking dinner tonight?",'cook dinner'],
 ['朝食','朝はたいてい卵料理を作る。','I usually make eggs for breakfast.','make eggs']],
 'make-person':[
 ['家族','父にコーヒーを淹れた。','I made Dad some coffee.','make 人 coffee'],
 ['友人','君に何を作ろうか？','What can I make you?','make 人 what'],
 ['体調','彼女に温かい飲み物を作ろう。',"Let's make her a hot drink.",'make 人 a drink'],
 ['昼食','君のためにこれを作ったよ。','I made this for you.','make 物 for 人'],
 ['訪問','子どもたちに、何か食べるものを作ってあげられる？','Can you make the kids something to eat?','make 人 something'],
 ['朝','今朝は彼に朝食を作らなかった。',"I didn't make him breakfast this morning.",'make 人 breakfast'],
 ['来客','友人にレモネードを作っている。',"I'm making my friend some lemonade.",'make 人 lemonade'],
 ['夕食','みんなの分のパスタを作るね。',"I'll make pasta for everyone.",'make 物 for 人']],
 'buy-for':[
 ['買い物','牛乳を買ってきてくれる？','Could you get me some milk?','get 人 物'],
 ['誕生日','彼女に何を買ったの？','What did you buy her?','buy 人 what'],
 ['旅','自分用にお土産を買った。','I bought myself a souvenir.','buy oneself 物'],
 ['店','君のために買ったんだ。','I bought it for you.','buy it for 人'],
 ['仕事','みんなに飲み物を買おう。',"Let's buy everyone a drink.",'buy 人 a drink'],
 ['駅','まだ彼の切符は買っていない。',"I haven't bought him a ticket yet.",'buy 人 a ticket'],
 ['休日','弟に新しい靴を買うつもり。',"I'm going to buy my brother some new shoes.",'buy 人 shoes'],
 ['買い物','何か欲しいものを買ってあげようか？','Can I buy you something?','buy 人 something']],
 'give-hand':[
 ['引っ越し','この箱を運ぶのを手伝ってくれる？','Could you help me carry this box?','help 人 do'],
 ['料理','夕食の準備を手伝うよ。',"I'll help you with dinner.",'help 人 with'],
 ['準備','ちょっと手を貸してくれない？','Could you lend me a hand?','lend 人 a hand'],
 ['職場','彼女が設営を手伝ってくれた。','She helped me set things up.','help 人 do'],
 ['案内所','お荷物、お手伝いしましょうか？','May I assist you with your luggage?','assist 人 with'],
 ['片付け','手伝いが必要なら教えてね。','Let me know if I can help with anything.','let 人 know if','let-me-know'],
 ['会議','他に何か手伝えることはある？','Is there anything else I can help with?','help with'],
 ['家事','彼はいつも私に手を貸してくれる。','He always gives me a hand.','give 人 a hand']],
 'send':[
 ['連絡','着いたらメッセージを送ってね。','Send me a message when you arrive.','send a message'],
 ['仕事','今朝、メールを送った。','I sent an email this morning.','send an email'],
 ['旅行','写真を一枚送ってくれる？','Could you send me a photo?','send a photo'],
 ['予定','そのリンクを彼にも送って。','Send him the link too.','send a link'],
 ['仕事','まだファイルを送っていない。',"I haven't sent the file yet.",'send a file'],
 ['約束','明日リマインダーを送るね。',"I'll send you a reminder tomorrow.",'send a reminder'],
 ['会食','全員に招待状を送った？','Did you send everyone an invitation?','send an invitation'],
 ['宅配','昨日、荷物を送った。','I sent a package yesterday.','send a package'],
 ['打合せ','後で詳細を送ります。',"I'll send the details later.",'send the details'],
 ['待合せ','現在地を送るね。',"I'll send you my location.",'send my location'],
 ['メール','そのメールを転送してくれる？','Could you forward the email to me?','forward an email'],
 ['再連絡','もう一度私に送ってくれる？','Can you send it to me again?','send it to 人']],
 'tell':[
 ['相談','何があったのか教えて。','Tell me what happened.','tell 人 what'],
 ['会話','どう感じているか教えてくれる？','Can you tell me how you feel?','tell 人 how'],
 ['約束','いつ出発するか教えて。',"Tell me when you're leaving.",'tell 人 when'],
 ['知らせ','予定が変わったら教えてね。','Let me know if your plans change.','let 人 know if','let-me-know'],
 ['仕事','どこに保存したか教えてくれる？','Could you tell me where you saved it?','tell 人 where'],
 ['友人','彼に待つよう伝えた。','I told him to wait.','tell 人 to'],
 ['友人','昨日そのことを彼女に少し話した。','I mentioned it to her yesterday.','mention 物 to 人'],
 ['相談','なぜそう思うのか教えて。','Tell me why you think that.','tell 人 why']],
 'say':[
 ['挨拶','お母さんによろしく言ってね。','Say hello to your mom for me.','say hello to 人'],
 ['会話','もう一度言ってくれる？','Could you say that again?','say that again'],
 ['会話','別の言い方をさせて。','Let me say it another way.','say it another way','let-me-x'],
 ['友人','彼女は私について何て言っていた？','What did she say about me?','say about'],
 ['相談','あんなことを言うつもりじゃなかったんだ。',"I didn't mean to say that.",'mean to say'],
 ['報告','彼女は遅れると言っていた。','She said she would be late.','say (that) 主語＋動詞'],
 ['会話','どういう意味か説明させて。','Let me explain what I mean.','explain what'],
 ['話し合い','君に何を言えばいいか分からない。',"I don't know what to say to you.",'what to say']],
 'ask':[
 ['相談','一つお願いしてもいい？','Can I ask you for a favor?','ask 人 for','ask-for'],
 ['友人','少しゆっくり話してもらっていい？','Can I ask you to speak a little slower?','ask 人 to','ask-to'],
 ['初対面','研究について聞いてもいい？','Can I ask you about your research?','ask 人 about','ask-about'],
 ['店','カードが使えるか店員に聞くよ。',"I'll ask the staff if we can pay by card.",'ask 人 if','ask-if'],
 ['会話','何を心配しているのか彼女に聞いた。','I asked her what she was worried about.','ask 人 what'],
 ['駅','どこで乗り換えるか聞いてみよう。',"Let's ask where to change trains.",'ask where to'],
 ['相談','どう思うか彼に聞かなかった。',"I didn't ask him what he thought.",'ask 人 what'],
 ['仕事','彼女にいつ来られるか聞いてくれる？','Can you ask her when she can come?','ask 人 when']],
 'show':[
 ['料理','どう切るか見せてくれる？','Can you show me how to cut it?','show 人 how to'],
 ['作業','どこを押せばいいか見せるね。',"I'll show you where to press.",'show 人 where to'],
 ['店','どれを使えばいいか教えてくれる？','Can you show me which one to use?','show 人 which one to'],
 ['作業','次に何をすればいいか見せて。','Show me what to do next.','show 人 what to'],
 ['家','鍵をどこに置いているか見せるね。',"I'll show you where I keep my keys.",'show 人 where 主語＋動詞'],
 ['同僚','昨日何をしたのか見せてくれる？','Can you show me what you did yesterday?','show 人 what 主語＋動詞'],
 ['趣味','彼女はどうやってチューニングするか見せてくれた。','She showed me how she tunes her guitar.','show 人 how 主語＋動詞'],
 ['説明','それを私に見せて。','Show it to me.','show it to 人']],
 'bring':[
 ['会場','明日はノートを持ってきてね。','Bring a notebook tomorrow.','bring a notebook'],
 ['家','出かけるなら傘を持っていってね。','Take an umbrella when you go out.','take an umbrella'],
 ['共有','旅行のお土産を持って帰るね。',"I'll bring back a souvenir from the trip.",'bring back'],
 ['買い物','これを店に返品するつもり。',"I'm going to take this back to the store.",'take back'],
 ['電話','何か持っていこうか？','Shall I bring anything?','bring anything'],
 ['会社','明日、その書類を持ってきてもらえる？','Could you bring the document tomorrow?','bring a document'],
 ['外出','水を持ってくるのを忘れた。','I forgot to bring some water.','bring 物（今いる所へ）'],
 ['台所','水を一杯持ってきてくれる？','Could you get me a glass of water?','get 人 a glass of water']],
 'pick-up':[
 ['買い物','帰りに牛乳を買ってきてくれる？','Can you pick up some milk on your way?','pick up on your way','pick-up-on-way'],
 ['駅','6時に迎えに行くね。',"I'll pick you up at six.",'pick 人 up'],
 ['送迎','空港で降ろしてくれる？','Could you drop me off at the airport?','drop 人 off'],
 ['友人','車に乗せてあげられるよ。','I can give you a ride.','give 人 a ride'],
 ['待合せ','友人を迎えに行かないと。','I need to collect my friend.','collect 人'],
 ['店','帰りに荷物を受け取った。','I picked up the package on my way home.','pick up a package'],
 ['連絡','正面入口のそばで待ってて。','Wait by the main entrance.','wait by'],
 ['迎え','ジムの外まで迎えに行くよ。終わったらメッセージして。',"I'll pick you up outside the gym. Text me when you're done.",'pick 人 up ＋ text 人']],
 'care':[
 ['家族','今日は犬の世話をするよ。',"I'll look after the dog today.",'look after'],
 ['職場','その問題は私が対応するよ。',"I'll deal with the problem.",'deal with'],
 ['予定','書類の手続き、お願いできる？','Can you handle the paperwork?','handle paperwork'],
 ['家','洗濯はもう済ませたよ。',"I've taken care of the laundry.",'take care of'],
 ['友人','君がどう感じているかを大切に思ってる。','I care about how you feel.','care about how'],
 ['家族','母は祖父の世話をしている。','My mom is taking care of my grandpa.','take care of 人'],
 ['仕事','一人で全部対応する必要はないよ。',"You don't have to deal with everything on your own.",'deal with'],
 ['別れ際','体に気をつけて。また話そう。','Take care of yourself. Talk to you soon.','take care of yourself']]
};
for(const t of units[0].targets){
 for(const [scene,ja,en,focus,source] of relatedBank[t.id]){
  const slot=t.examples.length;t.examples.push({id:t.id+'-'+slot,target:t.id,slot,role:'related',scene,ja,en,focus,...(relatedTips[focus]?{tip:relatedTips[focus]}:{}),...(source?{patternSource:source}:{})});
 }
}

// p44：中核語句。既存slotを再利用し、足りない別場面だけ末尾に追加する。
// [安定ID, 表示する語句, 和訳の目安, [既存slot, 空欄] または [場面, 和訳, 英文, 空欄] ×3]
const coreBank={
 'make-food':[
 ['coffee','make coffee','コーヒーを淹れる',[[16,'make some coffee'],[2,'make some coffee'],[5,'make coffee']]],
 ['dinner','make dinner','夕食を作る',[[17,'made dinner'],[7,'made dinner'],['夕食の相談','今夜、夕食を作ってくれる？','Can you make dinner tonight?','make dinner']]]],
 'make-person':[
 ['drink','make 人 a drink','人に飲み物を作る',[[18,'make her a hot drink'],[1,'made you some tea'],['来客','彼に飲み物を作ってあげようか？','Shall I make him a drink?','make him a drink']]],
 ['for','make 物 for 人','人のために物を作る',[[19,'made this for you'],[23,'make pasta for everyone'],['家族','彼女は子どもたちのために昼食を作った。','She made lunch for her kids.','made lunch for her kids']]]],
 'buy-for':[
 ['ticket','buy 人 a ticket / buy a ticket for 人','人の切符・チケットを買う',[[21,'bought him a ticket'],[2,'buy a ticket for you'],[10,'buy a ticket for me']]],
 ['drink','buy 人 a drink / buy a drink for 人','人に飲み物を買う',[[20,'buy everyone a drink'],['休憩','彼が私に飲み物を買ってくれた。','He bought me a drink.','bought me a drink'],['カフェ','私の分も飲み物を買ってくれる？','Could you buy a drink for me too?','buy a drink for me']]]],
 'give-hand':[
 ['hand','give 人 a hand','手を貸す',[[23,'gives me a hand'],[0,'give you a hand'],[5,'give me a hand']]],
 ['help-with','help 人 with 物事','人の〜を手伝う',[[17,'help you with dinner'],['仕事','彼女が報告書の作成を手伝ってくれた。','She helped me with the report.','helped me with the report'],['学校','宿題を手伝ってくれる？','Can you help me with my homework?','help me with my homework']]]],
 'send':[
 ['message','send a message','メッセージを送る',[[16,'Send me a message'],['待合せ','駅に着く前に彼女にメッセージを送った。','I sent her a message before I got to the station.','sent her a message'],['連絡','明日メッセージを送ってくれる？','Could you send me a message tomorrow?','send me a message']]],
 ['email','send an email','メールを送る',[[17,'sent an email'],['仕事','午後、彼にメールを送るね。',"I'll send him an email this afternoon.",'send him an email'],['確認','もう彼女にメールを送った？','Have you sent her an email yet?','sent her an email']]],
 ['photo','send a photo','写真を送る',[[18,'send me a photo'],[9,'send you the photo'],[2,'sent my family some photos']]],
 ['link','send a link','リンクを送る',[[19,'Send him the link'],[0,'sent you the link'],['相談','後で彼女にリンクを送ってくれる？','Can you send her the link later?','send her the link']]],
 ['file','send a file','ファイルを送る',[[20,'sent the file'],[1,'sent her the file'],['仕事','このファイルを彼にも送ってください。','Please send this file to him too.','send this file to him']]]],
 'tell':[
 ['what','tell 人 what 主語＋動詞','何があったか、何をしたかを教える',[[16,'Tell me what happened'],['会話','彼が何を言ったか教えてくれる？','Can you tell me what he said?','tell me what he said'],['旅行','彼女が旅行で何を見たか教えてくれた。','She told me what she saw on her trip.','told me what she saw']]],
 ['how','tell 人 how 主語＋動詞','どう感じるか、どうするかを教える',[[17,'tell me how you feel'],['相談','彼に、自分がどう感じているか伝えた。','I told him how I felt.','told him how I felt'],['仕事','どうやって時間を作っているか教えてくれる？','Could you tell me how you make time for it?','tell me how you make time for it']]],
 ['let-know','let 人 know if','もし〜なら知らせる',[[19,'Let me know if'],['予定','遅れそうなら彼女に知らせるよ。',"I'll let her know if I'm running late.",'let her know if'],['友人','何か必要なら教えてね。','Let me know if you need anything.','Let me know if']]]],
 'say':[
 ['again','say ... again','もう一度言う',[[17,'say that again'],['聞き返し','最後の部分をもう一度言ってくれる？','Can you say the last part again?','say the last part again'],['確認','彼はもっとゆっくり言い直してくれた。','He said it again more slowly.','said it again']]],
 ['clause','say (that) 主語＋動詞','〜と言う',[[21,'said she would be late'],['友人','彼は明日は休みだと言っていた。','He said he had the day off tomorrow.','said he had the day off'],['予定','彼女は来られないと言った。',"She said she couldn't come.",'said she couldn\'t come']]]],
 'ask':[
 ['for','ask 人 for 物・情報','もの・情報・助けを求める',[[16,'ask you for a favor'],[8,'asked me for advice'],['仕事','必要なら彼に助けを求めよう。',"Let's ask him for help if we need it.",'ask him for help']]],
 ['about','ask 人 about 物事','〜について尋ねる',[[18,'ask you about your research'],[0,'asked him about his trip'],[5,'asked her about her new job']]],
 ['to','ask 人 to do','人に〜するよう頼む',[[17,'ask you to speak a little slower'],['仕事','彼にファイルを送ってくれるよう頼んだ。','I asked him to send me the file.','asked him to send me the file'],['家','彼女にここで待つようお願いしてくれる？','Can you ask her to wait here?','ask her to wait here']]]],
 'show':[
 ['how-to','show 人 how to do','やり方を見せる',[[16,'show me how to cut it'],[6,'showed him how to get to the station'],[9,'show you how to play the guitar']]],
 ['what-to','show 人 what to do','何をすればよいか見せる',[[19,'Show me what to do'],['仕事','最初に何をすればいいか見せてくれる？','Can you show me what to do first?','show me what to do'],['料理','彼女は何を入れればいいか見せてくれた。','She showed me what to add.','showed me what to add']]],
 ['where-to','show 人 where to do','どこで〜すればよいか見せる',[[17,'show you where to press'],['駅','どこで切符を買えばいいか教えてもらえますか？','Could you show me where to buy a ticket?','show me where to buy a ticket'],['仕事','彼がどこをクリックすればいいか見せてくれた。','He showed me where to click.','showed me where to click']]]],
 'bring':[
 ['document','bring a document','書類を持参する',[[21,'bring the document'],['会議','彼女は会議にその書類を持ってきた。','She brought the document to the meeting.','brought the document'],['出勤','明日は書類を持ってくるね。',"I'll bring the documents tomorrow.",'bring the documents']]],
 ['umbrella','take an umbrella','傘を持っていく',[[17,'Take an umbrella'],['外出','今朝、傘を持っていかなかった。',"I didn't take an umbrella this morning.",'take an umbrella'],['天気','念のため傘を持っていこう。',"Let's take an umbrella just in case.",'take an umbrella']]]],
 'pick-up':[
 ['person','pick 人 up','人を迎えに行く',[[17,'pick you up'],[1,'picked her up'],[9,'pick me up']]],
 ['drop-off','drop 人 off','人を車で送って降ろす',[[18,'drop me off'],['帰宅','駅で君を降ろすね。',"I'll drop you off at the station.",'drop you off'],['朝','彼は子どもたちを学校まで送った。','He dropped the kids off at school.','dropped the kids off']]]],
 'care':[
 ['person','take care of 人・動物','人・動物の世話をする',[[21,'taking care of my grandpa'],[0,'take care of your cat'],[8,'took care of the kids']]],
 ['deal-with','deal with 物事','問題・状況に対応する',[[17,'deal with the problem'],[22,'deal with everything'],['仕事','彼女がその苦情に対応した。','She dealt with the complaint.','dealt with the complaint']]]]
};
D.coreGroups=[];
for(const [target,groups] of Object.entries(coreBank)){
 const t=D.byId(target);
 for(const [slug,en,ja,rows] of groups){
  const id=target+'-'+slug,slots=[];
  for(const row of rows){
   let q,gap;
   if(Number.isInteger(row[0])){q=t.examples[row[0]];gap=row[1];}
   else{
    const [scene,translation,sentence,chunk]=row;gap=chunk;
    q=t.examples.find(x=>norm(x.en)===norm(sentence));
    if(!q){const slot=t.examples.length;q={id:t.id+'-'+slot,target:t.id,slot,role:'related',scene,ja:translation,en:sentence,focus:en};t.examples.push(q);}
   }
   if(!q||!q.en.includes(gap)||q.coreId)throw Error('invalid core bank: '+id);
   q.coreId=id;q.coreGap=gap;slots.push(q.slot);
  }
  D.coreGroups.push({id,target,en,ja,slots});
 }
}
D.coreById=id=>D.coreGroups.find(g=>g.id===id);

// ユニット01：短文を分けて想起 → 二文で伝える → 理由・条件・対比でつなぐ。
// [場面, 型, 語句ヒント, 日本語1, 英文1, 日本語2, 英文2, 解説, 接続した英文（extendのみ）]
const compoundBank={
 'make-food':{
  combine:[
   ['友人と休日の昼食','make + 食べ物 / have + 食材','make / have','スープを作ろう。',"Let's make some soup.",'野菜がたくさんあるよ。','We have plenty of vegetables.','makeは作る、haveは持っている。plenty ofは十分な量があること。'],
   ['家族と朝の支度','make + 飲み物 / get + 食べ物','make / get','コーヒーを淹れるね。',"I'll make the coffee.",'パンを買ってきてくれる？','Can you get some bread?','getは入手するという広い意味。買うことを明示するならbuy。']],
  extend:[
   ['夕食の相談','make + 食べ物 / because + 理由','make / because','今夜はカレーを作ろう。',"Let's make curry tonight.",'外は雨だから。',"It's raining outside.",'becauseは理由を伝える。二文のまま伝えてもよいが、今回は理由でつなぐ。',"Let's make curry tonight because it's raining outside."],
   ['旅行先で朝食の相談','usually / make + 食べ物 / but','make / but','普段は朝食を作る。','I usually make breakfast.','今日は外で食べたい。','I want to eat out today.','usuallyは普段の習慣。butで今日の希望との対比を作る。','I usually make breakfast, but I want to eat out today.']]},
 'make-person':{
  combine:[
   ['疲れて帰った家族','make 人 物 / take a break','make / break','お茶を淹れるよ。',"I'll make you some tea.",'少し休んでね。','Take a little break.','make you some tea は相手のために用意すること。make some tea for you も自然。'],
   ['友人が家に遊びに来る','make 物 for 人 / let 人 know','make / know','君のためにサラダを作ったよ。','I made a salad for you.','苦手な食材があれば教えてね。','Let me know if there is anything you don\'t like.','forは「だれのためか」。let me knowは「知らせてね」という自然な頼み方。']],
  extend:[
   ['朝食を提案する','make 人 物 / if + 条件','make / if','君にトーストを作るよ。',"I'll make you some toast.",'お腹が空いているなら。',"You're hungry.",'これからのことでも、if のあとは if you are 〜 のような現在の形。will は、もう一つの文のほうに付ける。',"I'll make you some toast if you're hungry."],
   ['同僚の誕生日','make 物 for 人 / because','make / because','彼のためにケーキを作った。','I made a cake for him.','昨日は彼の誕生日だったから。','It was his birthday yesterday.','make him a cakeも自然。becauseで昨日作った理由を添える。','I made a cake for him because it was his birthday yesterday.']]},
 'buy-for':{
  combine:[
   ['友人へのお土産','buy 人 物 / hope + 文','buy / hope','君に小さなプレゼントを買ったよ。','I bought you a little gift.','気に入ってくれるといいな。','I hope you like it.','hopeの後はthatを省いた文を置ける。bought a little gift for youも自然。'],
   ['夕食の買い出し','buy 物 for 人 / pick 物 up','buy / pick','みんなのために飲み物を買うね。',"I'll buy some drinks for everyone.",'帰りにチーズも買ってくる。',"I'll pick up some cheese on the way home, too.",'pick upは途中で品物を入手することにも使える。']],
  extend:[
   ['友人がカフェの席を取ってくれた','buy 人 物 / because','buy / because','今度は僕が君にコーヒーをおごるよ。',"I'll buy you a coffee next time.",'今日、席を取ってくれたから。','You saved me a seat today.','buy you a coffeeはおごること。save 人 a seatは席を確保する。',"I'll buy you a coffee next time because you saved me a seat today."],
   ['贈り物の相談','buy 物 for 人 / if','buy / if','彼女のためにその本を買うよ。',"I'll buy that book for her.",'まだ持っていなければ。',"She doesn't have it yet.",'ifの後は否定条件。yetは現時点までにまだ、の意味。',"I'll buy that book for her if she doesn't have it yet."]] },
 'give-hand':{
  combine:[
   ['引っ越し当日の相談','give 人 a hand / carry','hand / carry','手を貸そうか？','Can I give you a hand?','この箱は僕が運ぶよ。',"I'll carry this box.",'Can I は自分がする申し出。Can you は相手に頼む表現。'],
   ['友人がレポートに困る','lend 人 a hand / look at','lend / look','手伝ってもらえる？','Could you lend me a hand?','この最初の段落を見てほしい。',"I'd like you to look at this first paragraph.",'lend me a hand / give me a hand / help me はどれも自然。look at は目を通すという依頼。']],
  extend:[
   ['職場で助けを申し出る','give 人 a hand / if','hand / if','手伝うよ。',"I'll give you a hand.",'一人では終わらなさそうなら。',"You can't finish it on your own.",'on your ownは一人で。ifの中は、これからのことでも現在形で言う。',"I'll give you a hand if you can't finish it on your own."],
   ['同僚との共同作業','give 人 a hand / so','hand / so','彼に手を貸した。','I gave him a hand.','だから早く終わった。','We finished early.','soは結果。becauseで理由を述べる場合とは情報の順番が異なる。','I gave him a hand, so we finished early.']]},
 'send':{
  combine:[
   ['待ち合わせを変更','send 人 物 / let 人 know','send / know','新しい住所を送るね。',"I'll send you the new address.",'着いたら知らせてね。','Let me know when you get there.','send the new address to youも自然。whenは到着する時点を指す。'],
   ['友人との旅行準備','send 物 to 人 / check','send / check','予約確認メールを君に送ったよ。','I sent the confirmation email to you.','日付が合っているか確認してくれる？','Can you check if the date is right?','check ifは〜かどうかの確認。send you the confirmation emailも可。']],
  extend:[
   ['仕事の連絡','send 人 物 / when','send / when','資料を送るね。',"I'll send you the document.",'準備できたら。',"It's ready.",'when節は準備ができることを見込む。ifならできるか不確かな条件に寄る。',"I'll send you the document when it's ready."],
   ['友人に写真を共有','send 人 物 / so','send / so','地図の写真を送ったよ。','I sent you a photo of the map.','道が分かるように。','You can find your way.','so (that) + 文で目的を伝える。find your wayは道順を把握すること。','I sent you a photo of the map so you can find your way.']]},
 'tell':{
  combine:[
   ['知人と進路の話','tell 人 what 主語＋動詞 / ask 人 about','tell / ask','考えていることを教えて。','Tell me what you think.','将来の計画についても聞きたい。',"I'd like to ask you about your plans for the future.",'tell me のあとは what you think の順。What do you think? は、そのまま質問するとき。'],
   ['友人への連絡','tell 人 about / let 人 know','tell / know','週末のことを聞かせてね。','Tell me about your weekend.','暇になったら知らせて。','Let me know when you have some time.','tell me aboutは内容の共有、let me knowは知らせてもらうこと。']],
  extend:[
   ['初めての共同作業','tell 人 how to / if','tell / if','やり方を説明するよ。',"I'll tell you how to do it.",'困ったら。','You get stuck.','tell how toは言葉で方法を伝える。実演するならshowも自然。',"I'll tell you how to do it if you get stuck."],
   ['友人との意見交換','tell 人 how 主語＋動詞 / because','tell / because','どう感じているか教えてほしい。','I want you to tell me how you feel.','君の気持ちを理解したいから。','I want to understand you.','how you feelは気持ちの内容。how do you feel?をそのまま埋め込まない。I want you to 〜 は強く聞こえることもあるので、やわらかくするなら I\'d like you to 〜。','I want you to tell me how you feel because I want to understand you.']]},
 'say':{
  combine:[
   ['意見が違う友人同士','say (that) + 文 / mean','say / mean','彼女は反対だと言っていた。','She said she disagreed.','どういう意味で言ったのか知りたい。','I want to know what she meant.','sayは発言内容が中心。meanは発言の意図を指す。'],
   ['感謝を伝える','say thank you / appreciate','say / appreciate','ちゃんとお礼を言いたい。','I want to say thank you properly.','君がしてくれたことに本当に感謝してる。','I really appreciate what you did.','appreciateは感謝する行為や事柄を直接置ける。reallyで感謝の強さを増す。']],
  extend:[
   ['友人との会話のすれ違い','say / but','say / but','彼は大丈夫だと言った。','He said he was fine.','でも少し心配そうに見えた。','He looked a little worried.','saidの内容と見た印象をbutで対比。a littleは強さを和らげる。','He said he was fine, but he looked a little worried.'],
   ['考えがまとまらないとき','say what / because','say / because','何と言えばいいか分からない。',"I don't know what to say.",'まだ考えているところだから。',"I'm still thinking about it.",'what to sayは何を言えばよいか。stillは状態が続くこと。',"I don't know what to say because I'm still thinking about it."]] },
 'ask':{
  combine:[
   ['転職を考えている友人','ask 人 for / ask 人 about','ask / for / about','彼にアドバイスを求めた。','I asked him for advice.','彼の経験についても聞いた。','I also asked him about his experience.','forは求めるもの、aboutは話題。advice は数えない語なので、an や s を付けない。'],
   ['授業中の相談','ask 人 if / ask 人 to do','ask / if / to','先生に、質問してもいいか聞いた。','I asked the teacher if I could ask a question.','もう一度説明してもらうように頼んだ。','I asked her to explain it again.','ask ifは〜かどうか尋ねる。ask 人 toは依頼。']],
  extend:[
   ['予定をすり合わせる','ask 人 about / because','ask / because','彼女に予定を聞くよ。',"I'll ask her about her schedule.",'会う時間を決めたいから。','I want to find a time to meet.','ask aboutは話題を尋ねる。find a time to meetは会える時間を見つける。',"I'll ask her about her schedule because I want to find a time to meet."],
   ['難しい作業の相談','ask 人 for / if','ask / if','同僚に助けを求めよう。',"Let's ask a colleague for help.",'自分たちで解決できなければ。',"We can't solve this ourselves.",'ourselvesは自分たち自身で。if節で条件を付ける。',"Let's ask a colleague for help if we can't solve this ourselves."]] },
 'show':{
  combine:[
   ['初めてスマホのアプリを使う',"show 人 how to / try 物 on one's own",'show / try','使い方を見せてくれる？','Can you show me how to use it?','あとで自分で試してみるよ。',"I'll try it on my own later.",'show how toは実演。try it on my ownは自分一人で試す。'],
   ['買い物で迷っている友人','show 人 which one / tell 人 why','show / tell','どれを選んだか見せて。','Show me which one you chose.','なぜ選んだかも教えて。','Tell me why you chose it, too.','which one you chose / why you chose it は、ふつうの文の順番のまま。did you choose にはしない。']],
  extend:[
   ['料理を教える','show 人 how to / if','show / if','切り方を見せるよ。',"I'll show you how to chop it.",'その方が分かりやすければ。',"That's easier for you.",'showは実演や視覚的説明。easier for youは相手にとって容易という意味。',"I'll show you how to chop it if that's easier for you."],
   ['職場で資料を探す','show 人 where to / so','show / so','ここに来たばかりなんだ。',"I'm new here.",'ファイルがどこにあるか教えてくれる？','Can you show me where to find the file?','先に理由を言い、soで頼みごとにつなぐ。頼む文の後ろにbecauseを付けるより自然。',"I'm new here, so can you show me where to find the file?"]] },
 'bring':{
  combine:[
   ['友人宅での夕食','bring 物 / take 物 home','bring / take','デザートを持っていくよ。',"I'll bring some dessert.",'残ったものは持ち帰っていい？','Can I take the leftovers home?','bringは相手や目的地へ持参。take homeは家へ持ち帰ること。'],
   ['ピクニックの準備','bring 人 物 / get 物','bring / get','みんなにコップを持っていくよ。',"I'll bring everyone some cups.",'飲み物は買ってきてくれる？','Can you get some drinks?','bringは運ぶ方向、getは入手することに焦点。']],
  extend:[
   ['友人との外出','take 物 / if','take / if','ジャケットを持っていこう。',"Let's take our jackets.",'今夜寒くなるなら。',"It's going to get cold tonight.",'takeは出発地点から持っていく。ifの後は、これからのことでも it gets cold のような現在形がふつう。予報などで「寒くなりそう」と見込むときは it\'s going to get cold も自然。',"Let's take our jackets if it's going to get cold tonight."],
   ['友人の家で映画を見る','bring 物 / so','bring / so','スナックを持っていくね。',"I'll bring some snacks.",'君は何も用意しなくていいよ。',"You don't have to prepare anything.",'soは結果。don’t have toは不要であって禁止ではない。',"I'll bring some snacks, so you don't have to prepare anything."]] },
 'pick-up':{
  combine:[
   ['映画館で待ち合わせ','pick 人 up / wait by','pick / wait','映画館の外で迎えに行くね。',"I'll pick you up outside the cinema.",'チケット売り場のそばで待ってて。','Wait by the ticket counter.','byはすぐそば、atは待ち合わせ地点、outsideは建物の外。wait for 人は待つ相手。cinemaはイギリスなどの言い方で、アメリカではmovie theater。'],
   ['雨の日の送迎','pick 人 up / drop 人 off','pick / drop','会社まで迎えに行くよ。',"I'll pick you up from work.",'家の前で降ろすね。',"I'll drop you off in front of your house.",'pick upは迎える、drop offは送り届ける。代名詞はpick you upの位置。']],
  extend:[
   ['友人が帰りの交通手段に困る','pick 人 up / if','pick / if','駅まで迎えに行くよ。',"I'll pick you up at the station.",'バスに乗れなかったら。','You miss the bus.','miss the busは乗り遅れる。pick up atは迎える地点、fromは出発場所を示す。',"I'll pick you up at the station if you miss the bus."],
   ['家族への送迎連絡','give 人 a ride / pick 人 up / so / when','ride / pick / so / when','車で送れるよ。','I can give you a ride.','用事が終わったら迎えに行くね。',"I'll pick you up when you're done.",'give a rideは車で送る申し出、pick upは迎えに行くこと。whenは終わる時点。',"I can give you a ride, so I'll pick you up when you're done."]] },
 'care':{
  combine:[
   ['旅行に出かける友人','take care of / feed','care / feed','猫の世話をするよ。',"I'll take care of your cat.",'朝と夜に餌をあげるね。',"I'll feed her in the morning and evening.",'take care of / look after は世話・面倒を見る。feedは餌を与える。'],
   ['職場で問題が発生','deal with / let 人 know','deal / know','この問題は私が対応するよ。',"I'll deal with this problem.",'進展があれば知らせるね。',"I'll let you know if there's any progress.",'deal with / handleは問題に対処する。take care of thisも引き受ける意味で使える。']],
  extend:[
   ['家族と休日の相談','look after / because','look after / because','今日は姪の世話をしている。',"I'm looking after my niece today.",'姉が仕事だから。','My sister is working.', 'look afterとtake care ofはこの場面ではどちらも自然。becauseで理由を説明。',"I'm looking after my niece today because my sister is working."],
   ['仕事で意見が対立','deal with / even if','deal / even if','こうした意見の違いには対応できると思う。','I think we can deal with these differences.','すべてに同意できなくても。',"We don't agree on everything.",'even ifは条件を認めても主張が変わらない。even thoughは既知の事実との対比。',"I think we can deal with these differences, even if we don't agree on everything."]] }
};
// 理由・条件の文の、つなげた自然な和訳（無い文は、2つの和訳を並べる）
const joinedJa={
 'make-food-27':'外は雨だから、今夜はカレーを作ろう。',
 'make-food-28':'普段は朝食を作るけど、今日は外で食べたい。',
 'make-person-28':'お腹が空いているなら、トーストを作るよ。',
 'make-person-29':'昨日は彼の誕生日だったから、彼にケーキを作った。',
 'buy-for-28':'今日席を取ってくれたから、今度コーヒーをおごるよ。',
 'buy-for-29':'彼女がまだ持っていなければ、その本を買うよ。',
 'give-hand-28':'一人で終わらなさそうなら、手伝うよ。',
 'give-hand-29':'彼に手を貸したから、早く終わった。',
 'send-36':'準備ができたら、資料を送るね。',
 'send-37':'道が分かるように、地図の写真を送ったよ。',
 'tell-32':'困ったら、やり方を教えるよ。',
 'tell-33':'気持ちを理解したいから、どう感じているか教えてほしい。',
 'say-30':'彼は大丈夫だと言ったけど、少し心配そうに見えた。',
 'say-31':'まだ考えているところだから、何と言えばいいか分からない。',
 'ask-29':'会う時間を決めたいから、彼女に予定を聞くよ。',
 'ask-30':'自分たちで解決できなければ、同僚に助けを求めよう。',
 'show-30':'そのほうが分かりやすければ、切り方を見せるよ。',
 'show-31':'ここに来たばかりだから、ファイルがどこにあるか教えてくれる？',
 'bring-30':'今夜寒くなるなら、上着を持っていこう。',
 'bring-31':'お菓子を持っていくから、何も用意しなくていいよ。',
 'pick-up-28':'バスに乗り遅れたら、駅まで迎えに行くよ。',
 'pick-up-29':'車で送れるから、用事が終わったら迎えに行くね。',
 'care-27':'姉が仕事だから、今日は姪の世話をしている。',
 'care-28':'すべてに同意できなくても、こうした意見の違いには対応できると思う。'
};
for(const [target,kinds] of Object.entries(compoundBank)){
 const t=D.byId(target);
 for(const [role,rows] of Object.entries(kinds))for(const [scene,focus,wordHint,j1,e1,j2,e2,tip,joined] of rows){
  const slot=t.examples.length;
  t.examples.push({id:target+'-'+slot,target,slot,role,scene,focus,wordHint,parts:[{ja:j1,en:e1},{ja:j2,en:e2}],ja:joinedJa[target+'-'+slot]||j1+' '+j2,en:joined||e1+' '+e2,tip});
 }
}

const answerRefs=new Map(),ref=(en,key)=>{if(!en)return;const k=norm(en);if(!answerRefs.has(k))answerRefs.set(k,[]);answerRefs.get(k).push(key);};
for(const t of D.targets){for(const q of t.examples)ref(q.en,t.id+':example:'+q.slot);
 D.nuances.filter(q=>q.target===t.id).forEach((q,i)=>ref(q.en,t.id+':nuance:'+i));
 contrasts.filter(q=>q.target===t.id).forEach(q=>q.options.filter(o=>o.correct).forEach(o=>ref(o.en,t.id+':contrast:'+q.slot)));
}
D.addAnswerRef=ref;   // 追加教材（learning-course-more.js）の例文も、同じ「出た回数」で数える
D.answerRefs=q=>[...new Set((q.en?[q.en]:(q.options||[]).filter(o=>o.correct).map(o=>o.en)).flatMap(en=>answerRefs.get(norm(en))||[]))];
})();
