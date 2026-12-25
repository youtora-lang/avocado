'use strict';
/* 自学ノート。ヒント（題材と切り口だけ）と、1ページ分の丸写し見本。
   見本は、下の PAGES（手書きの原稿）と、問題データから組み立てる「一問一答」の2種類 */
// [分野, 題材, 切り口, 切り口, 切り口]
const HINTS=[
['国語','四字熟語を10個集める','意味と例文をセットで書く','数字が入るものだけ集める','今の自分に合う1つを選ぶ'],
['国語','体の一部を使った慣用句','顔・手・足などに分ける','似た意味のものを組にする','自分で例文を作る'],
['国語','まちがえやすい同音異義語','2つの漢字を並べて比べる','見分けるコツを書く','例文で使い分ける'],
['国語','好きな本や漫画の登場人物','性格がわかる場面を選ぶ','自分と似ている点を探す','続きの場面を想像する'],
['国語','言葉の由来調べ','ふだん使う言葉を1つ選ぶ','昔の意味と今の意味を比べる','予想してから調べる'],
['国語','自分で短歌や俳句を作る','今日見たものを3つ書き出す','季語を1つ選ぶ','どの言葉を工夫したか書く'],
['国語','敬語に言いかえる','学校での会話を敬語にする','尊敬語と謙譲語を表にする','まちがえやすい言い方を直す'],
['国語','方言と共通語','家族が使う言葉を集める','ほかの地方の言い方と比べる','使う場面のちがいを考える'],
['国語','新聞やニュースを要約する','記事を1つ選び、3文にまとめる','いつ・どこで・だれが、を抜き出す','自分の意見を1文そえる'],
['国語','部首が同じ漢字を集める','「さんずい」などを1つ選ぶ','意味のつながりを考える','知らなかった漢字に印をつける'],
['数学','まちがえた計算を解き直す','どこでまちがえたか印をつける','正しい途中式を書く','似た問題を1問自分で作る'],
['数学','身のまわりの一次関数','料金や水の量などを探す','表、式、グラフの順にかく','変化の割合が表すものを書く'],
['数学','素数を見つける','1から100まで書いて消していく','見つけた数を数える','気づいた並び方を書く'],
['数学','くじやゲームの確率','全部の場合を書き出す','予想してから計算する','20回試して結果と比べる'],
['数学','連立方程式の文章題を作る','買い物の場面を考える','答えを先に決めて式を作る','解いて確かめる'],
['数学','図形の証明を1つ写して説明する','仮定と結論に色をつける','使った合同条件を書く','自分の言葉で理由を足す'],
['数学','割引やポイントの計算','2割引と20%還元を比べる','同じ値段で計算する','どちらが得かを説明する'],
['数学','折り紙で見つける角度','折ってできた角を調べる','計算で確かめる','図をかいて残す'],
['英語','今日の日記を5文で書く','したことを過去形で書く','気持ちを1文入れる','使った動詞の原形を並べる'],
['英語','好きな人やものを紹介する','だれ・何かを1文で書く','理由を because で書く','写真や絵をそえる'],
['英語','不規則動詞の表','覚えていないものを10個選ぶ','変わり方で仲間分けする','2つ選んで例文を書く'],
['英語','身のまわりの英語を集める','服やお菓子の袋から探す','意味を予想して調べる','日本語の意味とのちがいを見る'],
['英語','道案内の英語','家から駅までの地図をかく','英語で説明を書く','使った表現に線を引く'],
['英語','カタカナ語と本当の英語','通じない言葉を探す','正しい言い方を調べる','表にして並べる'],
['英語','次の休みの予定を書く','be going to で3文書く','will とのちがいをまとめる','だれかに聞く質問文も作る'],
['英語','3つのものを比べる','好きな食べ物などを3つ選ぶ','比較級と最上級で書く','自分の1位を理由つきで書く'],
['理科','台所の化学変化','卵や重そうなどを1つ選ぶ','何が変わったかを書く','化学変化か状態変化か考える'],
['理科','元素記号を覚える','身近なもの10個を選ぶ','何に使われているか書く','覚え方を作る'],
['理科','1週間の天気の記録','気温と雲を毎日書く','グラフにする','気づいたことを1つ書く'],
['理科','野菜はどこを食べているか','根・茎・葉・花・実に分ける','断面をかく','まよった野菜を調べる'],
['理科','食べ物が消化されるまで','通る順に器官を並べる','消化液のはたらきをまとめる','昨日の夕食で考える'],
['理科','家の電気を調べる','器具のW数を5つ見る','使った時間から電力量を出す','いちばん多いものを見つける'],
['理科','アボカドを種から育てる','必要なものを書き出す','育つ順番を絵にする','根と芽のどちらが先か予想する'],
['理科','反射の速さを調べる','落ちるものさしをつかむ','5回の平均を出す','左右の手で比べる'],
['地理','行ってみたい都道府県','場所と気候を書く','特産品を3つ調べる','1日の旅の計画を立てる'],
['地理','スーパーの産地調べ','野菜を5つ選んで産地を見る','地図に印をつける','その産地で育つ理由を考える'],
['地理','自分の町の地形図記号','家のまわりの記号を探す','昔の地図と比べる','変わったことを書く'],
['地理','ハザードマップを読む','家と学校の場所を見る','避難場所を書く','家族で決めたいことを書く'],
['地理','時差の計算','3つの都市を選ぶ','計算の式を書く','今その町の人は何をしているか想像する'],
['地理','日本の川や山のベスト5','長さや高さを表にする','地図で場所を確かめる','気づいたことを書く'],
['歴史','気になる人物を1人','何をした人かを3つにまとめる','なぜそうしたのか考える','もし会えたら聞きたいこと'],
['歴史','江戸時代の三大改革','だれが何をしたかを表にする','似ている点を探す','自分ならどうするか書く'],
['歴史','身近な歴史の建物','いつ、だれが作ったか調べる','工夫されている点を書く','今まで残った理由を考える'],
['歴史','年号の語呂合わせを作る','5つの出来事を選ぶ','自分で語呂を考える','起きた順に並べる'],
['歴史','浮世絵を1枚選ぶ','かかれているものを書き出す','時代とのつながりを調べる','今の広告と比べる'],
['歴史','道具の昔と今','くわ、あかりなど1つ選ぶ','どう変わったか並べる','くらしがどう変わったか書く'],
['くらし','好きな曲や歌手を紹介する','好きなところを3つ書く','心に残る理由を説明する','1曲を人にすすめる文を書く'],
['くらし','料理を1つ作って記録する','材料と手順を書く','うまくいった点と失敗','次に変えたいこと'],
['くらし','食品ロスを減らす','家で捨てたものを書き出す','捨てた理由で分ける','明日からできることを1つ'],
['くらし','1日の時間の使い方','円グラフにする','増やしたい時間を決める','何を変えるか書く'],
['くらし','防災リュックの中身','必要なものを10個書く','家にあるものに印をつける','入れる理由を書く'],
['くらし','気になる仕事を調べる','1日の流れを調べる','必要な力を3つ書く','今できることを1つ書く'],
['くらし','色のしくみ','好きな色を1つ選ぶ','混ぜる前の色を調べる','その色が使われるものを集める'],
['くらし','テスト直しノート','まちがえた問題を3つ選ぶ','原因を1行で書く','次に気をつけることを書く']];
/* 手書きの見本。t=題名、m=めあて、b=本文（■見出し、=答えや大事な所にマーカー） */
const PAGES=[
{s:'国語',t:'数字の入った四字熟語',m:'意味と使い方をいっしょに覚える。',b:['■集めた四字熟語','一石二鳥　=1つのことで2つ得をする','一期一会　=一生に一度の出会い','二束三文　=数が多くても、とても安い','三寒四温　=寒い日と暖かい日をくり返す','四苦八苦　=とても苦労する','七転八起　=何度失敗しても立ち上がる','十人十色　=考えや好みは人それぞれ','千差万別　=種類が多く、みなちがう','■例文を作る','・読書は、楽しくて言葉も覚えられて、一石二鳥だ。','・数学の証明に四苦八苦した。','・好きな音楽は十人十色だ。','■気づいたこと','・「一」は、少ないことや、たった1回を表すことが多い。','・「千」や「万」は、とても多いことを表す。','■まちがえやすい漢字','・一期一会の「期」は「ご」と読む。']},
{s:'国語',t:'体を使った慣用句',m:'体の部分ごとに分けて、意味を整理する。',b:['■顔','目がない　=とても好き','鼻が高い　=ほこらしい','耳が痛い　=弱点を言われてつらい','口がかたい　=秘密を守る','■手・足','手を焼く　=あつかいにこまる','手に汗をにぎる　=はらはらする','足が出る　=予算をこえる','足を洗う　=よくないことをやめる','■そのほか','肩を落とす　=がっかりする','腹を割る　=本心をかくさず話す','■例文を作る','・母はチョコレートに目がない。','・決勝戦は、手に汗をにぎる試合だった。','・買いすぎて、おこづかいから足が出た。','■気づいたこと','・本当の体の動きから、気持ちを想像できるものが多い。']},
{s:'国語',t:'尊敬語と謙譲語の表',m:'だれの動作かを考えて、使い分ける。',b:['■見分け方','相手や目上の人の動作　=尊敬語','自分や身内の動作　=謙譲語','■特別な形','言う　=尊 おっしゃる ／ 謙 申す','行く　=尊 いらっしゃる ／ 謙 うかがう','いる　=尊 いらっしゃる ／ 謙 おる','食べる　=尊 めしあがる ／ 謙 いただく','見る　=尊 ご覧になる ／ 謙 拝見する','する　=尊 なさる ／ 謙 いたす','■文を直す','× 先生が申しました。','○ =先生がおっしゃいました。','× 私が作品をご覧になります。','○ =私が作品を拝見します。','× お母さんがいらっしゃいます。（外の人に）','○ =母がまいります。','■コツ','・まず主語を見つけてから、形を選ぶ。']},
{s:'数学',t:'連立方程式の2つの解き方',m:'同じ問題を2通りで解いて、比べる。',b:['■問題','x+y=7 …(1)　　2x-y=2 …(2)','■加減法','(1)+(2) をすると、y が消える。','3x=9','x=3','(1)に代入して 3+y=7','y=4','答え　=x=3、y=4','■代入法','(1)を y=7-x に直して、(2)に代入する。','2x-(7-x)=2','2x-7+x=2','3x=9　よって x=3、y=4','答え　=x=3、y=4','■確かめ','(1) 3+4=7　○　　(2) 2×3-4=2　○','■気づいたこと','・符号がちがう文字があれば、加減法が速い。','・y=… の形があれば、代入法が使いやすい。','・代入するときは、かっこを忘れない。']},
{s:'数学',t:'100までの素数さがし',m:'「ふるい」のやり方で、素数を見つける。',b:['■素数とは','=1とその数だけで割り切れる、2以上の自然数','■やり方','1. 2から100までの数を書く。','2. 2を残して、2の倍数を消す。','3. 3を残して、3の倍数を消す。','4. 5と7も同じように消す。','■残った数（25個）','=2、3、5、7、11、13、17、19、23、29、','=31、37、41、43、47、53、59、61、67、','=71、73、79、83、89、97','■なぜ7まででよいのか','・10×10=100 なので、100までの素数でない数は、10以下の素数で割り切れるから。','■気づいたこと','・偶数の素数は、2だけ。','・3と5、11と13、17と19のように、2ちがいの組がある。','・このやり方は「エラトステネスのふるい」という。']},
{s:'数学',t:'一次関数を1つ調べる',m:'表・式・グラフのつながりをつかむ。',b:['■場面','水が4L入った水そうに、毎分2Lずつ入れる。','■表','x（分）　0　1　2　3　4','y（L）　 =4　6　8　10　12','■式','=y=2x+4','■読み取れること','傾き 2　=1分間に増える水の量','切片 4　=はじめに入っていた水の量','■グラフ（下に自分でかく）','点(0, 4)と点(3, 10)を通る直線をひく。','','','','','■使ってみる','20Lになるのは何分後か。','2x+4=20　　2x=16','答え　=8分後']},
{s:'英語',t:'英語で日記を書く',m:'過去形を使って、1日のことを書く。',b:['■My Diary','I got up at seven.','I had toast and milk for breakfast.','I went to the library with my friend.','We studied math there.','It was difficult, but we enjoyed it.','After that, I read a book at home.','I had a good day.','■日本語','7時に起きた。朝食にトーストと牛乳をとった。','友だちと図書館へ行き、数学を勉強した。','難しかったけれど、楽しかった。','そのあと、家で本を読んだ。いい一日だった。','■使った過去形','get → =got　　have → =had　　go → =went','study → =studied　　read → =read（レッド）','■使える表現','・after that　=そのあと','・have a good day　=いい一日を過ごす']},
{s:'英語',t:'不規則動詞を仲間分け',m:'変わり方で分けて、まとめて覚える。',b:['■3つとも同じ（A-A-A）','cut - cut - cut　=切る','put - put - put　=置く','■後ろ2つが同じ（A-B-B）','buy - bought - bought　=買う','make - made - made　=作る','find - found - found　=見つける','teach - taught - taught　=教える','■最初と最後が同じ（A-B-A）','come - came - come　=来る','run - ran - run　=走る','■全部ちがう（A-B-C）','see - saw - seen　=見る','write - wrote - written　=書く','speak - spoke - spoken　=話す','take - took - taken　=取る','■例文','This book was written by him.','=この本は彼によって書かれた。','■コツ','・声に出して、リズムで3回読む。']},
{s:'英語',t:'通じないカタカナ語',m:'日本で作られた言い方と、英語を比べる。',b:['■表にする','ノートパソコン　=laptop','コンセント　=outlet','シャープペンシル　=mechanical pencil','サラリーマン　=office worker','ペットボトル　=plastic bottle','フライドポテト　=French fries','ホッチキス　=stapler','アルバイト　=part-time job','■例文','I use a laptop at home.','=私は家でノートパソコンを使う。','Can I have some French fries?','=フライドポテトをもらえますか。','■気づいたこと','・consent は「同意」という意味の、別の言葉。','・アルバイトは、ドイツ語の Arbeit（仕事）からきた言葉。','・カタカナだから英語だ、とは限らない。']},
{s:'理科',t:'覚えておきたい元素記号',m:'身近なものとつなげて覚える。',b:['■気体になるもの','H　=水素','O　=酸素','N　=窒素　…空気の約78%','Cl　=塩素　…水道水の消毒','■金属','Fe　=鉄　…くぎ、フライパン','Cu　=銅　…10円玉、電線','Al　=アルミニウム　…1円玉','Ag　=銀　　　Au　=金','Mg　=マグネシウム　　Zn　=亜鉛','Na　=ナトリウム　　Ca　=カルシウム','■そのほか','C　=炭素　…えんぴつのしん','S　=硫黄','■書き方のきまり','・1文字目は大文字、2文字目は小文字。','・Cu を CU と書かない。','■組み合わせると','H₂O　=水　　CO₂　=二酸化炭素　　NaCl　=食塩']},
{s:'理科',t:'血液はどう流れるか',m:'心臓の4つの部屋と、流れる順を覚える。',b:['■心臓の4つの部屋','右心房・右心室・左心房・左心室','■肺循環（肺をまわる）','右心室 → 肺動脈 → 肺 → 肺静脈 → 左心房','はたらき　=酸素を受け取り、二酸化炭素を出す','■体循環（全身をまわる）','左心室 → 大動脈 → 全身 → 大静脈 → 右心房','はたらき　=酸素と養分をわたす','■血液の種類','動脈血　=酸素を多くふくむ','静脈血　=二酸化炭素を多くふくむ','■注意','・肺動脈には静脈血、肺静脈には動脈血が流れる。','・名前と中身が逆になるのは、ここだけ注意。','■血液の成分','赤血球　=酸素を運ぶ','白血球　=細菌などを分解する','血小板　=血液を固める','血しょう　=養分や不要なものを運ぶ']},
{s:'理科',t:'アボカドを種から育てる',m:'育て方をまとめ、育つようすを予想する。',b:['■用意するもの','アボカドの種、コップ、水、つまようじ3本','■育て方','1. 種を洗い、茶色い皮をきずつけないようにする。','2. とがったほうを上にする。','3. つまようじをさし、下の部分だけ水につける。','4. 明るい窓の近くに置き、水をこまめにかえる。','5. 根と芽がのびたら、土に植える。','■予想','先に出るのは　=根　だと思う。','理由：はじめに水を吸う必要があるから。','■わかったこと','・芽が出るまで、数週間から2か月ほどかかる。','・寒さが苦手なので、冬は室内がよい。','・家で実がなるには、何年もかかる。','■理科とのつながり','・発芽に必要なのは　=水・空気・適当な温度','・アボカドの種は、2枚の子葉に分かれている。']},
{s:'地理',t:'県名とちがう県庁所在地',m:'まちがえやすい18の都市を覚える。',b:['■北海道・東北','北海道　=札幌　　岩手　=盛岡　　宮城　=仙台','■関東','茨城　=水戸　　栃木　=宇都宮　　群馬　=前橋','埼玉　=さいたま（ひらがな）','神奈川　=横浜','■中部','石川　=金沢　　山梨　=甲府　　愛知　=名古屋','■近畿','三重　=津　　滋賀　=大津　　兵庫　=神戸','■中国・四国','島根　=松江　　香川　=高松　　愛媛　=松山','■九州','沖縄　=那覇','■気づいたこと','・九州は、沖縄のほかは県名と同じ。','・「松」がつく都市が3つある（松江・高松・松山）。','■覚え方','・三重の「津」と、滋賀の「大津」をセットで覚える。']},
{s:'地理',t:'時差を計算する',m:'経度の差から、外国の時刻を求める。',b:['■基本','地球は24時間で360°回る。','360÷24=15　よって　=経度15°で1時間の時差','日本の標準時　=東経135°（兵庫県明石市など）','■東経どうし','日本（東経135°）とエジプト（東経30°）','135-30=105　　105÷15=7','答え　=7時間（日本のほうが進んでいる）','■東経と西経','日本（東経135°）とニューヨーク（西経75°）','135+75=210　　210÷15=14','答え　=14時間（日本のほうが進んでいる）','■使ってみる','日本が1月10日午前9時のとき、ニューヨークは？','9時から14時間もどす。','答え　=1月9日午後7時','■注意','・東経どうしは引き算、東経と西経は足し算。','・夏は、サマータイムで1時間ずれる国がある。']},
{s:'歴史',t:'江戸の三大改革を比べる',m:'だれが、何をしたかを整理する。',b:['■享保の改革（1716年から）','中心の人　=徳川吉宗（8代将軍）','・目安箱を置き、公事方御定書を定めた。','・上げ米の制で、大名に米を納めさせた。','■寛政の改革（1787年から）','中心の人　=松平定信（老中）','・ききんに備えて、米をたくわえさせた。','・朱子学以外の学問を、幕府の学校で禁じた。','■天保の改革（1841年から）','中心の人　=水野忠邦（老中）','・株仲間を解散させた。','・江戸に出た農民を、村に帰した。','■似ているところ','=質素・倹約をすすめ、財政を立て直そうとした','■順番の覚え方','享保 → 寛政 → 天保　=「きょう・かん・てん」','■まちがえやすい','・株仲間を増やしたのは　=田沼意次']},
{s:'歴史',t:'錦帯橋はなぜ流されにくいか',m:'橋の歴史と工夫をまとめる。',b:['■基本','場所　=山口県の錦川','形　=5つのアーチが連なる木の橋','■歴史','1673年　=岩国藩主の吉川広嘉がかけた','1674年　洪水で流され、すぐにかけ直した。','1950年　台風による洪水で流された。','1953年　もとの形でかけ直された。','■なぜこの形にしたのか','・川に立つ柱を減らすと、水に流されにくい。','・両岸の間に石の台を4つ作り、アーチでつないだ。','■技術','・木を少しずつずらして重ね、アーチを作る。','・かけ直しを重ね、大工の技が受けつがれてきた。','■考えたこと','・古いものを残すには、作り直す技術も残す必要がある。']},
{s:'くらし',t:'食品ロスを減らすには',m:'原因を知り、家でできることを決める。',b:['■食品ロスとは','=まだ食べられるのに、捨てられる食べ物','■家で出る原因','1. 食べ残し','2. 使わないまま期限が切れる','3. 皮などを厚くむきすぎる','■2つの期限','消費期限　=安全に食べられる期限','賞味期限　=おいしく食べられる期限','・賞味期限は、過ぎてもすぐに食べられなくなるわけではない。','■できること','・買い物の前に、冷蔵庫を見る。','・すぐ使うものは、たなの手前から取る。','・食べられる量だけ、よそう。','■社会のしくみ','・余った食品を、必要な人へ届ける活動がある。','　=フードバンク']},
{s:'くらし',t:'防災リュックを考える',m:'必要なものを、理由といっしょに選ぶ。',b:['■命を守るもの','水　=1人1日3Lが目安','食べ物　=火を使わずに食べられるもの','いつも飲む薬　=すぐに手に入らないため','■身を守るもの','ライト　=停電に備える','軍手　=ガラスなどでけがをしない','ホイッスル　=居場所を知らせる','■情報と生活','携帯ラジオ　　モバイルバッテリー','簡易トイレ　　タオル　　マスク','■家族で決めておくこと','1. 集まる場所','2. 連絡の方法　=災害用伝言ダイヤル171','3. 家の近くの避難場所','■ポイント','・重すぎると逃げられない。背負って歩いてみる。','・半年に1回、期限と電池を確かめる。']}];
/* ── しくみ ── */
let jSub='',jCur=null,jLock=null;
const jNext=(key,n,ok)=>{                                 // 同じものが続かないよう、一巡するまで重ねない
  S[key]=(S[key]||[]).filter(i=>i<n);
  let c=[...Array(n).keys()].filter(i=>ok(i)&&!S[key].includes(i));
  if(!c.length){S[key]=S[key].filter(i=>!ok(i));c=[...Array(n).keys()].filter(ok)}
  const i=rnd(c);S[key].push(i);save();return i;
};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
function hint(){
  const h=HINTS[jNext('jh',HINTS.length,()=>true)],b=$('jgb');$('jgt').textContent='自学ノートのヒント';
  const d=el('div','card jh');d.append(el('p','sub',h[0]),el('h2','',h[1]),el('p','sub','こんな切り口で書けます'));
  const u=el('ul');h.slice(2).forEach(x=>u.append(el('li','',x)));d.append(u);
  const a=el('button','btn p','べつのヒント');a.onclick=hint;b.replaceChildren(d,a);b.scrollTop=0;
}
/* 選択肢がないと答えられない問題は、一問一答に使わない */
const jOK=q=>!/どれ|次の|あてはまる|正しい(?!送り仮名)|正しく|適切|とは限らない|ものは？$|文は？$|使う文|をつけない|例は？$/.test(q.question)&&q.question.length<=56&&q.explanation.length<=60;
const jW=25,jN=s=>Math.max(1,Math.ceil([...s].reduce((n,c)=>n+(c.charCodeAt(0)<256?.55:1),0)/jW));
const jRnd=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const jMix=(a,r)=>{a=a.slice();for(let i=a.length;i-->1;){const k=r()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a};
const jAble=x=>x.qs.filter(y=>jOK(y.q)).length>=4;
function quizUnit(x,r){                                    // 1つの単元から、一問一答の1ページ分（約30行）を組み立てる
  const s=x.s,b=[],m=s==='sugaku'?'考え方もいっしょに書いて、解き方を身につける。':s==='eigo'?'語順と形に気をつけて、書いて覚える。':'大事なことを、問題と答えの形で覚える。';let n=0,k=0;
  for(const {q} of jMix(x.qs.filter(y=>jOK(y.q)),r||Math.random)){
    const L=[`■問${k+1}　${q.question}`,'答え　='+q.choices[0],'・'+q.explanation],w=L.reduce((t,l)=>t+jN(l),0);
    if(n+w>24)continue;b.push(...L);n+=w;k++;
  }
  const p={quiz:1,s:SUBJ[s],t:x.unit.replace(/^第\d部 第\d章 (第\d節 )?/,''),m,b};p.one=quizOnes(x,p,r||Math.random);return p;
}
function quizPage(s){                                      // 今習っているあたりの単元から選ぶ
  const u=units(s),h=here(s),c=u.slice(isG2()?Math.max(0,h-3):0,h+1).filter(jAble);
  if(!c.length)return null;
  const x=(isG2()?c:shuf(c)).find(y=>!(S.ju||[]).includes(y.s+y.unit))||rnd(c);S.ju=[...(S.ju||[]),x.s+x.unit].slice(-40);save();
  return quizUnit(x);
}
const jKey=()=>jSub==='kurashi'?'くらし':SUBJ[jSub],jIn=n=>!jSub||n===jKey();
/* まとめノートの全部：notes.js の18枚と、単元ごとの NB。NB の確かめ問題は、その単元の問題から2問つける */
/* ひとことは、そのページの内容にそろえる。ノートと見本は書き下ろし（hitokoto.txt）。
   一問一答は、同じ単元のノートのひとことを順番を変えて使う。ノートのない単元だけ、答えの言葉から作る */
const jWord=t=>/^[一-龥々ァ-ヶー]{3,9}$/.test(t),ONEW=[w=>`「${w}」が、すぐ言えるようになった。`,w=>`「${w}」は、もう一度見直したい。`,w=>`今日いちばん覚えたいのは「${w}」。`,w=>`「${w}」を、人に説明できるようにしたい。`];
function quizOnes(x,p,r){
  const n=NB.find(n=>n.x===x);if(n)return [n.one[1],n.one[0]];
  const w=jMix([...new Set(p.b.filter(l=>l.startsWith('答え')).map(l=>l.split('=').slice(1).join('=')))].filter(jWord),r),k=r()*4|0;
  const m=x.unit.match(/（([^）]*)）$/),t=(m&&x.s==='eigo'?m[1]:p.t.split('：').pop().replace(/（.*$/,'').replace(/^[０-９]+ /,'').split(' ').pop()).trim();
  return [...w.slice(0,3).map((y,i)=>ONEW[(k+i)%4](y)),`「${t}」の問題が、前より解けた。`,`「${t}」を、明日もう一度見直したい。`].slice(0,3);
}
const UN={};SK.forEach(s=>[...U1[s],...U2[s]].forEach(x=>UN[x.g+s+x.unit]=x));
NB.forEach((n,i)=>{
  n.sk=n.s;n.s=SUBJ[n.sk];n.x=UN[n.g+n.sk+n.u]||UN[n.g+n.sk+n.u.replace('資料の活用','データの活用').replace('・近似値','')];
  const q=n.x?jMix(n.x.qs.filter(y=>jOK(y.q)&&y.q.question.length<=40&&y.q.choices[0].length<=24),jRnd(i+7)).slice(0,2):[];
  if(q.length)n.b.push(['h','確かめ問題'],...q.map(y=>['q',y.q.question,`[[${y.q.choices[0]}]]`]));
});
NOTES.forEach(n=>n.g=1);PAGES.forEach((p,i)=>p.one=HK[i]);
const AN=[...NOTES,...NB];
/* 中1のノートが入る月：0＝2学期まで、1〜3＝1〜3月（設定の区切りに合わせる）。中2は単元の月 */
const jMo=n=>{if(n.mo)return n.mo;if(n.g===2)return n.m2;const s=n.sk,i=U1[s].indexOf(n.x);return cuts(s).filter(c=>i>=c).length};
const jMon=()=>isG2()?0:part()-1;

/* ── 今日の1ページ ── 2026/12/25 から 2028/3/31 までの平日すべてに、ちがうページを1つずつ割り当てる。
   その月に習う単元のまとめノート → その月の単元の一問一答 → まだ使っていない前の月のページ、の順で埋める */
const jDay=()=>{const d=new Date();if(!window.AVOCADO_SIM)return d;const m=(window.AVOCADO_SIM+2)%12,t=new Date(m<3?2028:2027,m,Math.min(28,d.getDate()));while(t.getDay()%6===0)t.setDate(t.getDate()+1);return t};
let PLAN=null;
function plan(){
  if(PLAN)return PLAN;PLAN={};
  const robin=(a,k)=>{const g=SK.map(s=>a.filter(p=>p.sk===s)),o=[];for(let i=0;g.some(x=>x.length);i++){const l=g[(i+k)%6];if(l.length)o.push(l.shift())}return o};
  const key=n=>n.sk||SK.find(s=>SUBJ[s]===n.s),N=AN.map((n,i)=>({k:'n'+i,sk:key(n),g:n.g,mo:jMo(n)}));
  const Q=SK.flatMap(s=>[...U1[s],...U2[s]].filter(jAble).map(x=>({k:'q'+x.g+x.s+x.unit,sk:s,g:x.g,x,mo:x.g===2?x.m:cuts(s).filter(c=>U1[s].indexOf(x)>=c).length})));
  const used=new Set(),take=a=>{const p=a.find(p=>!used.has(p.k));if(p)used.add(p.k);return p};
  const rev=robin(N.filter(p=>p.g===1&&!p.mo),0),L={},back=[];
  const d=new Date(2026,11,25,12),end=new Date(2028,2,31,13);let w=0;
  for(;d<=end;d.setDate(d.getDate()+1)){
    if(d.getDay()%6===0)continue;
    const y=d.getFullYear(),m=d.getMonth()+1,id=y+'-'+m,g=y===2028||y===2027&&m>3?2:1;w++;
    if(!L[id]){const f=p=>p.g===g&&p.mo===m;L[id]={n:robin(N.filter(f),m),q:robin(Q.filter(f),m)};back.push(L[id])}
    let p;
    if(g===1)p=(m===12||m===1&&d.getDate()<8||w%3===0)?take(rev)||take(L[id].n):take(L[id].n)||take(rev);   // 冬休みは2学期の復習。1〜3月も3日に1回は復習
    else p=take(L[id].n);
    p=p||take(L[id].q);
    for(const b of back)p=p||take(b.n)||take(b.q);
    p=p||take(rev)||take(N)||take(Q);
    PLAN[day(d)]=p;
  }
  return PLAN;
}
function today(){                                          // 今日のページ。土日はないので null
  const p=plan()[day(jDay())];if(!p)return null;
  return p.k[0]==='n'?AN[+p.k.slice(1)]:quizUnit(p.x,jRnd(parseInt(day(jDay()).replace(/-/g,''),10)));
}
let jTd=false;
function openToday(){jSub='';const p=today();jTd=!!p;if(p){jCur=p;drawPage()}else page()}
function page(){
  const r=Math.random(),g=isG2()?2:1,mo=isG2()?jDay().getMonth()+1:jMon();let p=null;jTd=false;
  const at=n=>g===2?(n.g===1?-1:sm(jMo(n))):jMo(n),now=g===2?sm(mo):mo;      // 学年のはじめからの順番。まだ習っていない月は出さない
  const nt=AN.map((n,i)=>i).filter(i=>jIn(AN[i].s)&&AN[i].g<=g&&(g===1?(mo===0||at(AN[i])<=mo):at(AN[i])<=now)),cur=nt.filter(i=>at(AN[i])===now&&AN[i].g===g&&!(S.jn||[]).includes(i));
  if(cur.length&&r<.7)p=AN[jNext('jn',AN.length,i=>cur.includes(i))];
  else if(nt.length&&r<.8)p=AN[jNext('jn',AN.length,i=>nt.includes(i))];
  else if(jSub!=='kurashi'&&r<.92)p=quizPage(jSub||rnd(SK));
  if(!p){const own=PAGES.map((q,i)=>i).filter(i=>jIn(PAGES[i].s));p=PAGES[jNext('jp',PAGES.length,i=>own.includes(i))]}
  jCur=p;drawPage();
}
/* まとめノートの部品。[[ ]] は隠すマーカー、{v1} は図 */
const jEsc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/&lt;br&gt;/g,'<br>'),
  jT=t=>jEsc(t).replace(/\[\[(.+?)\]\]/g,'<mark role="button" tabindex="0">$1</mark>').replace(/\{(\w+)\}/g,(m,k)=>FIG[k]||m),jP=a=>a.map(x=>`<p>${jT(x)}</p>`).join('');
