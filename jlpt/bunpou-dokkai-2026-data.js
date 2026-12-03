/* Data soal JLPT N3 2026 · 文法・読解 (38 soal).
   Sumber: materi/jlpt n3 2026.txt — bobot sama dengan versi 2025:
   文法 & ★ 1 poin/soal, 文章の文法 1,4 poin, 短文 3, 中文 3,5, 長文 4,5, 情報検索 4,5. */
window.JLPT_DECK = {
    id: 'bunpou-dokkai-2026',
    intro: [
        'Soal 文法・読解 dari catatan JLPT N3 2026: 18 soal bunpou (termasuk 5 soal ★), 4 soal 文章の文法, lalu 16 soal dokkai.',
        'Poin mengikuti rumus yang sama dengan 2025: 1 poin per soal bunpou/★, 1,4 poin untuk 文章の文法, 3 poin 短文, 3,5 poin 中文, 4,5 poin 長文 dan 情報検索.'
    ],
    formula: [
        { label: '18 soal Bunpou dasar & susun kalimat (★) × 1 poin', points: '18 poin' },
        { label: '4 soal 文章の文法 (Bunshō Bunpou) × 1,4 poin', points: '5,6 poin' },
        { label: 'Tanbun (bacaan pendek, 4 soal) × 3 poin', points: '12 poin' },
        { label: 'Chūbun (bacaan sedang, 6 soal) × 3,5 poin', points: '21 poin' },
        { label: 'Chōbun (bacaan panjang, 4 soal) × 4,5 poin', points: '18 poin' },
        { label: 'Jōhō Kensaku (pencarian info, 2 soal) × 4,5 poin', points: '9 poin' }
    ],
    passages: {
        p19: {
            title: '文章の文法 — 好きな店',
            html:
                '<p style="text-align:center;font-weight:700">好きな店<br><span style="font-size:12px;font-weight:600;color:#9ca3af">ジラール カミラ</span></p>' +
                '<p>先月、南町で「さくら書店」という本屋を見つけました。お店に入ってすぐに、さくら書店は私が行ったことがある本屋とは少し違うことに気がつきました。本以外の商品もたくさん［19］。店内を歩いてみて、それらは本の内容と関係がある商品だとわかりました。［20］、料理の本のコーナーには鍋やお皿が置いてありました。旅行のガイドブックの近くにはかばんやタオルがあり、ある絵本の横にはその絵本の絵がかかれたノートやTシャツがありました。店内を見るのは、とても楽しかったです。</p>' +
                '<p>あるコーナーに、かわいいカップが置いてありました。そこはコーヒーについての本があるコーナーでした。私はコーヒーは好きですが、コーヒーの本を読んだことはありませんでした。いろいろなコーヒーについて紹介している本があったので、私はその本を［21］。最近、家でよく読んでいます。私はコーヒーに少し詳しくなりました。</p>' +
                '<p>さくら書店へ行くと、ほかの本屋では気がつかないような本を発見することができます。それ［22］楽しくて、私はさくら書店によく行くようになりました。今、私がいちばん好きなお店です。</p>'
        },
        p23: {
            title: '短文 — 「リサイクル本棚」のご案内',
            html:
                '<p style="text-align:center;font-weight:700">「リサイクル本棚」のご案内</p>' +
                '<p>今村図書館には「リサイクル本棚」があります。不要になった図書館の本と、利用者の皆様が持ってきてくださった本が置いてあります。この本棚の本は、自由に持ち帰ることができます。</p>' +
                '<p>場所：図書館入り口右側<br>持ち帰れる本の数：1回5冊まで<br>※受付に声をかける必要はありません。</p>' +
                '<p>不要になった本があれば、ぜひお持ちください。持ってきてくださった方は、直接本棚に置かず、受付にお持ちください。よろしくお願いいたします。</p>' +
                '<p style="text-align:right;font-size:13px;color:#9ca3af">今村図書館</p>'
        },
        p24: {
            title: '短文 — ラーメン屋での呼び方',
            paragraphs: [
                '友達とラーメン屋に行ったとき、面白いことを教えてもらった。',
                '注文のとき、私は遠くにいる店員を大きい声で「すみませーん」と呼んだのだが、気づいてもらえなかった。次に、それを見た友達が「お願いしまーす」と言って呼んだ。すると、店員は気がついて、注文を聞きに来てくれた。友達の話では、「せー」よりも「まー」と伸ばすほうが、口が開いて声が響くので、遠くに届きやすくなる。だから、店員が遠くにいるときは、こう呼ぶといいそうだ。'
            ]
        },
        p25: {
            title: '短文 — 大学国際センターからのメール',
            html:
                '<p>エレナ・バスケス様</p>' +
                '<p>先日は、大学新聞の卒業生インタビューへのご協力、ありがとうございました。エレナさんが日本の企業で頑張っていらっしゃる様子がよくわかりました。</p>' +
                '<p>話していただいたことを記事にしましたので、このメールと一緒にお送りします。すみませんが、内容を確認していただけませんか。また、当日撮った写真も4枚送りますので、記事に載せたい写真を2枚選んで、写真の番号をお知らせください。よろしくお願いいたします。</p>' +
                '<p style="text-align:right;font-size:13px;color:#9ca3af">高木大学 国際センター<br>横山夏子</p>'
        },
        p26: {
            title: '短文 — 町の名前「船橋」',
            paragraphs: [
                '私が住んでいる町の名前は「船橋」という。この名前の歴史は、少し変わっている。普通日本で、名前に「橋」がつく町には、過去に同じ名前の橋があったか、現在もある場合が多い。例えば、東京の「日本橋」という町には、日本橋という橋がある。しかし、私の町には、昔から船橋という橋はない。川は流れているが、昔は水量が多くて橋が作れず、小さな船を並べて橋の代わりにしていた。それで、この名前がついたのだそうだ。'
            ]
        },
        p27: {
            title: '中文 — 「最後の一つ」という言葉',
            paragraphs: [
                '私は今年、デパートの洋服売り場で働き始めました。ある日、お客様が人気のあるスカートを見て、買うかどうか迷っていたので、「それは最後の一つなんですよ。」と声をかけてみました。お客様は少し考えたあと、「そう言われて慌てて買って、失敗したことがあるから。」と言って、店を出て行きました。買ってもらえるように言った言葉だったのに、逆効果だったようです。それから私は、「最後の一つ」と言わないようにしました。',
                '昨日、仕事の帰りに、靴屋に行きました。気に入った靴が高くて、買うのを迷いましたが、結局それにしました。会計のあと、店員が「人気のある商品で、これが最後の一つだったんです。」と言いました。それを聞いて、私は買ってよかったと感じました。',
                '私は、二つの経験から、同じ「最後の一つ」という言葉でも、いつ言われるかによって感じ方が違うことに気がつきました。この言葉は、客に買わせるための言葉ではなく、（　　　）として使えるのです。'
            ]
        },
        p30: {
            title: '中文 — 都会の落葉樹',
            paragraphs: [
                '秋から冬にすべての葉を落とす木を落葉樹という。しかし、都会の道路に植えられている落葉樹の中には、冬になってもなかなか葉を落とさない木があることが、最近、報告されている。',
                '一般的に落葉樹は、厳しい冬を越すために、枝から葉を落として水や栄養が葉に使われないようにする。その時期がいつになるかは、太陽が出ている時間の長さによって決まる。冬が近くなって、太陽が出ている時間がだんだん短くなり、ある時間よりも短くなると、落葉樹は葉を落とし始めるのだ。',
                'それなら、都会の落葉樹の中に、冬になってもなかなか葉を落とさない木があるのはなぜなのだろうか。実は、そのような木は、道路の電灯がついていたせいで、夜も光を浴び続けていた。電灯の光を日光と間違えて、日の長い季節がまだ続いていると感じていたのだ。',
                '電灯のない都会はない。都会の環境では、落葉樹は自然の中と同じようには生きられないのかもしれない。'
            ]
        },
        p33: {
            title: '長文 — 赤ちゃんの泣き声と眠り',
            paragraphs: [
                '赤ちゃんは、よく泣くのが普通だ。生まれたばかりの赤ちゃんの泣き声は、まだあまり大きくないので、かわいいと思える。しかし、夜、赤ちゃんが泣き続けてなかなか眠らないと、親は疲れとストレスがたまってくる。親なら誰でも経験することだが、最近、日本では①それを解決するのに役に立つ研究が進んでいる。赤ちゃんが泣くことと眠ることについての研究だ。',
                '研究では、泣いている赤ちゃんの多くは、親が抱いて歩くとおとなしくなることがわかった。それは、自然の中で生きる動物を見れば、納得できる。動物の親は、近くに危険な動物がいたら、子供を安全な場所に運ぼうとする。このときに騒ぐと見つかってしまうので、親に運ばれている間、子供は自然におとなしくなるのだ。人間の赤ちゃんも動物の子供と②同じなのだと考えられる。',
                '抱いて5分ぐらい歩くと、赤ちゃんは寝始めることが多い。その後、すぐにベッドに移すのではなく、抱いたままいすに座って、深く眠るまで8分ぐらい待ってから移すと、目を覚ましにくいこともわかった。ここで一つ、意外な注意点がある。赤ちゃんを置くとき、多くの親は、起こさないように、ゆっくり静かに置こうとする。しかし、研究では、ゆっくり置くより速く置いたほうが目を覚ましにくいことがわかった。赤ちゃんは、親が体から自分を離してベッドに移そうとしている間に、状態の③変化を感じる。変化を長く感じていると目を覚ましてしまうので、その時間は短いほうがいいのだ。',
                '泣いている赤ちゃんを眠らせたいときには、この研究でわかった方法が役に立つだろう。'
            ]
        },
        p37: {
            title: '情報検索 — テニス教室の募集',
            html:
                '<p style="text-align:center;font-weight:700">木原市健康センター「テニス教室」募集のお知らせ</p>' +
                '<p>【教室の期間】4月19日(月)〜7月17日(土)<br>【定員】各クラス8名　【クラスの種類】初級、中級、上級<br>【申し込み期間】3月15日(月)〜3月31日(水)</p>' +
                '<p>【申し込み方法】<br>・窓口、またはインターネットで申し込みができます。<br>※期間中でも、定員になったクラスは募集を終了します。定員になったかどうかの確認は、電話でも可能です。</p>' +
                '<p>【支払い期間】3月15日(月)〜4月3日(土)<br>【支払い方法】<br>・支払い期間内に、窓口で料金を支払ってください。期間内に支払われなければ、キャンセルになります。<br>・窓口で申し込む場合、料金も一緒に支払うことが可能です。</p>' +
                '<p>【キャンセル待ちについて】<br>・募集が終了したクラスでも、キャンセルが出た場合に申し込みが可能になる、「キャンセル待ち」ができます。ご希望の方は、窓口に伝えてください。申し込みが可能になった方には、4月10日(土)までに電話で連絡をします。</p>' +
                '<p>【その他】<br>・テニスの経験がない方は「初級」クラスに申し込んでください。</p>' +
                '<p style="font-weight:700;margin-top:12px">4月〜7月のクラス（各クラス60分）</p>' +
                '<table><thead><tr><th>クラス名</th><th>曜日</th><th>開始時間</th><th>種類</th><th>料金</th></tr></thead><tbody>' +
                '<tr><td>A</td><td>月</td><td>19:00</td><td>初級</td><td>18,000円</td></tr>' +
                '<tr><td>B</td><td>月</td><td>20:00</td><td>上級</td><td>20,000円</td></tr>' +
                '<tr><td>C</td><td>水</td><td>19:00</td><td>初級</td><td>18,000円</td></tr>' +
                '<tr><td>D</td><td>水</td><td>20:00</td><td>中級</td><td>18,000円</td></tr>' +
                '<tr><td>E</td><td>金</td><td>18:00</td><td>初級</td><td>18,000円</td></tr>' +
                '<tr><td>F</td><td>金</td><td>19:00</td><td>中級</td><td>18,000円</td></tr>' +
                '<tr><td>G</td><td>土</td><td>15:00</td><td>中級</td><td>20,000円</td></tr>' +
                '<tr><td>H</td><td>土</td><td>17:00</td><td>上級</td><td>22,000円</td></tr>' +
                '<tr><td>I</td><td>土</td><td>19:00</td><td>初級</td><td>20,000円</td></tr>' +
                '</tbody></table>' +
                '<p style="margin-top:12px;font-size:13px;color:#9ca3af">木原市健康センター　住所：木原市中町5-2<br>電話：021-889-9725　平日・土曜：9:00〜22:00　日曜・祝日・休み<br>ホームページ：https://kihara.lg.jp/kenkou/tennis</p>'
        }
    },
    sections: [
        {
            title: '問題1 — （　）に入れるのに最もよいもの（文法）',
            points: 1,
            items: [
                {
                    n: 1, tag: '文法', answer: 2,
                    text: '私は、子どものための料理教室を開いている。料理の楽しさを子どもたち（　　　）知ってほしいと思っているからだ。',
                    choices: ['を', 'に', 'と', 'へ'],
                    notes: [
                        'を menandai objek dari 知る, tetapi di sini yang diharapkan tahu adalah 子どもたち, jadi tidak bisa を.',
                        'Benar. 〜に知ってほしい = ingin agar (orang) mengetahui 〜. Penerima ditandai に.',
                        'と menandai kutipan atau lawan bicara dalam 話す, tidak dipakai untuk penerima di pola ini.',
                        'へ menunjukkan arah gerak (ke arah), bukan penerima pengetahuan.'
                    ]
                },
                {
                    n: 2, tag: '文法', answer: 1,
                    text: '昨日、花野市で人気バンド「XZ」のコンサートが行われ、会場には10代、20代の若者（　　　）中心にたくさんの客が集まった。',
                    choices: ['を', 'に', 'が', 'の'],
                    notes: [
                        'Benar. 〜を中心に = berpusat pada 〜, mayoritas 〜. 若者を中心に = sebagian besar anak muda.',
                        'に — pola bakunya を中心に; 中心に sudah mengandung に sehingga tidak dipakai dua kali.',
                        'が menandai subjek, tidak bisa menggabungkan 若者 dengan 中心に.',
                        'の akan berarti \"di tengah-tengah anak muda\" (pusat mereka), bukan \"berpusat pada anak muda\".'
                    ]
                },
                {
                    n: 3, tag: '文法', answer: 3,
                    text: '兄は、うちから歩いて10分（　　　）高校に通っている。',
                    choices: ['ごろで', 'ごろの', 'ぐらいで', 'ぐらいの'],
                    notes: [
                        'ごろ dipakai untuk titik waktu (3時ごろ), bukan untuk lama waktu 10分.',
                        'ごろの sama salahnya, ditambah の yang menuntut kata benda setelahnya.',
                        'Benar. ぐらいで = sekitar (lama waktu) + で penanda waktu yang diperlukan: 歩いて10分ぐらいで通っている.',
                        'ぐらいの butuh kata benda setelahnya (10分ぐらいの距離), sedangkan di sini langsung 高校に通う.'
                    ]
                },
                {
                    n: 4, tag: '文法', answer: 4,
                    text: '3か月前から週に2回、コンビニでアルバイトをしている。覚えることが多くて最初は大変だったが、（　　　）仕事に慣れてきた。',
                    choices: ['結局', 'さっき', '今にも', 'ようやく'],
                    notes: [
                        '結局 = akhirnya (setelah berbagai hal, sering bernada menyerah/negatif), tidak cocok untuk proses menjadi terbiasa.',
                        'さっき = tadi/baru saja (penanda waktu), tidak menyatakan proses yang panjang.',
                        '今にも = sebentar lagi akan (biasanya dengan 〜そうだ), tidak dipakai untuk hal yang sudah terjadi.',
                        'Benar. ようやく = akhirnya (setelah usaha/waktu yang lama). ようやく慣れてきた = akhirnya mulai terbiasa.'
                    ]
                },
                {
                    n: 5, tag: '文法', answer: 3,
                    text: 'うちの近くにあるラーメン屋は、とても人気があって、いつ食べに（　　　）込んでいる。',
                    choices: ['行って', '行けば', '行っても', '行くのに'],
                    notes: [
                        '行って — 「いつ行って込んでいる」tidak gramatikal; いつ tidak bisa diikuti bentuk て sederhana.',
                        '行けば menyatakan syarat (kalau pergi), tidak cocok dengan いつ yang berarti kapan pun.',
                        'Benar. いつ〜ても = kapan pun 〜. いつ行っても込んでいる = kapan pun pergi, selalu penuh.',
                        '行くのに menyatakan \"walaupun pergi\" atau \"untuk pergi\", tidak membentuk pola いつ〜ても.'
                    ]
                },
                {
                    n: 6, tag: '文法', answer: 2,
                    text: '妹は飛行機が好きだ。飛行機を見る（　　　）毎週空港へ通っている。',
                    choices: ['ときだけに', 'ためだけに', 'ときにしか', 'ためにしか'],
                    notes: [
                        'ときだけに — pola ini tidak ada; とき menyatakan waktu, bukan tujuan.',
                        'Benar. ためだけに = hanya untuk (tujuan). 見るためだけに通っている = pergi hanya untuk melihat.',
                        'ときにしか — しか harus diikuti predikat negatif, sedangkan di sini 通っている (positif).',
                        'ためにしか juga butuh predikat negatif (通っていない), bukan 通っている.'
                    ]
                },
                {
                    n: 7, tag: '文法', answer: 4,
                    text: 'A「駅前にオープンしたパン屋、今セールしてるって知ってた？」\nB「ううん、パン屋が（　　　）知らなかったよ。」',
                    choices: ['できたのも', 'できたのは', 'できるのか', 'できたのを'],
                    notes: [
                        'できたのも — も menandai \"juga\", bukan objek dari 知る, jadi kalimat tidak lengkap.',
                        'できたのは — は menandai topik, sehingga tidak ada objek untuk 知らなかった.',
                        'できるのか — か membentuk pertanyaan; isinya bukan pertanyaan melainkan fakta yang tidak diketahui.',
                        'Benar. できたのを = の menominalkan klausa 「パン屋ができた」 + を sebagai objek 知らなかった.'
                    ]
                },
                {
                    n: 8, tag: '文法', answer: 3,
                    text: '（パーティーで）\n田中「山下先生、お久しぶりです。また先生に（　　　）うれしいです。」\n山下「ああ、田中さん、お元気でしたか。」',
                    choices: ['拝見できて', 'ご覧になれて', 'お目にかかれて', 'お会いになれて'],
                    notes: [
                        '拝見する adalah bentuk hormat untuk \"melihat\" (benda/karya), bukan untuk bertemu orang.',
                        'ご覧になる adalah bentuk hormat untuk \"melihat\" yang dilakukan orang lain, bukan bertemu.',
                        'Benar. お目にかかる = bentuk hormat dari 会う (bertemu). お目にかかれて = bisa bertemu (dengan hormat).',
                        'お会いになる menghormati subjek kalimat; di sini subjeknya田中 (saya), jadi tidak tepat.'
                    ]
                },
                {
                    n: 9, tag: '文法', answer: 2,
                    text: '昨日美容院に行ったのだが、予約した時間に着いたのに、30分以上（　　　）。',
                    choices: ['待たれた', '待たされた', '待たせてやった', '待ってくれた'],
                    notes: [
                        '待たれた adalah pasif biasa (ditunggu), tidak menyatakan rasa \"terpaksa menunggu\".',
                        'Benar. 待たされた = kausatif-pasif: terpaksa menunggu (oleh orang lain). Cocok dengan keluhan 「着いたのに」.',
                        '待たせてやった berarti \"(saya) membiarkan (orang lain) menunggu\" — arahnya terbalik.',
                        '待ってくれた berarti \"(orang) menunggu untuk saya\", bukan keluhan karena lama menunggu.'
                    ]
                },
                {
                    n: 10, tag: '文法', answer: 4,
                    text: '木村「山川さん、今日のゼミの発表、とてもよかったよ。」\n山川「ありがとうございます。木村先輩がいろいろアドバイスしてくださった（　　　）。」',
                    choices: ['はずです', 'ようです', 'そうです', 'おかげです'],
                    notes: [
                        'はずです = seharusnya/pasti, tidak dipakai untuk berterima kasih.',
                        'ようです = sepertinya (dugaan), tidak menyatakan sebab keberhasilan.',
                        'そうです = katanya/sepertinya, juga bukan ucapan terima kasih.',
                        'Benar. 〜のおかげです = berkat 〜. アドバイスしてくださったおかげです = berkat nasihat Anda.'
                    ]
                },
                {
                    n: 11, tag: '文法', answer: 2,
                    text: '革の靴にこのクリームを塗ると、汚れが（　　　）。',
                    choices: ['つかなくする', 'つきにくくなる', 'つかなくてもいい', 'つきにくいほうがいい'],
                    notes: [
                        'つかなくする = membuat (dengan sengaja) jadi tidak menempel; bukan hasil alami dari krim.',
                        'Benar. つきにくくなる = menjadi lebih sulit menempel. 汚れがつきにくくなる = kotoran jadi susah menempel.',
                        'つかなくてもいい = \"tidak perlu tidak menempel\" — tidak masuk akal.',
                        'つきにくいほうがいい = \"lebih baik susah menempel\" (pendapat), bukan hasil pemakaian krim.'
                    ]
                },
                {
                    n: 12, tag: '文法', answer: 4,
                    text: '（会社で）\n青木「この荷物、私たちだけで倉庫まで運ぶのは大変ですね。山野さんにも（　　　）。」\n川田「はい、そうですね。」',
                    choices: ['手伝ってあげましょうか', '手伝ってあげられませんか', '手伝ってもらいましょうか', '手伝ってもらえませんか'],
                    notes: [
                        '手伝ってあげましょうか = \"mau saya bantu?\" — bantuan mengalir ke arah yang salah.',
                        '手伝ってあげられませんか — bentuk ini tidak wajar dipakai untuk meminta bantuan orang lain.',
                        '手伝ってもらいましょうか = \"bagaimana kalau kita minta bantu\" (usul), kurang tepat sebagai permintaan sopan kepada 山野さん.',
                        'Benar. 〜てもらえませんか = maukah (山野さん) membantu kami. Cocok dengan 山野さんにも.'
                    ]
                },
                {
                    n: 13, tag: '文法', answer: 1,
                    text: '私は毎年東山公園で行われる夏祭りに行くのを楽しみにしているのだが、今年はその時期に海外出張の予定があって、（　　　）。',
                    choices: ['行けそうにない', '行けるに違いない', '行ってもしかたない', '行ってもかまわない'],
                    notes: [
                        'Benar. 〜そうにない = sepertinya tidak bisa. 行けそうにない = sepertinya tidak bisa pergi.',
                        '行けるに違いない = pasti bisa pergi — berlawanan dengan alasan 海外出張.',
                        '行ってもしかたない = percuma pergi; bukan soal bisa atau tidak.',
                        '行ってもかまわない = tidak masalah pergi; tidak menyatakan bahwa dia tidak bisa datang.'
                    ]
                }
            ]
        },
        {
            title: '問題2 — ★ に入る最もよいもの（文の組み立て）',
            points: 1,
            desc: 'Susun empat pilihan menjadi kalimat yang benar; ★ adalah bagian ketiga.',
            items: [
                {
                    n: 14, tag: '★ 組み立て', answer: 2,
                    text: '自分にとってはストレスになる＿＿＿＿＿＿わからない。',
                    choices: ['ことでも', '同じように感じる', 'ほかの人が', 'かどうか'],
                    full: '自分にとってはストレスになる<b>ことでも</b>、<b>ほかの人が</b><b>同じように感じる</b><b>かどうか</b>わからない。',
                    notes: [
                        'ことでも ada di slot pertama (setelah ストレスになる), bukan ★.',
                        'Benar. ★ = slot ketiga: ことでも → ほかの人が → ★同じように感じる → かどうか.',
                        'ほかの人が ada di slot kedua (subjek dari 感じる).',
                        'かどうか ada di slot terakhir, tepat sebelum わからない.'
                    ]
                },
                {
                    n: 15, tag: '★ 組み立て', answer: 4,
                    text: '今日行われる予定だったマラソン大会が、昨日＿＿＿＿＿＿中止になってしまった。',
                    choices: ['の', 'から', 'で', '大雪'],
                    full: '今日行われる予定だったマラソン大会が、昨日<b>から</b><b>の</b><b>大雪</b><b>で</b>中止になってしまった。',
                    notes: [
                        'の harus menempel pada から (からの大雪), jadi slot kedua.',
                        'から langsung setelah 昨日 (昨日から), jadi slot pertama.',
                        'で menutup rangkaian sebagai penanda sebab (大雪で), jadi slot terakhir.',
                        'Benar. ★ = slot ketiga: 昨日から → の → ★大雪 → で中止になった.'
                    ]
                },
                {
                    n: 16, tag: '★ 組み立て', answer: 3,
                    text: '兄は数学が大好きで、＿＿＿＿＿＿はないとよく言っている。',
                    choices: ['ほど', 'もの', '面白い', '数学'],
                    full: '兄は数学が大好きで、<b>数学</b><b>ほど</b><b>面白い</b><b>もの</b>はないとよく言っている。',
                    notes: [
                        'ほど menempel setelah 数学 (数学ほど), jadi slot kedua.',
                        'もの tepat sebelum はない (ものはない), jadi slot terakhir.',
                        'Benar. ★ = slot ketiga: 数学 → ほど → ★面白い → ものはない.',
                        '数学 ada di slot pertama sebagai pembanding.'
                    ]
                },
                {
                    n: 17, tag: '★ 組み立て', answer: 2,
                    text: '息子の誕生日に、前から欲しいと言っていたゲームをプレゼントした。包みを開けて、＿＿＿＿＿＿見て、私もうれしくなった。',
                    choices: ['息子を', 'している', 'うれしそうな', '顔を'],
                    full: '包みを開けて、<b>うれしそうな</b><b>顔を</b><b>している</b><b>息子を</b>見て、私もうれしくなった。',
                    notes: [
                        '息子を ada di slot terakhir sebagai objek 見て, bukan ★.',
                        'Benar. ★ = slot ketiga: うれしそうな → 顔を → ★している → 息子を見て.',
                        'うれしそうな ada di slot pertama, menerangkan 顔.',
                        '顔を ada di slot kedua (objek dari している).'
                    ]
                },
                {
                    n: 18, tag: '★ 組み立て', answer: 1,
                    text: '私の実家は、電車の駅からもバス停からも遠い＿＿＿＿＿＿のに不便だ。',
                    choices: ['と', 'ので', '生活する', '車やバイクがない'],
                    full: '私の実家は、電車の駅からもバス停からも遠い<b>ので</b><b>車やバイクがない</b><b>と</b><b>生活する</b>のに不便だ。',
                    notes: [
                        'Benar. ★ = slot ketiga: 遠いので → 車やバイクがない → ★と → 生活するのに不便だ.',
                        'ので menempel pada 遠い (遠いので), jadi slot pertama.',
                        '生活する ada di slot terakhir, tepat sebelum のに.',
                        '車やバイクがない ada di slot kedua, bagian dari pola 〜がないと.'
                    ]
                }
            ]
        },
        {
            title: '文章の文法（Bunshō Bunpou）',
            points: 1.4,
            desc: 'Empat soal rumpang pada satu bacaan — 4 soal × 1,4 poin.',
            items: [
                {
                    n: 19, tag: '文章の文法', answer: 2, passageKey: 'p19',
                    text: '［19］に入る最もよいものはどれか。',
                    choices: ['売られたのです', '売られていたのです', '売られたようです', '売られていたようです'],
                    notes: [
                        '売られたのです menyatakan peristiwa \"dijual\", bukan keadaan barang yang terlihat saat itu.',
                        'Benar. 売られていたのです = sedang dijual (keadaan), cocok untuk menjelaskan apa yang dilihat penulis di dalam toko.',
                        '売られたようです menyatakan dugaan (sepertinya), padahal penulis melihat sendiri.',
                        '売られていたようです: bentuk ていた tepat, tetapi ようだ menyatakan dugaan, bukan hal yang dipastikan sendiri.'
                    ]
                },
                {
                    n: 20, tag: '文章の文法', answer: 4, passageKey: 'p19',
                    text: '［20］に入る最もよいものはどれか。',
                    choices: ['実は', 'しかし', 'すると', '例えば'],
                    notes: [
                        '実は = sebenarnya (mengungkap hal mengejutkan); kalimat berikut hanya memberi contoh.',
                        'しかし = namun (kontras); kalimat berikut tidak berlawanan dengan kalimat sebelumnya.',
                        'すると = lalu/tiba-tiba (kejadian menyusul); tidak dipakai untuk memberi contoh.',
                        'Benar. 例えば = misalnya, memberi contoh barang yang berhubungan dengan isi buku (panci di sudut buku masak).'
                    ]
                },
                {
                    n: 21, tag: '文章の文法', answer: 3, passageKey: 'p19',
                    text: '［21］に入る最もよいものはどれか。',
                    choices: ['買おうとします', '買いたかったです', '買ってみました', '買いそうになりました'],
                    notes: [
                        '買おうとします = (sedang) berniat akan membeli, tidak menyatakan bahwa buku itu benar-benar dibeli.',
                        '買いたかったです = ingin membeli; keinginan saja, tidak menjelaskan dia sekarang membacanya di rumah.',
                        'Benar. 買ってみました = mencoba membeli (dan memang membelinya), sesuai 「最近、家でよく読んでいます」.',
                        '買いそうになりました = hampir membeli (tetapi tidak jadi).'
                    ]
                },
                {
                    n: 22, tag: '文章の文法', answer: 1, passageKey: 'p19',
                    text: '［22］に入る最もよいものはどれか。',
                    choices: ['が', 'より', 'でも', 'なら'],
                    notes: [
                        'Benar. それが楽しくて = hal itu menyenangkan. が menandai subjek dari 楽しい.',
                        'より = daripada; butuh pembanding yang disebut lebih dulu.',
                        'でも = bahkan/tetapi; tidak menyambungkan それ dengan 楽しくて.',
                        'なら = kalau (syarat); tidak cocok untuk menyatakan sebab kesenangan.'
                    ]
                }
            ]
        },
        {
            title: '短文（Tanbun）',
            points: 3,
            desc: 'Empat bacaan pendek — 4 soal × 3 poin.',
            items: [
                {
                    n: 23, tag: '短文', answer: 1, passageKey: 'p23',
                    text: '「リサイクル本棚」の利用について、案内の内容と合っているのはどれか。',
                    choices: [
                        '本棚の本が欲しい人が1回に持ち帰ることができる本の数は、決まっている。',
                        '本棚の本が欲しい人は、持ち帰る前に受付に声をかけなければならない。',
                        '本棚の本を持ち帰った人は、不要になった本を持ってこなければならない。',
                        '不要になった本を持ってきた人は、本棚に自由に置いていくことができる。'
                    ],
                    notes: [
                        'Benar. 案内 menyebut 「1回5冊まで」, jadi jumlah buku yang boleh dibawa pulang memang dibatasi.',
                        'Bertentangan dengan 「受付に声をかける必要はありません」.',
                        'Tidak ada kewajiban seperti itu; ajakan membawa buku hanya untuk yang punya buku tidak terpakai.',
                        'Bertentangan dengan 「直接本棚に置かず、受付にお持ちください」.'
                    ]
                },
                {
                    n: 24, tag: '短文', answer: 4, passageKey: 'p24',
                    text: '面白いことを教えてもらったとあるが、どんなことを教えてもらったか。',
                    choices: [
                        '店員が遠くにいるときは、「すみませーん」と言ってから「お願いしまーす」と呼ぶといい。',
                        '店員が遠くにいるときは、「お願いしまーす」と言ってから「すみませーん」と呼ぶといい。',
                        '店員が遠くにいるときは、「すみませーん」と呼ぶといい。',
                        '店員が遠くにいるときは、「お願いしまーす」と呼ぶといい。'
                    ],
                    notes: [
                        'Bukan dua-duanya berurutan: 「すみませーん」justru tidak terdengar, lalu diganti 「お願いしまーす」.',
                        'Urutan ini tidak disebut; yang berhasil hanya 「お願いしまーす」.',
                        '「すみませーん」sudah terbukti tidak sampai ke telinga店員 yang jauh.',
                        'Benar. 「まー」membuat mulut terbuka dan suara bergema, jadi lebih mudah sampai ke店員 yang jauh.'
                    ]
                },
                {
                    n: 25, tag: '短文', answer: 3, passageKey: 'p25',
                    text: 'エレナさんがこのメールで頼まれていることは何か。',
                    choices: [
                        '卒業生インタビューに協力できるかどうか、返事をすること',
                        '日本の企業で働く卒業生にインタビューをして、記事を書いて送ること',
                        '記事を読んで問題ないかチェックし、どの写真を使いたいか返事をすること',
                        '自分が日本の企業でどのように働いているか書いて、写真と一緒に送ること'
                    ],
                    notes: [
                        'Wawancara sudah selesai (「先日は…ありがとうございました」), jadi bukan itu yang diminta sekarang.',
                        'Itu pekerjaan pengirim (横山), bukan permintaan untuk Elena.',
                        'Benar. Diminta 「内容を確認していただけませんか」dan memilih 2 foto lalu memberitahukan nomor fotonya.',
                        'Itu yang sudah dilakukan Elena sebelumnya, bukan permintaan dalam email ini.'
                    ]
                },
                {
                    n: 26, tag: '短文', answer: 2, passageKey: 'p26',
                    text: '少し変わっているとあるが、どのような点が変わっているのか。',
                    choices: [
                        '今では残っていない、昔の橋の名前を町名にしたこと',
                        '今も昔も町と同じ名前の橋がないのに、町名に「橋」がついていること',
                        '昔は橋がなかったが、町に名前がついたあとで同じ名前の橋を作ったこと',
                        '橋が欲しいと願う人が多かったので、町名に「橋」をつけたこと'
                    ],
                    notes: [
                        'Teks menyebut 「昔から船橋という橋はない」, jadi bukan nama jembatan lama.',
                        'Benar. Dulu maupun sekarang tidak ada jembatan bernama 船橋, tetapi nama kotanya berakhiran 橋.',
                        'Tidak pernah ada jembatan bernama 船橋, baik dulu maupun sekarang.',
                        'Asal nama dijelaskan dari perahu yang dijejer sebagai pengganti jembatan, bukan keinginan orang.'
                    ]
                }
            ]
        },
        {
            title: '中文（Chūbun）',
            points: 3.5,
            desc: 'Dua bacaan sedang — 6 soal × 3,5 poin.',
            items: [
                {
                    n: 27, tag: '中文', answer: 4, passageKey: 'p27',
                    text: '「最後の一つ」と言わないようにしたとあるが、それはなぜか。',
                    choices: [
                        '「最後の一つ」と聞くと、遠慮して買わない客がいることがわかったから',
                        '「最後の一つ」以外の、客が買いたくなるようなもっといい言葉を思いついたから',
                        '客に「最後の一つ」と言って買ってもらったら、「失敗した。」と言われたから',
                        '客に「最後の一つ」と言ったことで、買わないほうがいいと思わせてしまったから'
                    ],
                    notes: [
                        'Yang digambarkan bukan rasa sungkan, melainkan客 takut salah beli karena terburu-buru.',
                        'Dia tidak menemukan kata lain; dia hanya berhenti memakai kalimat itu saat menawarkan.',
                        '客 itu tidak membeli; dia pergi setelah menyebut pengalaman gagalnya sendiri.',
                        'Benar. Kalimat yang dimaksudkan menarik pembeli justru 逆効果 — membuat客 memilih tidak membeli.'
                    ]
                },
                {
                    n: 28, tag: '中文', answer: 4, passageKey: 'p27',
                    text: '「私」は今、「最後の一つ」は、どんなときに使うよい言葉だと思っているか。',
                    choices: [
                        '客が買いたい商品を見つける前',
                        '客が気に入った商品を見つけたとき',
                        '客が商品を買うかどうか迷っているとき',
                        '客が商品を買ったあと'
                    ],
                    notes: [
                        'Sebelum客 menemukan barang, belum ada yang bisa dikatakan tentang stok.',
                        'Saat客 baru menemukan barang, itu masih tahap menawarkan — persis kasus yang gagal.',
                        'Saat客 masih ragu, kalimat ini justru membuatnya batal membeli.',
                        'Benar. Setelah客 membeli (kasus toko sepatu), kalimat itu membuatnya merasa puas dan senang.'
                    ]
                },
                {
                    n: 29, tag: '中文', answer: 1, passageKey: 'p27',
                    text: '（　　　）に入れるのに最もよいものはどれか。',
                    choices: [
                        '客に満足感を与える言葉',
                        '客を店に呼ぶための言葉',
                        '客が買い物で失敗しないようにする言葉',
                        '客が自然に買いたくなるようにする言葉'
                    ],
                    notes: [
                        'Benar. 満足感を与える言葉 — membuat客 merasa puas setelah membeli, seperti pengalaman di toko sepatu.',
                        'Bukan untuk memanggil客 ke toko; kalimat ini diucapkan di depan客 yang sudah ada di toko.',
                        'Justru sebaliknya: saat客 ragu, kalimat ini bisa membuatnya tidak membeli.',
                        'Itu fungsi kalimat saat menawarkan, yang di teks terbukti 逆効果.'
                    ]
                },
                {
                    n: 30, tag: '中文', answer: 3, passageKey: 'p30',
                    text: 'その時期とあるが、それはどんな時期か。',
                    choices: [
                        '都会の道路に落葉樹を植える時期',
                        '都会の冬の寒さが厳しい時期',
                        '落葉樹が葉を落とす時期',
                        '落葉樹に水や栄養が十分にたまる時期'
                    ],
                    notes: [
                        'Teks tidak membahas waktu menanam pohon di jalan.',
                        'Yang dibahas bukan dinginnya musim dingin, melainkan panjangnya waktu matahari bersinar.',
                        'Benar. その時期 = waktu pohon menggugurkan daun, yang ditentukan panjang siang.',
                        'Justru sebaliknya: air dan nutrisi dihentikan ke daun agar tidak terpakai.'
                    ]
                },
                {
                    n: 31, tag: '中文', answer: 2, passageKey: 'p30',
                    text: '都会の落葉樹の中に、なかなか葉を落とさないものがあるのはなぜか。',
                    choices: [
                        '都会には、冬でもあまり寒くならない場所があるから',
                        '都会には、夜になっても暗くならない場所があるから',
                        '都会では、十分に日光を浴びることができないから',
                        '都会では、水や栄養があまり不足しないから'
                    ],
                    notes: [
                        'Teks tidak menyebut suhu; faktor penentunya panjang waktu terang.',
                        'Benar. Lampu jalan membuat malam tetap terang, sehingga pohon mengira musim siang panjang masih berlanjut.',
                        'Justru kebanyakan cahaya (lampu jalan) yang membuatnya keliru.',
                        'Bukan soal air/nutrisi, melainkan salah membaca panjang siang.'
                    ]
                },
                {
                    n: 32, tag: '中文', answer: 4, passageKey: 'p30',
                    text: 'この文章全体のテーマは何か。',
                    choices: [
                        '冬になると落葉樹が葉を落とす理由',
                        '都会の道路に落葉樹を植えることの効果',
                        '都会で日が出ている時間の長さの変化',
                        '都会の環境が落葉樹に与える影響'
                    ],
                    notes: [
                        'Itu hanya penjelasan umum di bagian awal, bukan tema keseluruhan.',
                        'Teks tidak membahas manfaat menanam pohon di jalan.',
                        'Panjang siang hanya dipakai sebagai alat penjelas, bukan pokok bahasan.',
                        'Benar. Tema keseluruhan: pengaruh lingkungan kota (cahaya lampu jalan) terhadap pohon.'
                    ]
                }
            ]
        },
        {
            title: '長文（Chōbun）',
            points: 4.5,
            desc: 'Satu bacaan panjang — 4 soal × 4,5 poin.',
            items: [
                {
                    n: 33, tag: '長文', answer: 3, passageKey: 'p33',
                    text: '①それを解決するとあるが、何を解決するか。',
                    choices: [
                        '赤ちゃんがなぜ泣いているのかわからないことによる親の不安',
                        '生まれたばかりの赤ちゃんの泣き声が大きくないという親の心配',
                        '赤ちゃんが泣き続けて眠らないことで、親の体と心に悪い影響が出る問題',
                        '抱いて歩いても、泣いている赤ちゃんがおとなしくならないという親の苦労'
                    ],
                    notes: [
                        'Teks tidak membahas ketidaktahuan penyebab tangis sebagai masalah.',
                        'Justru dikatakan suara bayi baru lahir belum besar, jadi itu bukan masalah.',
                        'Benar. 親は疲れとストレスがたまってくる = masalah bagi tubuh dan hati orang tua.',
                        'Teks justru menyebut bayi menjadi tenang saat digendong dan diajak berjalan.'
                    ]
                },
                {
                    n: 34, tag: '長文', answer: 1, passageKey: 'p33',
                    text: '②同じだとあるが、人間の赤ちゃんと動物の子供は、何が同じだと言っているのか。',
                    choices: [
                        '親に運ばれているときに、自然に静かになること',
                        '危険な動物の近くにいるときに、騒がなくなること',
                        '知らない場所に行くと、不安になって騒ぐこと',
                        '親が近くにいると、自然に静かになること'
                    ],
                    notes: [
                        'Benar. Anak hewan dan bayi manusia sama-sama menjadi tenang saat sedang dibawa/digendong orang tua.',
                        'Bukan sekadar dekat hewan berbahaya, tetapi keadaan sedang dibawa ke tempat aman.',
                        'Teks tidak membahas reaksi terhadap tempat asing.',
                        'Yang membuat tenang adalah sedang dibawa, bukan hanya karena orang tua ada di dekatnya.'
                    ]
                },
                {
                    n: 35, tag: '長文', answer: 3, passageKey: 'p33',
                    text: '③変化とあるが、どのような変化か。',
                    choices: [
                        '泣いている状態から、静かに寝ている状態への変化',
                        '浅く眠っている状態から、深く眠っている状態への変化',
                        '親に抱かれて寝ている状態から、一人で寝ている状態への変化',
                        '親が立って歩いている状態から、いすに座っている状態への変化'
                    ],
                    notes: [
                        'Perubahan yang dimaksud terjadi saat bayi dipindahkan, bukan dari menangis ke tidur.',
                        'Soal tidur ringan ke tidur dalam dijelaskan terpisah (menunggu 8 menit), bukan ③変化.',
                        'Benar. Bayi merasakan perubahan saat dilepas dari badan orang tua dan dipindah ke kasur.',
                        'Itu perubahan posisi orang tua, bukan yang dirasakan bayi.'
                    ]
                },
                {
                    n: 36, tag: '長文', answer: 2, passageKey: 'p33',
                    text: '研究によると、泣いている赤ちゃんを眠らせるために、親はどのようにすればよいか。',
                    choices: [
                        '5分ぐらい抱いて歩き、寝始めたら8分ぐらい座って待ち、ゆっくりベッドに置く。',
                        '5分ぐらい抱いて歩き、寝始めたら8分ぐらい座って待ち、速くベッドに置く。',
                        '5分ぐらい立ったまま抱き、寝始めたら8分ぐらい座って待ち、ゆっくりベッドに置く。',
                        '5分ぐらい立ったまま抱き、寝始めたら8分ぐらいそのまま待ち、速くベッドに置く。'
                    ],
                    notes: [
                        'Bagian terakhir salah: meletakkan perlahan justru membuat bayi lebih mudah bangun.',
                        'Benar. Digendong sambil berjalan 5 menit, duduk 8 menit sampai tidur dalam, lalu diletakkan dengan cepat.',
                        'Harus sambil berjalan (歩く), bukan berdiri diam; dan meletakkannya harus cepat.',
                        'Harus berjalan, lalu duduk di kursi (bukan berdiri), dan meletakkan dengan cepat.'
                    ]
                }
            ]
        },
        {
            title: '読解・情報検索（Jōhō Kensaku）',
            points: 4.5,
            desc: 'Dua soal pencarian informasi dari tabel — 2 soal × 4,5 poin.',
            items: [
                {
                    n: 37, tag: '情報検索', answer: 2, passageKey: 'p37',
                    text: 'テニス教室への申し込みと支払いのしかたとして、合っているのはどれか。',
                    choices: [
                        '3月31日までに電話で申し込み、4月3日までに窓口で料金を支払う。',
                        '3月31日までにインターネットで申し込み、4月3日までに窓口で料金を支払う。',
                        '3月31日までにインターネットで申し込み、4月10日までに窓口で料金を支払う。',
                        '4月3日までに窓口で申し込み、料金も一緒に支払う。'
                    ],
                    notes: [
                        '電話 hanya untuk mengecek apakah kelas sudah penuh, bukan untuk mendaftar.',
                        'Benar. Daftar lewat 窓口 atau internet sampai 3月31日, lalu bayar di 窓口 sampai 4月3日.',
                        'Batas pembayaran 4月3日; 4月10日 adalah batas telepon untuk キャンセル待ち.',
                        'Batas pendaftaran 3月31日, bukan 4月3日 (4月3日 hanya batas pembayaran).'
                    ]
                },
                {
                    n: 38, tag: '情報検索', answer: 1, passageKey: 'p37',
                    text: 'ベルさんは、水曜以外の19時以降にテニスを習いたいと思っている。ベルさんはテニスの経験がない。できるだけ安いクラスを選びたいが、どのクラスに申し込めばいいか。',
                    choices: [
                        'A（月曜・19:00・初級・18,000円）',
                        'C（水曜・19:00・初級・18,000円）',
                        'F（金曜・19:00・中級・18,000円）',
                        'I（土曜・19:00・初級・20,000円）'
                    ],
                    notes: [
                        'Benar. A: hari Senin (bukan Rabu), mulai 19:00, kelas 初級, dan paling murah 18,000円.',
                        'C juga 初級 dan murah, tetapi hari Rabu — hari yang tidak bisa dipakai.',
                        'F waktunya cocok, tetapi kelas 中級 padahalベルさん belum punya pengalaman.',
                        'I cocok hari dan kelasnya, tetapi 20,000円 lebih mahal daripada A.'
                    ]
                }
            ]
        }
    ]
};
