/* Data soal JLPT N3 2025 · 文法・読解 (38 soal).
   Sumber: materi/jlpt n3 2025.txt
   Poin: 文法 & ★ 1 poin/soal, 文章の文法 1,4 poin, 短文 3, 中文 3,5, 長文 4,5, 情報検索 4,5. */
window.JLPT_DECK = {
    id: 'bunpou-dokkai-2025',
    intro: [
        'Soal 文法・読解 dari catatan JLPT N3 2025: 18 soal bunpou (termasuk 5 soal ★), 4 soal 文章の文法, lalu 16 soal dokkai.',
        'Poin mengikuti rumus di catatan: 1 poin per soal bunpou/★, 1,4 poin untuk 文章の文法, 3 poin 短文, 3,5 poin 中文, 4,5 poin 長文 dan 情報検索.'
    ],
    formula: [
        { label: '18 soal Bunpou dasar & susun kalimat (★) × 1 poin', points: '18 poin' },
        { label: '5 soal 文章の文法 (Bunshō Bunpou) × 1,4 poin', points: '7 poin' },
        { label: 'Tanbun (bacaan pendek, 4 soal) × 3 poin', points: '12 poin' },
        { label: 'Chūbun (bacaan sedang, 6 soal) × 3,5 poin', points: '21 poin' },
        { label: 'Chōbun (bacaan panjang, 4 soal) × 4,5 poin', points: '18 poin' },
        { label: 'Jōhō Kensaku (pencarian info, 2 soal) × 4,5 poin', points: '9 poin' }
    ],
    passages: {
        p19: {
            title: '文章の文法 — 留学生の作文',
            html:
                '<p style="text-align:center;font-weight:700">コンビニ<br><span style="font-size:12px;font-weight:600;color:#9ca3af">ウイルソン リサ</span></p>' +
                '<p>私は日本のコンビニが好きです。家の近くや大学の近くにいろいろなコンビニがあるのですが、24時間営業なので、とても便利です。</p>' +
                '<p>日本に来たばかりのころ、コンビニに行くとき、コンビニの会社の違いはあまり気にしていませんでした。会社が違っても、売っている商品は同じだと［19］。売っている商品が会社によって少し違うことに気がついたのは、日本に来て1か月ぐらいたったころでした。飲み物、食べ物、生活用品、雑誌などが売られているのは同じです。［20］、それぞれの会社のコンビニに、ほかの会社のコンビニにはないデザートやパンや弁当などがあるのです。会社ごとにおいしいデザートやパンや弁当を考えて、自分たちだけの新しい商品を作っているようです。いつ行っても店には新しい商品がたくさん並んでいます。見ているだけでも楽しいし、［21］会社もいい商品を売ろうとがんばっているようで、応援したくなります。</p>' +
                '<p>私にとってコンビニは買い物をするだけの場所ではありません。食べてみたい商品や新商品がたくさん並んでいて、行くと楽しい気分になれる［22］。</p>'
        },
        p23: {
            title: '短文 — 野菜の皮',
            paragraphs: [
                '先日、友人の家に遊びに行ったとき、カレーライスとスープをごちそうになった。とてもおいしかったと言うと、友人は「スープは、カレーに使った野菜の皮を煮て、だしを取って作ったんだ。栄養もあるんだよ。」と教えてくれた。30分ぐらい煮るだけで、たまねぎの茶色い薄い皮やにんじんの皮から栄養があるだしが取れるそうだ。今まで私は、野菜の皮は何も考えないで捨てていたが、今度、私もやってみようと思った。'
            ]
        },
        p24: {
            title: '短文 — お知らせ（掲示板）',
            html:
                '<p style="text-align:center;font-weight:700">国際交流クラブ<br>春のピクニックのお知らせ</p>' +
                '<p>国際交流クラブの会員でない方も参加できます。留学生も日本人学生も、ぜひ参加してください。</p>' +
                '<p>【日時】4月20日（土）14時〜16時<br>【場所】花森公園 北広場<br>【参加費】300円（当日集めます。会員は無料です。）<br>【その他】お菓子は準備しますが、飲み物は持参してください。</p>' +
                '<p>参加の連絡は不要ですが、質問がある方はメールをください。<br>希望する方は、当日、年会費（2,000円）を払えば、会員になることができます。その場合、参加費は無料になります。</p>' +
                '<p style="font-size:13px;color:#9ca3af">東山大学 国際交流クラブ<br>代表：丸川良子 r_marukawa@higashiyamayuukibui.ac.jp</p>'
        },
        p25: {
            title: '短文 — 旅館からのメール',
            html:
                '<p>サンディ・シン様</p>' +
                '<p>ご質問のメールをくださり、ありがとうございました。</p>' +
                '<p>３月２５日の「和室」のお部屋が空いているかというお尋ねでしたが、「和室」は全室予約が入っております。大変申し訳ございません。</p>' +
                '<p>ただ、ベッド付きの「和洋室」のお部屋でしたら、ご予約になれます。</p>' +
                '<p>ホームページで、お部屋の写真などもごらんになれますので、ぜひご検討ください。</p>' +
                '<p>なお、桜の時期は、毎年たくさんのお客様がいらっしゃいます。ご予約になる場合は、お早めにお願いいたします。</p>' +
                '<p>＜和洋室のお部屋の情報＞<br>広さ：２０㎡＋６畳<br>設備：ベッド２台、風呂、トイレ、冷蔵庫、テレビ<br>２名様、夕朝食付き 料金合計 ４２，０００円（税込み）</p>' +
                '<p style="font-size:13px;color:#9ca3af">中雲山旅館 森田<br>ホームページ https://www.nakagumoyamaYuukiBui.co.jp<br>電話 ０１３－１０９－４４７５<br>メール morita@nakagumoyamaYuukiBui.co.jp</p>'
        },
        p26: {
            title: '短文 — 東京の地下鉄',
            paragraphs: [
                '東京の地下鉄は、できるだけ、駅を地下の浅いところに作り、駅と駅の間は中心部分が深くなるように掘ってある。これは、少ないエネルギーで電車を走らせるための工夫だ。こうしておくと、電車は駅を出てすぐに、坂を下りていくことになるので、自然にスピードが出るし、次の駅に近づく（注）と、坂を上っていくことになるので、止まりやすくなる。東京では、毎日数多くの電車が走るので、減らせるエネルギーの量はかなり大きい。'
            ],
            note: '（注）次の駅に近づく：次の駅の近くに行く'
        },
        p27: {
            title: '中文 — 水筒',
            paragraphs: [
                '今年の夏、初めて水筒を買った。今まで、飲み物はペットボトルを買っていたが、一か月に五千円もかかっていたのだ。',
                '買ったのは、コップが付いていない、直接口をつけて飲む水筒で、飲み物の温度が長時間変わらない物だ。コップが付いている水筒もあったが、毎回コップに入れるのはめんどくさいと思ったので、①この水筒にした。',
                '夏は一日中冷たいものが飲めたので良かったのだが、冬になって熱い飲み物を入れたら、②困ったことが起きた。熱すぎて、直接は飲めなかったのだ。最初は1本あれば十分だと思っていたが、結局、コップ付きの水筒も買った。コップがあれば冷ますことができる。どちらの水筒もそれほど高くはなかったが、③最初に考えていたよりはお金がかかってしまった。でも、季節によって違う水筒を使うのも楽しいし、ペットボトルも買わなくなったのでこれで良かったと思っている。'
            ]
        },
        p30: {
            title: '中文 — カラス',
            paragraphs: [
                '日本では、町の中でカラスをよく見ます。カラスという鳥は平気で人間に向かって飛んできたり、食べ物を取ったりするので、嫌がる人もいます。',
                '私の町では、毎日夕方になると、たくさんのカラスが、公園の木で寝るために集まってきます。声がうるさいし、数が非常に多いので怖さを感じることもあります。それで町の人たちはとても困っています。①この問題の解決方法はあるのでしょうか。',
                'ある町では、専門家の協力で一つの②実験に成功しました。安全な状態にいるときと危険を感じたときのカラスの鳴き方の違いを利用して、「いてほしくない場所」から「集まっても問題のない場所」にカラスを移動させることができたそうです。',
                'しかし、私の町には大きな森など、カラスが「集まっても問題のない場所」はありません。ですから、同じ方法は使えそうにありません。私の町に合った解決方法が見つかればいいと思います。'
            ]
        },
        p33: {
            title: '長文 — 絵本の読み聞かせ',
            paragraphs: [
                '「来月の絵本の読み聞かせ活動、やってみない？」と妻が言った。小学校1年生の娘のクラスでは、毎月1回、生徒の親の一人が、自分で選んだ絵本を教室で子供たちに読んであげている。子供を本に慣れさせるための活動なのだが、参加できる親が少なくて先生が困っているそうだ。妻は、「あなたが行ったら、きっと京子は喜ぶよ。」と言った。私は、娘が喜ぶならと思って、やってみることにした。',
                '絵本は、私が子供のころに好きだった本を選んだ。とても面白い本だったから、今の子供たちも興味を持ってくれると思ったのだ。前の晩、妻と娘の前で読む練習をしてみた。読み始めると、娘が「パパ、違うよ。」と言った。学校の読み聞かせでは、絵が見えるように、本を子供たちに向けて読むそうだ。やってみたが、本の横から字を読まなければならないので、思ったより大変だった。①娘の前で練習してよかったと思った。',
                '当日、教室の外で待っていると、娘が呼びに来た。子供たちは教室の前に集まって座っていて、その前に置かれた小さないすに、娘が私を連れて行ってくれた。私は立って読んだほうが絵を見せやすいと思ったので、いすには座らなかった。練習のおかげで、絵本は問題なく読めた。それに、②予想が当たり、内容にも興味を持ってもらえたようだ。みんなが「面白かった。」などと言ってくれた。',
                'うちで娘に感想を聞いてみたが、自分が用意したいすに座らなかったのが不満だったそうだ。でも、「次は座ってね。」とも言っていた。「次は」と言うのだから、③娘はきっとうれしかったのだろうと思う。'
            ]
        },
        p37: {
            title: '情報検索 — 図書館の席',
            html:
                '<p style="font-weight:700">図書館内の席の利用について</p>' +
                '<p>鳥山図書館には4種類の席があります。目的に合わせてご利用ください。</p>' +
                '<p style="font-weight:700;margin-top:12px">■ 席の種類について</p>' +
                '<table><thead><tr><th>席の種類</th><th>内容</th><th>利用の回数と時間の制限</th></tr></thead><tbody>' +
                '<tr><td>読書席A（30席）</td><td>・図書館の資料を読む席です。<br>・パソコンを使うことはできません。</td><td>制限なし</td></tr>' +
                '<tr><td>読書席B（15席）</td><td>・図書館の資料を読んだり、持ってきた資料を使って勉強したりする席です。<br>・自分のパソコンを持ってきて使うことができます。</td><td>1日1回、1時間30分まで</td></tr>' +
                '<tr><td>学習席（15席）</td><td>・学生や生徒の方が、図書館の資料を読んだり、持ってきた資料を使って勉強したりする席です。<br>・自分のパソコンを持ってきて使うことができます。</td><td>1日1回、3時間まで</td></tr>' +
                '<tr><td>インターネット席（5席）</td><td>・インターネットが利用できるパソコンが置いてある席です。<br>・図書館のパソコンを使って、情報を集めたい方が利用できます。</td><td>1日1回、1時間まで</td></tr>' +
                '</tbody></table>' +
                '<p style="margin-top:12px;font-weight:700">■ 席の利用可能時間（図書館の開館・閉館時間と同じ）</p>' +
                '<p>平日 9:00〜20:00 ／ 土日祝日 9:00〜18:00<br>※読書席A以外は、利用の回数と時間の制限があります。上の表をご確認ください。</p>' +
                '<p style="font-weight:700;margin-top:12px">■ 席の利用方法</p>' +
                '<p>・読書席Aは申し込み不要です。空いている席をご利用ください。<br>・読書席Bと学習席とインターネット席の利用には、申し込みが必要です。利用を希望する方は、図書館の貸し出しカードを受付にお持ちください。</p>'
        }
    },
    sections: [
        {
            title: '問題1 — （　）に入れるのに最もよいもの',
            points: 1,
            desc: '文法 dasar: pilih satu kata yang paling tepat untuk mengisi kekosongan.',
            items: [
                {
                    n: 1, tag: '文法', answer: 1,
                    text: '友人の田中さんは京都が大好きで、今までに何度（　　　）行ったことがあるそうだ。',
                    choices: ['も', 'は', 'など', 'ぐらい'],
                    notes: [
                        'Benar. 「何度も」= berkali-kali. 疑問詞 + も menyatakan jumlah banyak.',
                        '「何度は」tidak dipakai; は tidak bisa menempel pada 何度 seperti ini.',
                        'など = dan lain-lain, tidak menyatakan frekuensi kunjungan.',
                        'ぐらい = kira-kira (jumlah/derajat), bukan "berkali-kali".'
                    ]
                },
                {
                    n: 2, tag: '文法', answer: 4,
                    text: 'A「ねぇ、お昼ご飯、一緒に行かない？」<br>B「うん、行こう。何食べる？」<br>A「寒いから、温かいうどん（　　　）どう？」',
                    choices: ['に', 'だけ', 'まで', 'なんか'],
                    notes: [
                        '「うどんにどう？」bukan pola yang ada.',
                        'だけ = hanya. Kalau dipakai, tawarannya jadi "hanya udon", tidak natural.',
                        'まで = sampai (batas), tidak dipakai untuk menawarkan pilihan.',
                        'Benar. 「〜なんかどう？」= bagaimana kalau (misalnya) ~. Contoh ringan yang ditawarkan.'
                    ]
                },
                {
                    n: 3, tag: '文法', answer: 1,
                    text: '私は両親の誕生日にいつも手紙を書く。手紙（　　　）、普段は恥ずかしくてなかなか言えない感謝の気持ちを伝えられるからだ。',
                    choices: ['でなら', 'になら', 'でしか', 'にしか'],
                    notes: [
                        'Benar. 「手紙でなら」= kalau lewat surat. で = alat/cara, なら = kalau soal itu.',
                        '手紙に書く ada, tapi 「手紙になら…伝えられる」tidak menyatakan alat.',
                        'でしか harus diikuti bentuk negatif; kalimat ini positif (伝えられる).',
                        'にしか juga menuntut negatif, jadi tidak cocok.'
                    ]
                },
                {
                    n: 4, tag: '文法', answer: 2,
                    text: 'いつもは雨でも自転車で大学に行くが、今朝は（　　　）雨が強かったので、バスで行った。',
                    choices: ['ちっとも', 'あまりに', '次第に', '今にも'],
                    notes: [
                        'ちっとも = sama sekali (dipakai dengan negatif: ちっとも寒くない).',
                        'Benar. あまりに = terlalu/terlalu sangat. あまりに雨が強かった = hujannya terlalu deras.',
                        '次第に = perlahan-lahan, bertahap. Tidak menjelaskan sebab "naik bus".',
                        '今にも = sebentar lagi (akan terjadi).'
                    ]
                },
                {
                    n: 5, tag: '文法', answer: 3,
                    text: '先週、登山をした。暑い日だったが、登っていく（　　　）風が冷たくなって、とても気持ちがよかった。',
                    choices: ['とすると', 'のと比べると', 'にしたがって', 'に対して'],
                    notes: [
                        'とすると = kalau diandaikan/dianggap demikian.',
                        'のと比べると = dibandingkan dengan ~.',
                        'Benar. 〜にしたがって = seiring dengan ~. Semakin naik, angin semakin dingin.',
                        'に対して = terhadap (menunjukkan lawan/orang yang dituju).'
                    ]
                },
                {
                    n: 6, tag: '文法', answer: 4,
                    text: '（姉の部屋で）<br>妹「お姉ちゃん、この漫画、もう読んで？借りてもいい？」<br>姉「あ、それ、まだ途中なんだ。（　　　）、貸してあげるね。」',
                    choices: ['読んでいたら', '読み続けたら', '読んでおいたら', '読み終わったら'],
                    notes: [
                        '読んでいたら = kalau sedang membaca / ketika sedang membaca.',
                        '読み続けたら = kalau terus membaca (tidak menyiratkan selesai).',
                        '読んでおいたら = kalau sudah membaca lebih dulu (sebagai persiapan).',
                        'Benar. 読み終わったら = kalau sudah selesai membaca — baru boleh dipinjam.'
                    ]
                },
                {
                    n: 7, tag: '文法', answer: 4,
                    text: '来月、留学生の友達が日本での留学生活を終えて国に帰る。友達が国に（　　　）、いろいろなことを一緒にしたい。',
                    choices: ['帰っていて', '帰ってしまえば', '帰っている間', '帰ってしまう前に'],
                    notes: [
                        '帰っていて = dalam keadaan sudah pulang; tidak bisa dihubungkan dengan "ingin melakukan bersama".',
                        '帰ってしまえば = kalau sudah pulang (sudah terlambat).',
                        '帰っている間 = selama dia (berada) di negaranya — justru tidak bisa melakukan bersama.',
                        'Benar. 帰ってしまう前に = sebelum dia pulang. Waktu yang tepat untuk melakukan banyak hal bersama.'
                    ]
                },
                {
                    n: 8, tag: '文法', answer: 2,
                    text: 'この寺は、県内で最も古い寺で、（　　　）今から1000年以上前だそうだ。',
                    choices: ['建てられてからは', '建てられたのは', '建てさせるまでは', '建てさせたときは'],
                    notes: [
                        '建てられてからは = sejak dibangun; butuh kelanjutan "sudah berapa lama", bukan "1000 tahun lalu".',
                        'Benar. 「〜のは…だ」= yang dibangun itu adalah …: 建てられたのは1000年以上前だ.',
                        '建てさせるまでは = sampai (seseorang) menyuruh membangun; tidak nyambung.',
                        '建てさせたときは = ketika menyuruh membangun; bukan pola penjelasan waktu.'
                    ]
                },
                {
                    n: 9, tag: '文法', answer: 3,
                    text: '兄「駅前にドーナツ屋ができたらしいね。知ってる？」<br>弟「うん。人気がある（　　　）よ。昨日店の前を通ったけど、たくさん人が並んでたよ。」',
                    choices: ['ことだ', 'せいだ', 'みたいだ', 'つもりだ'],
                    notes: [
                        'ことだ = seharusnya (memberi saran/nasihat).',
                        'せいだ = gara-gara (menyalahkan).',
                        'Benar. みたいだ = sepertinya. 人気があるみたいだ = sepertinya ramai.',
                        'つもりだ = berniat (rencana diri sendiri).'
                    ]
                },
                {
                    n: 10, tag: '文法・敬語', answer: 4,
                    text: '（会社で）<br>A「すみません、矢沢さん。この近くで、いい皮膚科を知っていたら（　　　）。最近、背中から顔が痒くて。」<br>B「ええ、矢沢ですが、駅前のABC皮膚科はよかったですよ。」',
                    choices: ['教えたいんですが', '教えてもいいですか', '教えてもらうんですか', '教えてほしいんですが'],
                    notes: [
                        '教えたいんですが = saya ingin memberi tahu — arahnya terbalik.',
                        '教えてもいいですか = boleh saya beri tahu? (menawarkan), bukan meminta.',
                        '教えてもらうんですか = apakah Anda akan diberi tahu? — tidak masuk konteks.',
                        'Benar. 教えてほしいんですが = saya ingin Anda memberi tahu (permintaan halus).'
                    ]
                },
                {
                    n: 11, tag: '文法', answer: 2,
                    text: '林さんは、会議で資料のグラフについて質問されたときに、わからないと言っていたが、林さんが作ったグラフなのだから、（　　　）と思う。',
                    choices: ['わからないに違いない', 'わからないはずがない', 'わからないかもしれない', 'わからなくてもかまわない'],
                    notes: [
                        'わからないに違いない = pasti tidak tahu (berlawanan dengan logika kalimat).',
                        'Benar. わからないはずがない = tidak mungkin tidak tahu, karena grafiknya buatan dia sendiri.',
                        'わからないかもしれない = mungkin tidak tahu (terlalu ragu).',
                        'わからなくてもかまわない = tidak masalah kalau tidak tahu (tidak nyambung).'
                    ]
                },
                {
                    n: 12, tag: '文法・授受', answer: 3,
                    text: '父は、北海道に行くと、母と私に必ずお土産を（　　　）。',
                    choices: ['買ってきてあげる', '買っていってあげる', '買ってきてくれる', '買っていってくれる'],
                    notes: [
                        '買ってきてあげる = (saya/orang lain) membelikan untuk orang lain — arahnya salah.',
                        '買っていってあげる = membeli lalu pergi (untuk orang lain); bukan untuk saya.',
                        'Benar. 買ってきてくれる = (ayah) membelikan (untuk saya/keluarga). Subjek pemberi = 父.',
                        '買っていってくれる = membeli lalu pergi untuk saya — 「北海道に行くと…」lebih pas てくる.'
                    ]
                },
                {
                    n: 13, tag: '文法', answer: 1,
                    text: '風邪をひいて、今日は授業を休んでしまったが、一日家で寝ていたら、かなりよくなってきた。明日は授業に（　　　）。',
                    choices: ['出られそうだ', '出られるそうだ', '出そうだ', '出るそうだ'],
                    notes: [
                        'Benar. 出られそうだ = sepertinya bisa ikut (kondisi membaik). そうだ di sini = dugaan dari keadaan.',
                        '出られるそうだ = katanya bisa ikut (informasi dari orang lain), bukan dugaan sendiri.',
                        '出そうだ = sepertinya akan keluar (bukan "bisa mengikuti kelas").',
                        '出るそうだ = katanya (dia) akan keluar/ikut — informasi dari orang lain.'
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
                    n: 14, tag: '★ 組み立て', answer: 3,
                    text: '昨日、本屋で小説＿＿＿＿＿＿本を1冊買った。',
                    choices: ['と', 'の', 'について', 'レポートの書き方'],
                    full: '昨日、本屋で小説<b>と</b>「レポートの書き方」<b>について</b><b>の</b>本を1冊買った。',
                    notes: [
                        'と menempel langsung setelah 小説 (小説と…), jadi ada di slot pertama, bukan ★.',
                        'の harus tepat sebelum 本 (〜についての本), jadi ada di slot terakhir.',
                        'Benar. 「レポートの書き方について」= tentang cara menulis laporan; urutan: と → レポートの書き方 → ★について → の.',
                        'レポートの書き方 ada di slot kedua (setelah 小説と).'
                    ]
                },
                {
                    n: 15, tag: '★ 組み立て', answer: 1,
                    text: '（道で）<br>A「あの和菓子店、＿＿＿＿＿＿があるよ。入ってみない？」<br>B「いいね。」',
                    choices: ['で', 'か何か', 'テレビ', '見たこと'],
                    full: 'あの和菓子店、<b>テレビか何かで見たことがある</b>よ。入ってみない？',
                    notes: [
                        'Benar. で = penanda media: テレビか何かで = lewat TV atau semacamnya. Urutan: テレビ → か何か → ★で → 見たこと.',
                        'か何か mengikuti テレビ (テレビか何か), slot kedua.',
                        'テレビ di awal, slot pertama.',
                        '見たことがある = frasa tetap; 見たこと tepat sebelum がある, slot terakhir.'
                    ]
                },
                {
                    n: 16, tag: '★ 組み立て', answer: 4,
                    text: '半年前にギターを習い始めてから、毎日練習している。弾けば＿＿＿＿＿＿自分でもわかり、とても楽しい。',
                    choices: ['上手に', '弾くほど', 'なっていくのが', '弾けるように'],
                    full: '弾けば<b>弾くほど上手に弾けるようになっていくのが</b>自分でもわかり、とても楽しい。',
                    notes: [
                        '上手に menerangkan 弾ける, jadi ada di tengah (slot kedua).',
                        '弾くほど langsung setelah 弾けば (弾けば弾くほど), slot pertama.',
                        'なっていくのが menutup frasa sebelum 自分でもわかり, slot terakhir.',
                        'Benar. 弾けるように = menjadi bisa memainkan; urutan: 弾くほど → 上手に → ★弾けるように → なっていくのが.'
                    ]
                },
                {
                    n: 17, tag: '★ 組み立て', answer: 2,
                    text: '今の会社に就職したときに、北町で一人暮らしを始めた。会社から遠い＿＿＿＿＿＿からだ。',
                    choices: ['北町を選んだ', 'のは', 'ずっと北町に住んでみたかった', 'のに'],
                    full: '会社から遠い<b>のに北町を選んだのは、ずっと北町に住んでみたかった</b>からだ。',
                    notes: [
                        '北町を選んだ ada setelah のに, slot kedua.',
                        'Benar. のは menominalkan 「北町を選んだ」→ 選んだのは…からだ. Urutan: のに → 北町を選んだ → ★のは → ずっと…',
                        'ずっと北町に住んでみたかった ada di akhir sebelum からだ.',
                        'のに = meskipun (jarak jauh), ada di slot pertama.'
                    ]
                },
                {
                    n: 18, tag: '★ 組み立て', answer: 3,
                    text: 'お風呂は家の中でも特にかびが生えやすい場所だ。かびを防ぐ＿＿＿＿＿＿重要らしい。',
                    choices: ['ことが', '使った後', 'ぬれたままにしない', 'ためには'],
                    full: 'かびを防ぐ<b>ためには、使った後、ぬれたままにしないことが</b>重要らしい。',
                    notes: [
                        'ことが tepat sebelum 重要 (〜ことが重要), slot terakhir.',
                        '使った後 adalah keterangan waktu, ada setelah ためには, slot kedua.',
                        'Benar. ぬれたままにしない = jangan biarkan tetap basah. Urutan: ためには → 使った後 → ★ぬれたままにしない → ことが.',
                        'ためには langsung setelah かびを防ぐ, slot pertama.'
                    ]
                }
            ]
        },
        {
            title: '問題3 — 文章の文法（作文の空欄）',
            points: 1.4,
            desc: 'Baca seluruh 作文 lalu pilih yang paling tepat untuk tiap nomor.',
            items: [
                {
                    n: 19, tag: '文章の文法', answer: 3, passageKey: 'p19',
                    text: '［19］に入るものはどれか。',
                    choices: ['思います', '思ってしまいます', '思っていたからです', '思ったことです'],
                    notes: [
                        '思います = bentuk sekarang; paragraf ini bercerita masa lalu (気にしていませんでした).',
                        '思ってしまいます = "tanpa sadar jadi berpikir" — tidak cocok untuk keyakinan biasa.',
                        'Benar. 思っていたからです = karena (waktu itu) saya berpikir begitu; menjelaskan mengapa dulu tidak peduli beda perusahaan.',
                        '思ったことです = "adalah hal yang saya pikirkan" — tidak melanjutkan 「〜だと」dengan wajar.'
                    ]
                },
                {
                    n: 20, tag: '文章の文法', answer: 4, passageKey: 'p19',
                    text: '［20］に入るものはどれか。',
                    choices: ['つまり', 'ところで', 'ちなみに', 'でも'],
                    notes: [
                        'つまり = dengan kata lain (merangkum/menyimpulkan hal yang sama).',
                        'ところで = ngomong-ngomong (mengganti topik).',
                        'ちなみに = sebagai tambahan informasi (sekilas).',
                        'Benar. でも = tetapi: barangnya sama, tetapi tiap perusahaan punya produk khas sendiri.'
                    ]
                },
                {
                    n: 21, tag: '文章の文法', answer: 1, passageKey: 'p19',
                    text: '［21］に入るものはどれか。',
                    choices: ['どの', 'その', 'この', 'あの'],
                    notes: [
                        'Benar. どの会社も = setiap perusahaan. どの dipakai karena membicarakan semua perusahaan yang sudah disebut.',
                        'その会社 = perusahaan itu (satu perusahaan tertentu).',
                        'この会社 = perusahaan ini (dekat pembicara).',
                        'あの会社 = perusahaan itu (jauh dari pembicara).'
                    ]
                },
                {
                    n: 22, tag: '文章の文法', answer: 2, passageKey: 'p19',
                    text: '［22］に入るものはどれか。',
                    choices: ['場所にしたのです', '場所なのです', '場所にするのでしょう', '場所なのでしょうか'],
                    notes: [
                        '場所にしたのです = "saya jadikan tempat" — tidak menjelaskan 「場所ではありません」.',
                        'Benar. 場所なのです = (memang) tempat seperti itu; sejajar dengan 「場所ではありません」di awal paragraf.',
                        '場所にするのでしょう = mungkin akan dijadikan tempat (dugaan).',
                        '場所なのでしょうか = apakah tempat seperti itu? (pertanyaan).'
                    ]
                }
            ]
        },
        {
            title: '読解・短文（Tanbun）',
            points: 3,
            desc: 'Empat bacaan pendek — 4 soal × 3 poin.',
            items: [
                {
                    n: 23, tag: '内容理解（短文）', answer: 2, passageKey: 'p23',
                    text: '「やってみようと思った」とあるが、何をしようと思ったのか。',
                    choices: [
                        'だしを使わないで料理すること。',
                        '野菜の皮からだしを取ること。',
                        '30分ぐらい煮てから野菜の皮をむくこと。',
                        '皮をむいていない野菜でスープを作ること。'
                    ],
                    notes: [
                        'Justru sebaliknya: dia ingin memanfaatkan dashi, bukan menghindarinya.',
                        'Benar. 野菜の皮は…捨てていたが、今度、私もやってみよう = mencoba membuat dashi dari kulit sayur.',
                        'Terbalik: kulitnya yang direbus untuk diambil dashinya, bukan direbus dulu baru dikupas.',
                        'Yang dipakai adalah kulit sayurnya, bukan sayur yang belum dikupas.'
                    ]
                },
                {
                    n: 24, tag: '情報検索（短文）', answer: 4, passageKey: 'p24',
                    text: 'ピクニックに参加するときに会員になろうと思っている人は、どうしなければならないか。',
                    choices: [
                        'メールで参加の連絡をして、当日、年会費と飲み物を持っていく。',
                        '当日、年会費とお菓子と飲み物を持っていく。',
                        '当日、年会費と参加費と飲み物を持っていく。',
                        '当日、年会費と飲み物を持っていく。'
                    ],
                    notes: [
                        'Pengumuman menyebut 参加の連絡は不要 — tidak perlu email.',
                        'お菓子は準備します (panitia menyiapkan) — tidak perlu dibawa.',
                        'Kalau jadi anggota, 参加費は無料 — tidak perlu bayar 300円.',
                        'Benar. Bayar 年会費 2,000円 di tempat → jadi anggota → 参加費 gratis; minuman tetap harus dibawa sendiri.'
                    ]
                },
                {
                    n: 25, tag: '内容理解（短文）', answer: 2, passageKey: 'p25',
                    text: '旅館の人が、このメールで伝えたいことはどれか。',
                    choices: [
                        '３月２５日の「和室」は空いているが、「和洋室」も検討してほしい。',
                        '３月２５日の「和室」は予約できないので、「和洋室」を検討してほしい。',
                        '３月２５日はどの部屋も予約できないので、別の日を検討してほしい。',
                        '「和室」は人気があって予約が取りにくいので、早めに予約してほしい。'
                    ],
                    notes: [
                        '和室 tidak kosong: 「和室」は全室予約が入っております.',
                        'Benar. 和室 penuh → tawarkan 和洋室 (masih bisa dipesan).',
                        '和洋室 masih tersedia, jadi bukan "semua kamar penuh".',
                        'Bukan inti pesan; kalimat 桜の時期 hanya saran tambahan agar cepat memesan.'
                    ]
                },
                {
                    n: 26, tag: '内容理解（短文）', answer: 1, passageKey: 'p26',
                    text: 'この文章では、東京の地下鉄はどのような工夫をしていると言っているか。',
                    choices: [
                        '駅と駅の間に坂を作り、電車が使用するエネルギーが少なくなるようにしてある。',
                        '少ないエネルギーで坂を走れる電車を使用するようにしている。',
                        '坂を減らして、少ないエネルギーで電車のスピードが出せるようにしてある。',
                        '走る電車の数をできるだけ少なくして、使用するエネルギーを減らしている。'
                    ],
                    notes: [
                        'Benar. Stasiun dibuat dangkal, tengah antar-stasiun digali dalam → keluar stasiun menurun (ngebut alami), mendekati stasiun menanjak (mudah berhenti) = hemat energi.',
                        'Bukan kereta khusus; yang diatur adalah bentuk jalurnya.',
                        'Justru tanjakan sengaja dibuat, bukan dikurangi.',
                        'Jumlah kereta tidak dikurangi; yang berkurang adalah energi per perjalanan.'
                    ]
                }
            ]
        },
        {
            title: '読解・中文（Chūbun）',
            points: 3.5,
            desc: 'Dua bacaan sedang — 6 soal × 3,5 poin.',
            items: [
                {
                    n: 27, tag: '内容理解（中文）', answer: 1, passageKey: 'p27',
                    text: '①「この水筒」とあるが、どのような水筒か。',
                    choices: [
                        '飲み物の温度が変わりにくい、直接口をつけて飲む水筒',
                        '飲み物の温度が変わりにくい、コップが付いている水筒',
                        '熱い飲み物を冷ましやすい、直接口をつけて飲む水筒',
                        '熱い飲み物を冷ましやすい、コップが付いている水筒'
                    ],
                    notes: [
                        'Benar. コップが付いていない、直接口をつけて飲む + 温度が長時間変わらない.',
                        'Yang dibeli justru yang tanpa cangkir; yang コップ付き dibeli belakangan.',
                        'Dia tidak memilih karena mudah didinginkan, tetapi karena suhunya tahan lama.',
                        'Gabungan yang salah: yang dipilih tanpa cangkir dan bukan karena mudah didinginkan.'
                    ]
                },
                {
                    n: 28, tag: '内容理解（中文）', answer: 3, passageKey: 'p27',
                    text: '②「困った」とあるが、どのようなことか。',
                    choices: [
                        '熱い飲み物を外で飲む機会が少なくなったこと',
                        '熱い飲み物を入れたら、水筒が壊れてしまったこと',
                        '熱い飲み物が水筒から直接飲めなかったこと',
                        '熱い飲み物がすぐに冷めてしまったこと'
                    ],
                    notes: [
                        'Tidak dibahas sama sekali.',
                        'Botolnya tidak rusak — masalahnya kepanasan saat diminum.',
                        'Benar. 熱すぎて、直接は飲めなかった — karena tanpa cangkir, tidak bisa langsung diminum.',
                        'Justru sebaliknya: suhunya bertahan lama.'
                    ]
                },
                {
                    n: 29, tag: '内容理解（中文）', answer: 4, passageKey: 'p27',
                    text: '③「最初に考えていたよりはお金がかかってしまった」とあるが、それはなぜか。',
                    choices: [
                        'ペットボトルを買うことが増えたから',
                        'とても高い水筒を買うことになったから',
                        '水筒とは別にコップも買うことになったから',
                        '水筒を2本も買うことになったから'
                    ],
                    notes: [
                        'Justru ペットボトルも買わなくなった (berhenti membeli).',
                        'Dikatakan どちらの水筒もそれほど高くはなかった — bukan karena mahal.',
                        'Yang dibeli adalah botol kedua yang sudah ada cangkirnya, bukan cangkir terpisah.',
                        'Benar. Awalnya merasa 1 botol cukup, akhirnya membeli botol コップ付き juga = 2 botol.'
                    ]
                },
                {
                    n: 30, tag: '内容理解（中文）', answer: 4, passageKey: 'p30',
                    text: '①「この問題」とあるが、何か。',
                    choices: [
                        '日本にカラスが多すぎること',
                        '日本にカラスを嫌がる人が多いこと',
                        'カラスが人に向かって飛んできたり、食物を取ったりして、危険で困ること',
                        '「私」の町の公園に、カラスが夕方たくさん集まってきて、うるさくて怖いこと'
                    ],
                    notes: [
                        'Terlalu umum; 「この問題」menunjuk masalah di kota penulis.',
                        'Hanya latar belakang (ada orang yang tidak suka), bukan masalah yang dimaksud.',
                        'Ini juga latar belakang umum di paragraf pertama; masalahnya lebih spesifik.',
                        'Benar. Paragraf kedua: gagak berkumpul tiap sore di taman, suaranya ribut dan jumlahnya banyak sehingga menakutkan.'
                    ]
                },
                {
                    n: 31, tag: '内容理解（中文）', answer: 4, passageKey: 'p30',
                    text: 'どのような②「実験」か。',
                    choices: [
                        'カラスを「集まっても問題のない場所」でよく眠らせて、静かにさせる実験',
                        'カラスが「いてほしくない場所」にいても、鳴き声は周りに聞こえないようにする実験',
                        'カラスの苦手な食べ物を利用して、「いてほしくない場所」に来ないようにする実験',
                        'カラスの鳴き方の違いを利用して、「集まっても問題のない場所」に行かせる実験'
                    ],
                    notes: [
                        'Tidak ada upaya menidurkan gagak; yang dimanfaatkan adalah suara.',
                        'Bukan meredam suara, tetapi memindahkan gagak.',
                        'Makanan tidak dipakai dalam percobaan ini.',
                        'Benar. 鳴き方の違いを利用して、「いてほしくない場所」から「集まっても問題のない場所」に移動させる.'
                    ]
                },
                {
                    n: 32, tag: '内容理解（中文）', answer: 3, passageKey: 'p30',
                    text: '「私」の町のカラスの問題について、「私」はどう考えているか。',
                    choices: [
                        '「私」の町で成功した方法を、これからも続けていきたい',
                        '「私」の町でも、別の町で成功した方法を使って解決してほしい',
                        '別の町で成功した方法とは違う、「私」の町に合った新しい方法が必要だ',
                        '別の町で成功した方法は「私」の町では使えないから、解決はあきらめよう'
                    ],
                    notes: [
                        'Metode itu berhasil di kota lain, bukan di kota penulis.',
                        'Metode itu tidak bisa dipakai: 同じ方法は使えそうにありません.',
                        'Benar. 私の町に合った解決方法が見つかればいい = perlu cara baru yang cocok untuk kotanya.',
                        'Penulis tidak menyerah; dia berharap ada solusi yang cocok.'
                    ]
                }
            ]
        },
        {
            title: '読解・長文（Chōbun）',
            points: 4.5,
            desc: 'Satu bacaan panjang — 4 soal × 4,5 poin.',
            items: [
                {
                    n: 33, tag: '内容理解（長文）', answer: 3, passageKey: 'p33',
                    text: '「私」は、なぜ絵本の読み聞かせ活動に参加することにしたのか。',
                    choices: [
                        'いい絵本が見つけられなくて困っている先生を助けたかったから。',
                        '絵本を読むことになって困っている妻を助けたかったから。',
                        '「私」が絵本を読んだら娘が喜ぶと、妻が言ったから。',
                        '子供たちに絵本の良さを伝えたかったから。'
                    ],
                    notes: [
                        'Guru kesulitan karena sedikit orang tua yang bisa ikut, bukan karena sulit cari buku.',
                        'Istri tidak sedang kesulitan membaca; dia hanya mengajak.',
                        'Benar. 妻は「あなたが行ったら、きっと京子は喜ぶよ」と言った → 娘が喜ぶならと思って参加.',
                        'Niat baik itu ada, tetapi bukan alasan yang disebutkan.'
                    ]
                },
                {
                    n: 34, tag: '内容理解（長文）', answer: 3, passageKey: 'p33',
                    text: '①「娘の前で練習してよかった」とあるが、なぜか。',
                    choices: [
                        '娘が絵本の内容に興味を持ってくれたから。',
                        '違う絵本のほうがいいと娘が言ってくれたから。',
                        '学校での読み聞かせのやり方を知ることができたから。',
                        '本の横からでも字がうまく読める方法を娘が教えてくれたから。'
                    ],
                    notes: [
                        'Saat latihan, yang terjadi justru koreksi cara membaca, bukan minat pada isi.',
                        'Tidak ada saran mengganti buku.',
                        'Benar. Dari 娘 dia tahu 学校では絵が見えるように本を子供たちに向けて読む → 本の横から読む必要があり、本番前に練習できた.',
                        '娘 memberi tahu caranya, tetapi bukan "mengajari cara membaca dari samping" — itu konsekuensinya.'
                    ]
                },
                {
                    n: 35, tag: '内容理解（長文）', answer: 4, passageKey: 'p33',
                    text: '②「予想」とあるが、どのような予想か。',
                    choices: [
                        '先生が選んでくれた絵本なので、子供たちは興味を持つだろう。',
                        '生徒の親たちが選んだ絵本なので、子供たちも好きになるだろう。',
                        '今の子供たちに人気がある絵本なので、子供たちはとても喜ぶだろう。',
                        '自分が昔読んでとても面白かった絵本なので、今の子供たちも興味を持つだろう。'
                    ],
                    notes: [
                        'Buku dipilih sendiri oleh penulis, bukan oleh guru.',
                        'Bukan dipilih oleh para orang tua secara umum.',
                        'Tidak disebut buku itu sedang populer di kalangan anak sekarang.',
                        'Benar. 私が子供のころに好きだった本…今の子供たちも興味を持ってくれると思った.'
                    ]
                },
                {
                    n: 36, tag: '内容理解（長文）', answer: 4, passageKey: 'p33',
                    text: '③「娘はきっとうれしかったのだろう」とあるが、「私」はなぜそう思ったのか。',
                    choices: [
                        '娘が「面白かった。」と言ってくれたから。',
                        '娘が、ほかの子供たちの感想をうれしそうに伝えてくれたから。',
                        '娘が、いすを用意して「私」を歓迎していたとわかったから。',
                        '娘の言葉から、また読み聞かせに来てほしいという気持ちを感じたから。'
                    ],
                    notes: [
                        '「面白かった」dikatakan oleh anak-anak sekelas, bukan oleh 娘.',
                        'Tidak ada bagian 娘 menceritakan reaksi teman-temannya.',
                        'Kursi disiapkan, tetapi 娘 justru kecewa karena ayahnya tidak duduk.',
                        'Benar. 娘 berkata 「次は座ってね」→ 「次は」menunjukkan dia ingin ayahnya datang lagi = dia senang.'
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
                    n: 37, tag: '情報検索', answer: 1, passageKey: 'p37',
                    text: '会社員の森山さんは、水曜日か土曜日の17時以降に、鳥山図書館にある資料を読みに行こうと思っている。同じ席を2時間利用したいが、何曜日に、どの席を利用すればいいか。',
                    choices: [
                        '水曜日に、読書席Aを利用する。',
                        '水曜日に、読書席Aか読書席Bを利用する。',
                        '土曜日に、読書席Aを利用する。',
                        '土曜日に、読書席Aか読書席Bを利用する。'
                    ],
                    notes: [
                        'Benar. Hari kerja buka sampai 20:00 (17:00 + 2 jam masih masuk), dan hanya 読書席A yang tanpa batas waktu (読書席B maksimal 1 jam 30 menit).',
                        '読書席B hanya 1時間30分, tidak cukup untuk 2 jam.',
                        'Sabtu tutup 18:00, jadi mulai 17:00 tidak mungkin 2 jam.',
                        'Sabtu tutup 18:00 dan 読書席B dibatasi 1 jam 30 menit.'
                    ]
                },
                {
                    n: 38, tag: '情報検索', answer: 1, passageKey: 'p37',
                    text: '高校生のクレアさんは、鳥山図書館で、平日の15時ごろから1時間勉強をしたいと思っている。勉強には自分のパソコンを使いたい。クレアさんはどうすればいいか。',
                    choices: [
                        '貸し出しカードを持って受付に行き、読書席Bか学習席の申し込みをする。',
                        '貸し出しカードを持って受付に行き、学習席かインターネット席の申し込みをする。',
                        '読書席Bか学習席を利用する。申し込みは必要ない。',
                        '学習席かインターネット席を利用する。申し込みは必要ない。'
                    ],
                    notes: [
                        'Benar. 読書席B dan 学習席 sama-sama mengizinkan PC sendiri (1 jam cukup, batas 1,5 jam / 3 jam), dan keduanya wajib daftar dengan 貸し出しカード.',
                        'インターネット席 memakai PC perpustakaan, bukan PC sendiri.',
                        '読書席B dan 学習席 tetap perlu 申し込み.',
                        'Internet席 tidak cocok (PC perpustakaan) dan 学習席 butuh 申し込み.'
                    ]
                }
            ]
        }
    ]
};