const jBox={pt:['ここがポイント','M12 3l2.6 5.6 6 .7-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.7z'],wn:['まちがえやすい','M12 4l9 16H3zM12 10v4M12 17v.1'],mm:['メモ','M4 20l1-4L16 5l3 3L8 19zM14 7l3 3']};
const jIc=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function jBlocks(b){
  let h=0,q=0;
  return b.map(([k,...a])=>{
    if(k==='h'){h++;q=0;return `<h3><i>${h}</i><span>${jT(a[0])}</span></h3>`}
    if(k==='p')return jP(a);
    if(k==='fig')return `<div class="nfig">${FIG[a[0]]}</div>`;
    if(jBox[k])return `<div class="nbox ${k}"><b>${jIc(jBox[k][1])}${jBox[k][0]}</b>${jP(a)}</div>`;
    if(k==='q')return `<div class="nq"><span>${'①②③'[q++]}</span><div>${jP(a)}</div></div>`;
    if(k==='fl')return `<div class="nfl">${a.map(([t,...l])=>`<div><em>${jT(t)}</em>${jP(l)}</div>`).join(`<span>${jIc('M12 3v17M5 13l7 7 7-7')}</span>`)}</div>`;
    if(k==='st')return `<div class="nst">${a.map(([t,x])=>`<b>${jT(t)}</b><p>${jT(x)}</p>`).join('')}</div>`;
    if(k==='vs')return `<div class="nvs">${a.map(([t,f,...l])=>`<div><b>${jT(t)}</b>${f?FIG[f]:''}${jP(l)}</div>`).join('')}</div>`;
    if(k==='tb'){const n=a[0].length,g=n===2?'2fr 3fr':a[0][0]===''||a[0].length===5||a.some(r=>/\{/.test(r[1]))?`66px repeat(${n-1},minmax(0,1fr))`:`repeat(${n},minmax(0,1fr))`,hd=!a.some(r=>/\{/.test(r[1]))&&n<5;
      return `<div class="ntb" style="grid-template-columns:${g}">${a.map((r,i)=>r.map((c,x)=>`<div class="${x?'':'l'}${i?'':' f'}${hd&&!i?' l':''}">${jT(c)}</div>`).join('')).join('')}</div>`}
    return '';
  }).join('');
}
/* マーカーの所は隠しておき、タップで出し入れする。一問一答の解説（jex）は答えがわかってしまうので、答えといっしょに出す */
const jSet=(m,on)=>{
  m.classList.toggle('on',on);m.setAttribute('aria-pressed',on);m.setAttribute('aria-label',on?m.textContent:'かくれています。タップで表示');
  const x=m.parentNode&&m.parentNode.nextElementSibling;if(x&&x.classList.contains('jex')){x.classList.toggle('on',on);x.setAttribute('aria-hidden',!on)}
};
const jMark=v=>{const m=el('mark','',v);m.setAttribute('role','button');m.tabIndex=0;return m};
function drawPage(){
  const p=jCur,b=$('jgb'),c=el('div','chips');$('jgt').textContent='丸写し見本';
  [['*','今日の1ページ'],['','おまかせ'],...SK.map(s=>[s,SUBJ[s]]),['kurashi','くらし']].forEach(([k,n])=>{if(k==='*'&&!today())return;const on=k==='*'?jTd:!jTd&&k===jSub,x=el('button',on?'on':'',n);x.setAttribute('aria-pressed',on);x.onclick=()=>{if(k==='*')return openToday();jSub=k;page()};c.append(x)});
  // 題材を選ぶ：まとめノート、そのほかの見本の順
  const se=el('select','fld jse');se.setAttribute('aria-label','題材をえらぶ');se.append(new Option('題材をえらぶ',''));
  const G=g=>AN.map((q,i)=>[q,i]).filter(([q])=>q.g===g&&jIn(q.s)),grp=(t,L,z)=>{const o=el('optgroup');o.label=t;L.forEach(([q,i])=>o.append(new Option((jSub?'':q.s+'　')+q.t,z+i,false,q===p)));if(o.children.length)se.append(o)};
  if(isG2())[4,5,6,7,9,10,11,12,1,2,3].forEach(m=>grp('中2 '+m+'月',G(2).filter(([q])=>q.m2===m),'n'));
  ['2学期まで','1月','2月','3月'].forEach((t,m)=>grp('中1 '+t,G(1).filter(([q])=>jMo(q)===m),'n'));
  grp('そのほか',PAGES.map((q,i)=>[q,i]).filter(([q])=>jIn(q.s)),'p');
  se.onchange=()=>{const v=se.value;if(v){jCur=(v[0]==='n'?AN:PAGES)[+v.slice(1)];jTd=false;drawPage()}};
  const n=el('div','note'),ln=(cls,t)=>{const e=el('p',cls);
    // 「=」のうしろがマーカー。式の = と区別するため、行頭か空白のあとの = だけを印とみなす
    const r=/(^|[\s　○])=([^　]*(?:　(?![^\s　]*　?=)[^=　]*)*)/g;let last=0,m;
    while((m=r.exec(t))){e.append(t.slice(last,m.index+m[1].length));const v=m[2].replace(/　+$/,'');e.append(jMark(v),m[2].slice(v.length));last=r.lastIndex}
    e.append(t.slice(last)||(last?'':'\u00a0'));n.append(e);return e};
  const d=jDay();n.innerHTML=`<div class="nhd"><span>${d.getMonth()+1}月${d.getDate()}日（${'日月火水木金土'[d.getDay()]}）</span><span>${p.s}</span></div><h2><span>${jEsc(p.t)}</span></h2><p>めあて：${jEsc(p.m)}</p>`;
  if(Array.isArray(p.b[0]))n.insertAdjacentHTML('beforeend',jBlocks(p.b));
  else{let k=0;p.b.forEach(x=>{if(x[0]==='■'){const h=el('h3','',p.quiz?x.slice(1).replace(/^問\d+　/,''):x.slice(1));h.prepend(el('i','',++k));n.append(h)}else ln(p.quiz&&x[0]==='・'?'jex':'',x)})}
  n.insertAdjacentHTML('beforeend',`<div class="nme">${jIc('M5 4h14v16H5zM8 12l3 3 5-6')}今日のひとこと</div><p>&nbsp;</p>`);
  const pk=el('div','card jpk'),ul=el('ul');p.one.forEach(t=>ul.append(el('li','',t)));   // ひとことはノートには書いておかず、下にヒントとして並べる
  pk.append(el('h2','','ひとことのヒント'),ul,el('p','sub','そのまま写しても、少し変えても大丈夫です。'));
  const ms=[...n.querySelectorAll('mark')],al=el('button','btn ja'),sync=()=>{al.textContent=ms.every(m=>m.classList.contains('on'))?'ぜんぶかくす':'ぜんぶ見せる'};
  const tap=e=>{const l=e.target.closest('p'),k=l?l.querySelectorAll('mark'):[],m=e.target.closest('mark')||(k.length===1?k[0]:null);if(m){jSet(m,!m.classList.contains('on'));sync()}};
  n.onclick=tap;n.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.tagName==='MARK'){e.preventDefault();tap(e)}};
  al.onclick=()=>{const on=!ms.every(m=>m.classList.contains('on'));ms.forEach(m=>jSet(m,on));sync()};ms.forEach(m=>jSet(m,false));sync();
  const a=el('button','btn p','べつの見本');a.onclick=page;
  b.replaceChildren(c,se,el('p','sub jn','黄色をタップすると、言葉が出ます。もう一度タップすると、かくれます。'),al,n,pk,a);b.scrollTop=0;jSnap();
}
/* 図や囲みのあとの文字が罫線に乗るよう、高さを32pxの倍数にそろえる */
function jSnap(){const n=document.querySelector('.note');if(!n||!n.offsetHeight)return;
  for(const e of n.children)if(/^(nbox|ntb|nvs|nfl|nfig|nst)/.test(e.className)){e.style.marginBottom='0px';const y=e.offsetTop-n.offsetTop+e.offsetHeight+(/nbox/.test(e.className)?0:4);e.style.marginBottom=Math.ceil(y/32)*32-y+(/nbox/.test(e.className)?0:4)+'px'}}
addEventListener('resize',jSnap);if(document.fonts)document.fonts.ready.then(jSnap);
const lock=async()=>{try{jLock=await navigator.wakeLock.request('screen')}catch(e){}},unlock=()=>{if(jLock)jLock.release().catch(()=>{});jLock=null};
$('go-h').onclick=()=>{hint();show('jg')};
$('go-p').onclick=()=>{openToday();show('jg');jSnap();lock()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&at==='jg'&&jCur&&$('jgt').textContent==='丸写し見本')lock()});
