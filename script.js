const movies = [
  {
    title: "Dune: Çöl Gezegeni",
    originalTitle: "Dune: Part Two",
    year: 2024,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.5",
    availability: "Max",
    release: "2024 yapımı",
    posterTitle: "DUNE",
    posterSubtitle: "Part Two",
    posterBg: "linear-gradient(145deg, #edb45f 0%, #ae593b 37%, #3b263c 74%, #191925 100%)",
    posterGlow: "rgba(255, 193, 104, .8)",
    summary: "Arrakis'in çöl dünyasında Paul Atreides, Fremen halkıyla birlikte yeni bir yolculuğa çıkar. Geçmişinin yükü, yaklaşan tehlikeler ve vereceği kararlar onu büyük bir sınavla karşı karşıya bırakırken; film görkemli dünyası, güçlü karakterleri ve etkileyici görsel anlatımıyla dikkat çekiyor.",
  },
  {
    title: "Oppenheimer",
    originalTitle: "Oppenheimer",
    year: 2023,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.3",
    availability: "Prime Video",
    release: "2023 yapımı",
    posterTitle: "OPPENHEIMER",
    posterSubtitle: "Bir dünyanın başlangıcı",
    posterBg: "linear-gradient(150deg, #b85b37 0%, #692e2b 45%, #27202a 100%)",
    posterGlow: "rgba(248, 115, 57, .7)",
    summary: "Fizikçi J. Robert Oppenheimer'ın bilim dünyasındaki yükselişini ve İkinci Dünya Savaşı yıllarında yürüttüğü tarihî araştırma projesini anlatan biyografik bir drama. Bilimsel merak, büyük sorumluluklar ve insanlığın aldığı kararlar üzerine düşündürücü bir hikâye.",
  },
  {
    title: "Spider-Man: Örümcek Evreninde",
    originalTitle: "Across the Spider-Verse",
    year: 2023,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.6",
    availability: "Netflix",
    release: "2023 yapımı",
    posterTitle: "SPIDER-VERSE",
    posterSubtitle: "Şehirler arası",
    posterBg: "linear-gradient(150deg, #fa635c 0%, #9d356b 45%, #312850 100%)",
    posterGlow: "rgba(247, 113, 152, .75)",
    summary: "Miles Morales, farklı evrenlerden gelen örümcek kahramanlarla tanışırken kendi kimliğini ve sorumluluklarını keşfetmeye devam eder. Renkli animasyon tarzı, hareketli anlatımı ve arkadaşlık üzerine hikâyesiyle her yaştan izleyiciye hitap eden bir macera.",
  },
  {
    title: "The Batman",
    originalTitle: "The Batman",
    year: 2022,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "7.8",
    availability: "Max",
    release: "2022 yapımı",
    posterTitle: "THE BATMAN",
    posterSubtitle: "Geceye dönüş",
    posterBg: "linear-gradient(150deg, #853a3e 0%, #42242f 45%, #191820 100%)",
    posterGlow: "rgba(226, 68, 73, .66)",
    summary: "Gotham'ın karanlık sokaklarında genç Batman, şehrin derinlerine uzanan gizemli bir soruşturmanın izini sürer. Dedektiflik ögelerini öne çıkaran bu atmosferik hikâye, Bruce Wayne'in adalet anlayışını ve şehrin karmaşık yüzünü inceliyor.",
  },
  {
    title: "Interstellar",
    originalTitle: "Interstellar",
    year: 2014,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.7",
    availability: "Prime Video",
    release: "2014 yapımı",
    posterTitle: "INTERSTELLAR",
    posterSubtitle: "Sonsuzluğun ötesinde",
    posterBg: "linear-gradient(150deg, #9e7756 0%, #49404a 44%, #1b2030 100%)",
    posterGlow: "rgba(226, 189, 138, .62)",
    summary: "Dünya'nın geleceği belirsizleşirken bir grup astronot, insanlık için yeni bir yaşam ihtimalini araştırmak üzere yıldızlararası bir yolculuğa çıkar. Bilim, keşif ve aile bağlarını buluşturan film, uzayın büyüklüğü karşısında insan olmanın anlamını sorguluyor.",
  },
  {
    title: "Soul",
    originalTitle: "Soul",
    year: 2020,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.0",
    availability: "Disney+",
    release: "2020 yapımı",
    posterTitle: "SOUL",
    posterSubtitle: "Müziğin ritminde",
    posterBg: "linear-gradient(150deg, #60aab3 0%, #46627f 48%, #292543 100%)",
    posterGlow: "rgba(133, 216, 222, .68)",
    summary: "Caz müzisyeni olmayı hayal eden Joe, hayatında yeni bir sayfa açmaya hazırlanırken kendini beklenmedik bir yolculuğun içinde bulur. Renkli animasyonu ve içten anlatımıyla Soul; tutkular, küçük mutluluklar ve hayatta neyin önemli olduğu üzerine sıcak bir hikâye sunuyor.",
  },
  {
    title: "Dune: Çöl Gezegeni Bölüm Bir",
    originalTitle: "Dune",
    year: 2021,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.0",
    availability: "Max",
    release: "2021 yapımı",
    posterTitle: "DUNE",
    posterSubtitle: "Çöl gezegeni",
    posterBg: "linear-gradient(150deg, #bc975c 0%, #71523e 46%, #282530 100%)",
    posterGlow: "rgba(236, 191, 118, .7)",
    summary: "Genç Paul Atreides, ailesiyle birlikte evrenin en değerli kaynağının bulunduğu çöl gezegeni Arrakis'e gider. Zorlu doğası ve siyasi çekişmelerle şekillenen bu dünyada Paul, ailesinin geleceğini ve kendi yerini anlamaya çalışır. Büyük ölçekli bilim kurgu evrenine etkileyici bir giriş.",
  },
  {
    title: "Everything Everywhere All at Once",
    originalTitle: "Everything Everywhere All at Once",
    year: 2022,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "7.8",
    availability: "Prime Video",
    release: "2022 yapımı",
    posterTitle: "EVERYTHING",
    posterSubtitle: "Her yerde, aynı anda",
    posterBg: "linear-gradient(145deg, #df81a4 0%, #7759a2 46%, #282a48 100%)",
    posterGlow: "rgba(216, 145, 227, .72)",
    summary: "Gündelik hayatın telaşı içindeki Evelyn, beklenmedik bir karşılaşmanın ardından birbirinden farklı dünyaların kapısını aralar. Absürt mizahı, yaratıcı aksiyon sahneleri ve aile ilişkilerine dair samimi yaklaşımıyla türleri harmanlayan sıra dışı bir macera.",
  },
  {
    title: "Başlangıç",
    originalTitle: "Inception",
    year: 2010,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.8",
    availability: "Max",
    release: "2010 yapımı",
    posterTitle: "INCEPTION",
    posterSubtitle: "Zihnin sınırlarında",
    posterBg: "linear-gradient(145deg, #7a9fa3 0%, #465367 48%, #20202b 100%)",
    posterGlow: "rgba(154, 208, 211, .68)",
    summary: "Dom Cobb, insanların rüyalarına girerek sırları ortaya çıkarma konusunda uzman bir hırsızdır. Bu kez alışılmış görevlerinden çok daha farklı bir teklifle karşılaşır. Gerçeklik algısını sorgulatan film, sürükleyici temposu ve yaratıcı dünyasıyla öne çıkıyor.",
  },
  {
    title: "Ters Yüz 2",
    originalTitle: "Inside Out 2",
    year: 2024,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "7.5",
    availability: "Disney+",
    release: "2024 yapımı",
    posterTitle: "INSIDE OUT",
    posterSubtitle: "Yeni duygular",
    posterBg: "linear-gradient(145deg, #f3a652 0%, #df6681 46%, #554b9a 100%)",
    posterGlow: "rgba(255, 190, 100, .75)",
    summary: "Riley büyürken zihnindeki duygu merkezine yeni hisler katılır ve alışılmış düzen değişmeye başlar. Renkli animasyonu ve mizahıyla çocukların olduğu kadar yetişkinlerin de kendinden bir şeyler bulabileceği, duyguları anlamaya dair sıcak bir devam filmi.",
  },
  {
    title: "Barbie",
    originalTitle: "Barbie",
    year: 2023,
    genre: "komedi",
    genreLabel: "Komedi",
    rating: "6.8",
    availability: "Max",
    release: "2023 yapımı",
    posterTitle: "BARBIE",
    posterSubtitle: "Pembe bir macera",
    posterBg: "linear-gradient(145deg, #f279a8 0%, #c84783 48%, #653565 100%)",
    posterGlow: "rgba(255, 166, 203, .76)",
    summary: "Barbie'nin renkli ve kusursuz görünen dünyası, beklenmedik sorularla farklı bir yöne doğru değişir. Gerçek dünyaya uzanan eğlenceli macerası boyunca kimlik, özgüven ve beklentiler üzerine düşündüren; mizahı ve görsel tarzıyla dikkat çeken bir komedi.",
  },
  {
    title: "Bıçaklar Çekildi",
    originalTitle: "Knives Out",
    year: 2019,
    genre: "gerilim",
    genreLabel: "Gerilim",
    rating: "7.9",
    availability: "Netflix",
    release: "2019 yapımı",
    posterTitle: "KNIVES OUT",
    posterSubtitle: "Her şey göründüğü gibi değil",
    posterBg: "linear-gradient(145deg, #c59b63 0%, #775747 47%, #292532 100%)",
    posterGlow: "rgba(237, 199, 123, .7)",
    summary: "Ünlü bir yazarın malikanesinde yaşanan olayın ardından dedektif Benoit Blanc, birbirinden farklı aile üyeleriyle konuşarak gerçeği araştırır. Zekice ipuçları, nükteli diyaloglar ve sürprizli atmosferiyle klasik gizem filmlerine eğlenceli bir yorum.",
  },
  {
    title: "Yüzüklerin Efendisi: Yüzük Kardeşliği",
    originalTitle: "The Lord of the Rings: The Fellowship of the Ring",
    year: 2001,
    genre: "fantastik",
    genreLabel: "Fantastik",
    rating: "8.9",
    availability: "Max",
    release: "2001 yapımı",
    posterTitle: "YÜZÜK KARDEŞLİĞİ",
    posterSubtitle: "Orta Dünya'ya yolculuk",
    posterBg: "linear-gradient(145deg, #8b9b68 0%, #53614c 45%, #272a2a 100%)",
    posterGlow: "rgba(190, 202, 132, .68)",
    summary: "Huzurlu Shire'da yaşayan Frodo, taşıdığı yüzüğün Orta Dünya'nın kaderini değiştirebilecek güce sahip olduğunu öğrenir. Farklı halklardan yol arkadaşlarıyla tehlikeli bir yolculuğa çıkar. Dostluk, cesaret ve fantastik dünyasıyla unutulmaz bir macera.",
  },
  {
    title: "Whiplash",
    originalTitle: "Whiplash",
    year: 2014,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.5",
    availability: "Prime Video",
    release: "2014 yapımı",
    posterTitle: "WHIPLASH",
    posterSubtitle: "Ritmin sınırında",
    posterBg: "linear-gradient(145deg, #bd633d 0%, #68362f 46%, #22212a 100%)",
    posterGlow: "rgba(245, 133, 82, .72)",
    summary: "Genç bir davulcu, prestijli bir müzik okulunda zorlu ve talepkâr bir eğitmenin dikkatini çeker. Müzik tutkusunu ve başarı arzusunu merkeze alan bu yoğun drama, ritmi ve güçlü oyunculuklarıyla izleyiciyi prova odasının içine taşıyor.",
  },
  {
    title: "Coco",
    originalTitle: "Coco",
    year: 2017,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.4",
    availability: "Disney+",
    release: "2017 yapımı",
    posterTitle: "COCO",
    posterSubtitle: "Müziğin hatırası",
    posterBg: "linear-gradient(145deg, #e9954d 0%, #ad4c4e 48%, #49305b 100%)",
    posterGlow: "rgba(255, 190, 93, .78)",
    summary: "Müziğe tutkuyla bağlı Miguel, ailesinin geçmişini anlamaya çalışırken rengârenk ve sıra dışı bir dünyada kendini bulur. Aile bağlarını, anıları ve hayallerin peşinden gitmeyi anlatan bu animasyon, neşeli müzikleri ve duygusal hikâyesiyle öne çıkıyor.",
  },
  {
    title: "Sicario",
    originalTitle: "Sicario",
    year: 2015,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "7.7",
    availability: "Prime Video",
    release: "2015 yapımı",
    posterTitle: "SICARIO",
    posterSubtitle: "Sınırın ötesinde",
    posterBg: "linear-gradient(145deg, #c49a5e 0%, #6d5542 45%, #272530 100%)",
    posterGlow: "rgba(224, 179, 105, .68)",
    summary: "Bir FBI ajanı, sınır ötesindeki tehlikeli bir operasyona katıldığında görev ve adalet anlayışını yeniden değerlendirmek zorunda kalır. Gerilimi adım adım yükselten film, güçlü atmosferi ve ahlaki ikilemleriyle dikkat çeken bir suç aksiyonu.",
  },
  {
    title: "Zamanın Ötesinde",
    originalTitle: "Arrival",
    year: 2016,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "7.9",
    availability: "Netflix",
    release: "2016 yapımı",
    posterTitle: "ARRIVAL",
    posterSubtitle: "İlk temas",
    posterBg: "linear-gradient(145deg, #9ab0b1 0%, #536a73 48%, #282738 100%)",
    posterGlow: "rgba(184, 218, 210, .68)",
    summary: "Dünya'nın farklı noktalarında beliren gizemli araçların ardından bir dilbilimci, ziyaretçilerle iletişim kurmak üzere görevlendirilir. İlk temas fikrine sakin ve düşündürücü bir yaklaşım getiren film, iletişim ve zaman üzerine etkileyici bir bilim kurgu hikâyesi anlatıyor.",
  },
  {
    title: "Grand Budapest Oteli",
    originalTitle: "The Grand Budapest Hotel",
    year: 2014,
    genre: "komedi",
    genreLabel: "Komedi",
    rating: "8.1",
    availability: "Disney+",
    release: "2014 yapımı",
    posterTitle: "GRAND BUDAPEST",
    posterSubtitle: "Otelin sırları",
    posterBg: "linear-gradient(145deg, #dd8a9e 0%, #a34a74 46%, #493253 100%)",
    posterGlow: "rgba(245, 161, 185, .74)",
    summary: "Avrupa'daki şık bir otelde çalışan Gustave ve genç yardımcısı Zero, kendilerini değerli bir mirasın çevresinde gelişen tuhaf bir maceranın içinde bulur. Kendine özgü renk paleti, hızlı mizahı ve unutulmaz karakterleriyle masalsı bir komedi.",
  },
  {
    title: "Küçük Kadınlar",
    originalTitle: "Little Women",
    year: 2019,
    genre: "dram",
    genreLabel: "Dram",
    rating: "7.8",
    availability: "Netflix",
    release: "2019 yapımı",
    posterTitle: "LITTLE WOMEN",
    posterSubtitle: "Kendi hikâyeni yaz",
    posterBg: "linear-gradient(145deg, #b99576 0%, #856c72 47%, #343044 100%)",
    posterGlow: "rgba(228, 194, 161, .7)",
    summary: "March kardeşler, farklı hayallerini ve hayatın değişen koşullarını paylaşırken kendi yollarını bulmaya çalışır. Aile bağlarını ve bağımsızlık arayışını sıcak bir dille ele alan bu dönem draması, güçlü karakterleriyle izleyiciyi kardeşlerin dünyasına davet ediyor.",
  },
  {
    title: "Pan'ın Labirenti",
    originalTitle: "Pan's Labyrinth",
    year: 2006,
    genre: "fantastik",
    genreLabel: "Fantastik",
    rating: "8.2",
    availability: "Max",
    release: "2006 yapımı",
    posterTitle: "PAN'IN LABİRENTİ",
    posterSubtitle: "Gizemli bir masal",
    posterBg: "linear-gradient(145deg, #71916e 0%, #455b4d 45%, #292631 100%)",
    posterGlow: "rgba(163, 205, 132, .68)",
    summary: "Genç Ofelia, yeni taşındığı yerde karşılaştığı eski bir labirentin gizemini keşfeder. Gerçek hayatın zorluklarıyla fantastik bir dünyanın iç içe geçtiği film, karanlık masal atmosferi ve etkileyici tasarımıyla hafızada yer ediyor.",
  },
  {
    title: "Zindanlar ve Ejderhalar: Hırsızlar Arasında Onur",
    originalTitle: "Dungeons & Dragons: Honor Among Thieves",
    year: 2023,
    genre: "fantastik",
    genreLabel: "Fantastik",
    rating: "7.3",
    availability: "Prime Video",
    release: "2023 yapımı",
    posterTitle: "DUNGEONS & DRAGONS",
    posterSubtitle: "Ekip hazır mı?",
    posterBg: "linear-gradient(145deg, #ae7651 0%, #73508b 48%, #292638 100%)",
    posterGlow: "rgba(207, 151, 111, .7)",
    summary: "Renkli bir maceracı ekibi, tehlikeli bir görevi tamamlamak için büyülü bir dünyada yola çıkar. Masaüstü rol yapma oyununun ruhunu mizah, fantastik yaratıklar ve ekip çalışmasıyla birleştiren eğlenceli bir serüven.",
  },
  {
    title: "Parasite",
    originalTitle: "Parasite",
    year: 2019,
    genre: "gerilim",
    genreLabel: "Gerilim",
    rating: "8.5",
    availability: "Max",
    release: "2019 yapımı",
    posterTitle: "PARASITE",
    posterSubtitle: "İki ayrı dünya",
    posterBg: "linear-gradient(145deg, #9eac7a 0%, #596754 46%, #252632 100%)",
    posterGlow: "rgba(185, 202, 137, .65)",
    summary: "İşsiz bir aile, varlıklı bir hanenin günlük yaşamına adım adım dahil olur. Sınıf farklılıklarını kara mizah ve gerilimle işleyen film, beklenmedik yönlere evrilen hikâyesi ve incelikli anlatımıyla izleyiciyi düşündürüyor.",
  },
  {
    title: "Baba",
    originalTitle: "The Godfather",
    year: 1972,
    genre: "suç",
    genreLabel: "Suç",
    rating: "8.7",
    availability: "Max",
    release: "1972 yapımı",
    posterTitle: "THE GODFATHER",
    posterSubtitle: "Bir aile destanı",
    posterBg: "linear-gradient(145deg, #9a6f48 0%, #503b35 48%, #201c24 100%)",
    posterGlow: "rgba(220, 174, 113, .68)",
    summary: "Güçlü bir İtalyan-Amerikan ailesinin lideri, ailesini ve kurduğu düzeni korumaya çalışırken yeni kuşak kendi geleceğini şekillendirmeye başlar. Aile bağları, sadakat ve güç üzerine kurulu, sinema tarihinin en etkili suç dramalarından biri.",
  },
  {
    title: "Esaretin Bedeli",
    originalTitle: "The Shawshank Redemption",
    year: 1994,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.7",
    availability: "Max",
    release: "1994 yapımı",
    posterTitle: "SHAWSHANK",
    posterSubtitle: "Umut, en karanlık yerde",
    posterBg: "linear-gradient(145deg, #82969a 0%, #485b63 47%, #22232c 100%)",
    posterGlow: "rgba(173, 202, 205, .68)",
    summary: "Haksız yere hapse gönderilen Andy, zorlu hapishane yaşamında yeni dostluklar kurar ve umudunu kaybetmemeye çalışır. İnsan dayanıklılığı ve dostluk üzerine zamansız bir drama.",
  },
  {
    title: "Ucuz Roman",
    originalTitle: "Pulp Fiction",
    year: 1994,
    genre: "suç",
    genreLabel: "Suç",
    rating: "8.5",
    availability: "Prime Video",
    release: "1994 yapımı",
    posterTitle: "PULP FICTION",
    posterSubtitle: "Los Angeles'tan hikâyeler",
    posterBg: "linear-gradient(145deg, #c49254 0%, #784b3e 48%, #28202a 100%)",
    posterGlow: "rgba(242, 188, 108, .7)",
    summary: "Los Angeles'ta yolları kesişen suçluların, boksörlerin ve sıradan insanların hikâyeleri beklenmedik biçimde birbirine bağlanır. Kendine özgü anlatımı, keskin diyalogları ve kara mizahıyla kültleşmiş bir suç filmi.",
  },
  {
    title: "Matrix",
    originalTitle: "The Matrix",
    year: 1999,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.2",
    availability: "Netflix",
    release: "1999 yapımı",
    posterTitle: "THE MATRIX",
    posterSubtitle: "Gerçekliği sorgula",
    posterBg: "linear-gradient(145deg, #65936c 0%, #345542 47%, #171f21 100%)",
    posterGlow: "rgba(131, 224, 138, .62)",
    summary: "Bilgisayar programcısı Neo, yaşadığı dünyanın göründüğü gibi olmayabileceğini keşfeder ve gerçeğin peşine düşer. Bilim kurgu, felsefe ve yenilikçi aksiyon sahnelerini bir araya getiren modern bir klasik.",
  },
  {
    title: "Kara Şövalye",
    originalTitle: "The Dark Knight",
    year: 2008,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "8.5",
    availability: "Max",
    release: "2008 yapımı",
    posterTitle: "THE DARK KNIGHT",
    posterSubtitle: "Gotham'ın kaderi",
    posterBg: "linear-gradient(145deg, #788187 0%, #41434b 47%, #1b1a20 100%)",
    posterGlow: "rgba(175, 190, 202, .58)",
    summary: "Batman, Gotham'da düzeni tehdit eden kaotik bir düşmanla karşı karşıya gelir. Şehrin güvenliği için alınan kararlar kahramanlık, adalet ve sorumluluk kavramlarını sınarken, film çizgi roman uyarlamalarına karanlık ve gerçekçi bir yaklaşım getiriyor.",
  },
  {
    title: "Ruhların Kaçışı",
    originalTitle: "Spirited Away",
    year: 2001,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.5",
    availability: "Netflix",
    release: "2001 yapımı",
    posterTitle: "SPIRITED AWAY",
    posterSubtitle: "Büyülü bir yolculuk",
    posterBg: "linear-gradient(145deg, #86a79e 0%, #557b77 46%, #282a3a 100%)",
    posterGlow: "rgba(175, 225, 194, .68)",
    summary: "Yeni bir yere taşınan Chihiro, ailesiyle birlikte kendini gizemli varlıkların yaşadığı büyülü bir dünyada bulur. Japon folklorundan izler taşıyan, hayal gücü zengin ve büyüme üzerine dokunaklı bir animasyon.",
  },
  {
    title: "Your Name",
    originalTitle: "Your Name",
    year: 2016,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.5",
    availability: "Crunchyroll",
    release: "2016 yapımı",
    posterTitle: "YOUR NAME",
    posterSubtitle: "Gökyüzünde kesişen yollar",
    posterBg: "linear-gradient(145deg, #8b9bcf 0%, #645f9c 48%, #342c51 100%)",
    posterGlow: "rgba(191, 191, 255, .75)",
    summary: "Japonya'nın farklı yerlerinde yaşayan iki genç, açıklayamadıkları bir bağ sayesinde birbirlerinin hayatını deneyimlemeye başlar. Görsel güzelliği, romantik anlatımı ve gizemli atmosferiyle dünya çapında sevilen bir anime filmi.",
  },
  {
    title: "Gladyatör",
    originalTitle: "Gladiator",
    year: 2000,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "8.2",
    availability: "Prime Video",
    release: "2000 yapımı",
    posterTitle: "GLADIATOR",
    posterSubtitle: "Roma'da onur mücadelesi",
    posterBg: "linear-gradient(145deg, #bd8a55 0%, #76533e 46%, #27232a 100%)",
    posterGlow: "rgba(227, 175, 111, .7)",
    summary: "Roma İmparatorluğu'nda saygın bir komutanın hayatı altüst olur ve kendini arenada mücadele ederken bulur. Güçlü atmosferi, büyük ölçekli sahneleri ve onur arayışını anlatan hikâyesiyle etkileyici bir tarihî macera.",
  },
  {
    title: "Titanik",
    originalTitle: "Titanic",
    year: 1997,
    genre: "romantik",
    genreLabel: "Romantik",
    rating: "7.9",
    availability: "Disney+",
    release: "1997 yapımı",
    posterTitle: "TITANIC",
    posterSubtitle: "Okyanusta bir aşk hikâyesi",
    posterBg: "linear-gradient(145deg, #68889c 0%, #40556c 47%, #222433 100%)",
    posterGlow: "rgba(155, 207, 220, .66)",
    summary: "Farklı dünyalardan gelen Rose ve Jack, Titanik'in ilk yolculuğunda tanışır. Tarihî bir dönemin ihtişamını kişisel bir aşk hikâyesiyle buluşturan, görsel ölçeği ve duygusal anlatımıyla unutulmaz bir film.",
  },
  {
    title: "Forrest Gump",
    originalTitle: "Forrest Gump",
    year: 1994,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.5",
    availability: "Prime Video",
    release: "1994 yapımı",
    posterTitle: "FORREST GUMP",
    posterSubtitle: "Hayat bir kutu çikolata",
    posterBg: "linear-gradient(145deg, #8da381 0%, #64745d 47%, #30302d 100%)",
    posterGlow: "rgba(196, 209, 137, .66)",
    summary: "Forrest, içtenliği ve hayata kendine özgü yaklaşımıyla yıllar boyunca pek çok insanla tanışır ve önemli olaylara tanıklık eder. Sevgi, dostluk ve hayatın beklenmedik yolları üzerine sıcak, mizah dolu bir drama.",
  },
  {
    title: "Yeşil Yol",
    originalTitle: "The Green Mile",
    year: 1999,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.5",
    availability: "Max",
    release: "1999 yapımı",
    posterTitle: "THE GREEN MILE",
    posterSubtitle: "İnsanlığın izinde",
    posterBg: "linear-gradient(145deg, #819276 0%, #536653 48%, #292b2d 100%)",
    posterGlow: "rgba(177, 201, 140, .62)",
    summary: "Bir cezaevinin idam koğuşunda çalışan gardiyan Paul, yeni bir mahkûmla tanışınca hayatı ve adalet anlayışı üzerine düşünmeye başlar. İnsanlık, merhamet ve olağanüstü karşılaşmalar üzerine duygu yüklü bir drama.",
  },
  {
    title: "Dövüş Kulübü",
    originalTitle: "Fight Club",
    year: 1999,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.4",
    availability: "Disney+",
    release: "1999 yapımı",
    posterTitle: "FIGHT CLUB",
    posterSubtitle: "Kurallar değişiyor",
    posterBg: "linear-gradient(145deg, #bb7655 0%, #754449 46%, #25222e 100%)",
    posterGlow: "rgba(231, 138, 92, .62)",
    summary: "Uykusuzlukla mücadele eden bir ofis çalışanı, karizmatik Tyler ile tanıştıktan sonra hayatında alışılmadık bir döneme girer. Tüketim kültürü ve kimlik üzerine düşündüren, sürprizlerinden arındırılmış bu tanıtımda hikâyenin atmosferi ön planda.",
  },
  {
    title: "Yedi",
    originalTitle: "Se7en",
    year: 1995,
    genre: "gerilim",
    genreLabel: "Gerilim",
    rating: "8.4",
    availability: "Max",
    release: "1995 yapımı",
    posterTitle: "SE7EN",
    posterSubtitle: "Karanlık bir soruşturma",
    posterBg: "linear-gradient(145deg, #7d8276 0%, #4d4d4e 47%, #1e1e25 100%)",
    posterGlow: "rgba(166, 173, 143, .58)",
    summary: "İki dedektif, şehirde işlenen gizemli suçları araştırırken kendilerini giderek daha karanlık bir soruşturmanın içinde bulur. Sıkı atmosferi, güçlü oyunculukları ve gerilimiyle türünün öne çıkan örneklerinden.",
  },
  {
    title: "Mad Max: Öfkeli Yollar",
    originalTitle: "Mad Max: Fury Road",
    year: 2015,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "8.1",
    availability: "Max",
    release: "2015 yapımı",
    posterTitle: "MAD MAX",
    posterSubtitle: "Fury Road",
    posterBg: "linear-gradient(145deg, #d59755 0%, #a65036 47%, #2c2227 100%)",
    posterGlow: "rgba(255, 164, 83, .72)",
    summary: "Kaynakların kıt olduğu çorak bir gelecekte Max, özgürlüğünü arayan Furiosa ve yol arkadaşlarıyla tehlikeli bir kaçışa katılır. Hızlı temposu, pratik efektleri ve görsel anlatımıyla baştan sona soluk kesen bir aksiyon filmi.",
  },
  {
    title: "Âşıklar Şehri",
    originalTitle: "La La Land",
    year: 2016,
    genre: "romantik",
    genreLabel: "Romantik",
    rating: "7.9",
    availability: "Prime Video",
    release: "2016 yapımı",
    posterTitle: "LA LA LAND",
    posterSubtitle: "Hayaller ve melodiler",
    posterBg: "linear-gradient(145deg, #c8877b 0%, #87637e 47%, #343450 100%)",
    posterGlow: "rgba(243, 181, 149, .7)",
    summary: "Los Angeles'ta kendi hayallerinin peşinden giden bir müzisyen ve oyuncu adayı tanışır. Müzikal sahneleri, renkli sinematografisi ve aşk ile kariyer arasındaki seçimleri anlatan hikâyesiyle modern bir romantik müzikal.",
  },
  {
    title: "Prestij",
    originalTitle: "The Prestige",
    year: 2006,
    genre: "gerilim",
    genreLabel: "Gerilim",
    rating: "8.2",
    availability: "Disney+",
    release: "2006 yapımı",
    posterTitle: "THE PRESTIGE",
    posterSubtitle: "Sihirbazların rekabeti",
    posterBg: "linear-gradient(145deg, #697d8b 0%, #4c5265 47%, #22212b 100%)",
    posterGlow: "rgba(160, 202, 220, .62)",
    summary: "Londra'da çalışan iki sahne sihirbazı, meslektaşlıktan giderek sertleşen bir rekabete sürüklenir. Takıntı, gösteri dünyası ve sırların gücü üzerine kurulu; dikkatli izlemeyi ödüllendiren bir dönem gerilimi.",
  },
  {
    title: "1917",
    originalTitle: "1917",
    year: 2019,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.2",
    availability: "Prime Video",
    release: "2019 yapımı",
    posterTitle: "1917",
    posterSubtitle: "Zamana karşı görev",
    posterBg: "linear-gradient(145deg, #9a9c7e 0%, #676d59 48%, #302f31 100%)",
    posterGlow: "rgba(207, 202, 147, .63)",
    summary: "Birinci Dünya Savaşı sırasında iki genç asker, yüzlerce kişinin hayatını etkileyebilecek acil bir mesajı ulaştırmakla görevlendirilir. Gerçek zaman hissi veren kamera kullanımı ve güçlü atmosferiyle sürükleyici bir savaş draması.",
  },
  {
    title: "Top Gun: Maverick",
    originalTitle: "Top Gun: Maverick",
    year: 2022,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "8.2",
    availability: "Paramount+",
    release: "2022 yapımı",
    posterTitle: "TOP GUN",
    posterSubtitle: "Maverick geri dönüyor",
    posterBg: "linear-gradient(145deg, #638aa0 0%, #425a78 47%, #242433 100%)",
    posterGlow: "rgba(147, 205, 222, .66)",
    summary: "Efsanevi pilot Maverick, genç bir ekibi zorlu bir görev için eğitmek üzere eski okuluna geri döner. Gökyüzündeki gerçekçi uçuş sahnelerini ekip çalışması ve geçmişle yüzleşme temalarıyla birleştiren bir aksiyon macerası.",
  },
  {
    title: "Amélie",
    originalTitle: "Amelie",
    year: 2001,
    genre: "romantik",
    genreLabel: "Romantik",
    rating: "8.0",
    availability: "Prime Video",
    release: "2001 yapımı",
    posterTitle: "AMÉLIE",
    posterSubtitle: "Paris'te küçük mutluluklar",
    posterBg: "linear-gradient(145deg, #c87964 0%, #774644 47%, #29242b 100%)",
    posterGlow: "rgba(241, 161, 121, .72)",
    summary: "Paris'te yaşayan Amélie, çevresindeki insanların hayatını küçük ve gizli iyiliklerle güzelleştirmeye karar verir. Masalsı görselliği, sevimli mizahı ve gündelik mutluluklara bakan romantik anlatımıyla iç ısıtan bir Fransız filmi.",
  },
  {
    title: "Cennet Sineması",
    originalTitle: "Cinema Paradiso",
    year: 1988,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.4",
    availability: "Prime Video",
    release: "1988 yapımı",
    posterTitle: "CINEMA PARADISO",
    posterSubtitle: "Sinemaya yazılmış bir mektup",
    posterBg: "linear-gradient(145deg, #d1a878 0%, #95694f 47%, #383039 100%)",
    posterGlow: "rgba(239, 196, 136, .7)",
    summary: "Sicilyalı bir çocuk, kasabanın sinemasında makinist Alfredo ile dostluk kurar ve filmlere duyduğu tutkuyu keşfeder. Zaman, anılar ve sinemanın insanları bir araya getiren gücü üzerine içten bir İtalyan klasiği.",
  },
  {
    title: "Kaplan ve Ejderha",
    originalTitle: "Crouching Tiger Hidden Dragon",
    year: 2000,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "7.9",
    availability: "Netflix",
    release: "2000 yapımı",
    posterTitle: "CROUCHING TIGER",
    posterSubtitle: "Gizli ejderha",
    posterBg: "linear-gradient(145deg, #77a17c 0%, #547364 47%, #292a35 100%)",
    posterGlow: "rgba(165, 217, 153, .66)",
    summary: "Değerli bir kılıcın çalınması, deneyimli savaşçıları ve özgür ruhlu genç bir kadını aynı macerada buluşturur. Romantizm ve dövüş sanatlarını şiirsel bir görsellikle birleştiren, uluslararası başarı kazanmış bir wuxia filmi.",
  },
  {
    title: "İhtiyar Delikanlı",
    originalTitle: "Oldboy",
    year: 2003,
    genre: "gerilim",
    genreLabel: "Gerilim",
    rating: "8.2",
    availability: "Max",
    release: "2003 yapımı",
    posterTitle: "OLDBOY",
    posterSubtitle: "Cevapları ararken",
    posterBg: "linear-gradient(145deg, #7b6e68 0%, #55444c 47%, #211f29 100%)",
    posterGlow: "rgba(185, 141, 130, .6)",
    summary: "Yıllarca kapalı tutulduktan sonra serbest bırakılan Oh Dae-su, başına gelenlerin nedenini öğrenmek için zamana karşı bir arayışa çıkar. Güney Kore sinemasının çarpıcı atmosferi ve yoğun anlatımıyla tanınan bir gizem gerilimi.",
  },
  {
    title: "Hayat Güzeldir",
    originalTitle: "Life Is Beautiful",
    year: 1997,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.4",
    availability: "Prime Video",
    release: "1997 yapımı",
    posterTitle: "LIFE IS BEAUTIFUL",
    posterSubtitle: "Sevginin gücü",
    posterBg: "linear-gradient(145deg, #b79065 0%, #80644f 47%, #343039 100%)",
    posterGlow: "rgba(233, 190, 126, .68)",
    summary: "Neşeli ve hayal gücü geniş Guido, eşi ve oğluyla birlikte zorlu koşullarda ailesini korumaya çalışır. Mizahı ve duyguyu bir arada kullanan, sevgi ve umut üzerine güçlü bir İtalyan draması.",
  },
  {
    title: "Yedi Samuray",
    originalTitle: "Seven Samurai",
    year: 1954,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "8.5",
    availability: "MUBI",
    release: "1954 yapımı",
    posterTitle: "SEVEN SAMURAI",
    posterSubtitle: "Bir köyün savunması",
    posterBg: "linear-gradient(145deg, #9e9a80 0%, #66645b 47%, #292930 100%)",
    posterGlow: "rgba(207, 199, 157, .63)",
    summary: "Bir köyü yağmacılardan korumak isteyen çiftçiler, kendilerine yardım edecek samuraylar arar. Akira Kurosawa'nın epik anlatımı; cesaret, dayanışma ve fedakârlık üzerine sinema tarihini etkileyen bir klasik sunuyor.",
  },
  {
    title: "Howl'un Yürüyen Şatosu",
    originalTitle: "Howl's Moving Castle",
    year: 2004,
    genre: "fantastik",
    genreLabel: "Fantastik",
    rating: "8.0",
    availability: "Netflix",
    release: "2004 yapımı",
    posterTitle: "HOWL'S MOVING CASTLE",
    posterSubtitle: "Büyülü bir yolculuk",
    posterBg: "linear-gradient(145deg, #91b6b0 0%, #5f8490 47%, #39364e 100%)",
    posterGlow: "rgba(179, 226, 205, .7)",
    summary: "Genç Sophie, gizemli bir büyünün ardından kendini tuhaf bir yürüyen şatoda ve büyücü Howl'un yanında bulur. Hayal gücü zengin dünyası, savaş karşıtı temaları ve unutulmaz karakterleriyle Studio Ghibli'nin sevilen fantastik filmlerinden.",
  },
  {
    title: "Köstebek",
    originalTitle: "The Departed",
    year: 2006,
    genre: "suç",
    genreLabel: "Suç",
    rating: "8.2",
    availability: "Max",
    release: "2006 yapımı",
    posterTitle: "THE DEPARTED",
    posterSubtitle: "İki taraf, iki köstebek",
    posterBg: "linear-gradient(145deg, #879298 0%, #515963 47%, #22232a 100%)",
    posterGlow: "rgba(171, 197, 204, .64)",
    summary: "Boston'da polis teşkilatı ve İrlanda mafyası birbirlerinin arasına gizli ajanlar yerleştirir. Her iki taraf da içerideki muhbiri bulmaya çalışırken gerilim tırmanır. Güçlü oyuncu kadrosu ve sürükleyici suç hikâyesiyle öne çıkan bir film.",
  },
  {
    title: "Aslan Kral",
    originalTitle: "The Lion King",
    year: 1994,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.3",
    availability: "Disney+",
    release: "1994 yapımı",
    posterTitle: "THE LION KING",
    posterSubtitle: "Yaşam döngüsü",
    posterBg: "linear-gradient(145deg, #d49a50 0%, #a95437 47%, #332539 100%)",
    posterGlow: "rgba(244, 192, 93, .73)",
    summary: "Genç aslan Simba, ailesini ve savanadaki yerini keşfederken büyümek ve sorumluluk almak üzerine bir yolculuğa çıkar. Akılda kalan müzikleri, etkileyici animasyonu ve kuşaklar boyunca sevilen hikâyesiyle bir Disney klasiği.",
  },
  {
    title: "Oyuncak Hikâyesi",
    originalTitle: "Toy Story",
    year: 1995,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.0",
    availability: "Disney+",
    release: "1995 yapımı",
    posterTitle: "TOY STORY",
    posterSubtitle: "Oyuncakların gizli hayatı",
    posterBg: "linear-gradient(145deg, #69a5c1 0%, #66816b 47%, #33324b 100%)",
    posterGlow: "rgba(155, 214, 231, .7)",
    summary: "Andy'nin oyuncakları, odada kimse yokken kendi hayatlarını yaşar. Yeni ve dikkat çekici bir oyuncak eve geldiğinde kovboy Woody ile uzay kahramanı Buzz arasında beklenmedik bir macera başlar. Bilgisayar animasyonunda çığır açan, dostluk dolu bir aile filmi.",
  },
  {
    title: "Kayıp Balık Nemo",
    originalTitle: "Finding Nemo",
    year: 2003,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.2",
    availability: "Disney+",
    release: "2003 yapımı",
    posterTitle: "FINDING NEMO",
    posterSubtitle: "Okyanusta ailece macera",
    posterBg: "linear-gradient(145deg, #54a9c5 0%, #3b7895 47%, #26324b 100%)",
    posterGlow: "rgba(111, 218, 234, .72)",
    summary: "Meraklı küçük Nemo okyanusun derinliklerinde kaybolunca, babası Marlin onu bulmak için uzun bir yolculuğa çıkar. Renkli deniz yaşamı, eğlenceli karakterleri ve aile bağlarını anlatan sıcak hikâyesiyle her yaştan izleyiciye uygun bir macera.",
  },
  {
    title: "WALL·E",
    originalTitle: "WALL-E",
    year: 2008,
    genre: "animasyon",
    genreLabel: "Animasyon",
    rating: "8.1",
    availability: "Disney+",
    release: "2008 yapımı",
    posterTitle: "WALL·E",
    posterSubtitle: "Yıldızlara uzanan dostluk",
    posterBg: "linear-gradient(145deg, #c49659 0%, #677d80 47%, #293143 100%)",
    posterGlow: "rgba(230, 190, 118, .7)",
    summary: "Terk edilmiş Dünya'da temizlik yapan küçük robot WALL·E, yeni bir robotla tanışınca yıldızlara uzanan bir maceraya atılır. Neredeyse sözsüz anlatımı, mizahı ve çevre üzerine düşündüren yaklaşımıyla benzersiz bir animasyon.",
  },
  {
    title: "Jaws",
    originalTitle: "Jaws",
    year: 1975,
    genre: "gerilim",
    genreLabel: "Gerilim",
    rating: "7.7",
    availability: "Prime Video",
    release: "1975 yapımı",
    posterTitle: "JAWS",
    posterSubtitle: "Denizin altındaki tehlike",
    posterBg: "linear-gradient(145deg, #4b9db4 0%, #32637f 47%, #222b3b 100%)",
    posterGlow: "rgba(117, 204, 223, .7)",
    summary: "Küçük bir sahil kasabasının kıyılarında yaşanan olaylar, polis şefi ile iki uzmanı açık denizde tehlikeli bir arayışa sürükler. Gerilimi yavaş yavaş yükselten ve modern yaz gişe filmlerinin öncülerinden sayılan klasik bir macera-gerilim.",
  },
  {
    title: "Cinnet",
    originalTitle: "The Shining",
    year: 1980,
    genre: "korku",
    genreLabel: "Korku",
    rating: "8.2",
    availability: "Max",
    release: "1980 yapımı",
    posterTitle: "THE SHINING",
    posterSubtitle: "Issız otelde kış",
    posterBg: "linear-gradient(145deg, #ad745e 0%, #69444c 47%, #211e28 100%)",
    posterGlow: "rgba(218, 144, 110, .65)",
    summary: "Kış boyunca kapalı kalacak dağ otelinin bakımını üstlenen Jack, ailesiyle birlikte burada yaşamaya başlar. Issızlık ve otelin geçmişi giderek huzursuz edici bir atmosfere dönüşür. Stanley Kubrick'in görsel diliyle korku sinemasının unutulmazlarından.",
  },
  {
    title: "Truman Show",
    originalTitle: "The Truman Show",
    year: 1998,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.1",
    availability: "Prime Video",
    release: "1998 yapımı",
    posterTitle: "THE TRUMAN SHOW",
    posterSubtitle: "Her şey göründüğü gibi mi?",
    posterBg: "linear-gradient(145deg, #80a9a0 0%, #587c80 47%, #31344a 100%)",
    posterGlow: "rgba(178, 219, 194, .68)",
    summary: "Truman'ın sıradan görünen hayatında küçük aksaklıklar çoğalmaya başlayınca çevresindeki dünyayı sorgular. Gerçeklik, mahremiyet ve medya üzerine düşündüren; mizah ve dramı bir araya getiren özgün bir film.",
  },
  {
    title: "Şey",
    originalTitle: "The Thing",
    year: 1982,
    genre: "korku",
    genreLabel: "Korku",
    rating: "8.1",
    availability: "MUBI",
    release: "1982 yapımı",
    posterTitle: "THE THING",
    posterSubtitle: "Buzların arasında",
    posterBg: "linear-gradient(145deg, #85a9b5 0%, #526a7c 47%, #222537 100%)",
    posterGlow: "rgba(174, 221, 237, .7)",
    summary: "Antarktika'daki araştırma ekibi, kimliğini gizleyebilen bilinmeyen bir tehditle karşılaşır. İzole ortamda güven duygusu sarsılırken, film klostrofobik atmosferi ve pratik efektleriyle bilim kurgu-korku türünün klasiklerinden biri hâline geliyor.",
  },
  {
    title: "Yaratık",
    originalTitle: "Alien",
    year: 1979,
    genre: "korku",
    genreLabel: "Korku",
    rating: "8.2",
    availability: "Disney+",
    release: "1979 yapımı",
    posterTitle: "ALIEN",
    posterSubtitle: "Uzayda kimse sesini duyamaz",
    posterBg: "linear-gradient(145deg, #8b9b70 0%, #53644f 47%, #20252c 100%)",
    posterGlow: "rgba(186, 218, 125, .66)",
    summary: "Bir uzay gemisinin mürettebatı, bilinmeyen bir sinyalin izini sürerken gemiye taşınan tehlikeli bir yaşam formuyla karşılaşır. Bilim kurguyu yoğun gerilimle birleştiren, etkili tasarımı ve atmosferiyle türünü şekillendirmiş bir klasik.",
  },
  {
    title: "Kuzuların Sessizliği",
    originalTitle: "The Silence of the Lambs",
    year: 1991,
    genre: "gerilim",
    genreLabel: "Gerilim",
    rating: "8.3",
    availability: "Prime Video",
    release: "1991 yapımı",
    posterTitle: "THE SILENCE OF THE LAMBS",
    posterSubtitle: "Psikolojik bir soruşturma",
    posterBg: "linear-gradient(145deg, #9c806e 0%, #63515a 47%, #24222b 100%)",
    posterGlow: "rgba(210, 170, 132, .62)",
    summary: "Genç bir FBI ajanı, karmaşık bir soruşturmada yardım alabilmek için zeki ve tehlikeli bir mahkûmla görüşür. Psikolojik gerilim, unutulmaz karakterleri ve güçlü oyunculuklarıyla sinema tarihinin öne çıkan filmlerinden.",
  },
  {
    title: "Geleceğe Dönüş",
    originalTitle: "Back to the Future",
    year: 1985,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.3",
    availability: "Prime Video",
    release: "1985 yapımı",
    posterTitle: "BACK TO THE FUTURE",
    posterSubtitle: "Geçmişe doğru bir yolculuk",
    posterBg: "linear-gradient(145deg, #73a4bc 0%, #526b88 47%, #302a46 100%)",
    posterGlow: "rgba(157, 215, 241, .7)",
    summary: "Genç Marty McFly, sıra dışı bir icat sayesinde geçmişe gider ve ailesinin genç hâlleriyle karşılaşır. Zaman yolculuğunu komedi, macera ve unutulmaz müziklerle birleştiren, kuşaklar boyunca izlenen bir bilim kurgu klasiği.",
  },
  {
    title: "Jurassic Park",
    originalTitle: "Jurassic Park",
    year: 1993,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.0",
    availability: "Peacock",
    release: "1993 yapımı",
    posterTitle: "JURASSIC PARK",
    posterSubtitle: "Tarih öncesi yeniden uyanıyor",
    posterBg: "linear-gradient(145deg, #8e9b55 0%, #56633d 47%, #29272b 100%)",
    posterGlow: "rgba(187, 213, 106, .64)",
    summary: "Bilim insanları, tarih öncesi canlıları yeniden hayata döndürerek sıra dışı bir tema parkı kurar. İlk ziyaretçiler parka geldiğinde teknoloji ve doğa arasındaki denge beklenmedik biçimde sınanır. Macera ve bilim kurguyu buluşturan ikonik bir film.",
  },
  {
    title: "Evde Tek Başına",
    originalTitle: "Home Alone",
    year: 1990,
    genre: "komedi",
    genreLabel: "Komedi",
    rating: "7.7",
    availability: "Disney+",
    release: "1990 yapımı",
    posterTitle: "HOME ALONE",
    posterSubtitle: "Evdeki küçük kahraman",
    posterBg: "linear-gradient(145deg, #c98d5c 0%, #9a5255 47%, #34314b 100%)",
    posterGlow: "rgba(240, 177, 115, .68)",
    summary: "Ailesi tatil yolculuğunda onu evde unuttuğunda Kevin, yalnız geçireceği günlere kendi başına hazırlanır. Evi hedef alan iki davetsiz misafire karşı kurduğu yaratıcı planlar, bu aile komedisini yılbaşı döneminin sevilen filmlerinden yaptı.",
  },
  {
    title: "Zor Ölüm",
    originalTitle: "Die Hard",
    year: 1988,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "8.0",
    availability: "Disney+",
    release: "1988 yapımı",
    posterTitle: "DIE HARD",
    posterSubtitle: "Tek başına mücadele",
    posterBg: "linear-gradient(145deg, #a78868 0%, #66515b 47%, #25232c 100%)",
    posterGlow: "rgba(215, 172, 125, .65)",
    summary: "New Yorklu polis John McClane, Los Angeles'taki bir gökdelen baskınında içeride mahsur kalır. Yardım beklerken binadakileri korumak için tek başına harekete geçer. Yüksek temposu ve kendine özgü mizahıyla aksiyon türünün sevilen örneklerinden.",
  },
  {
    title: "Terminatör",
    originalTitle: "The Terminator",
    year: 1984,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.1",
    availability: "Prime Video",
    release: "1984 yapımı",
    posterTitle: "THE TERMINATOR",
    posterSubtitle: "Gelecekten gelen tehdit",
    posterBg: "linear-gradient(145deg, #8d6960 0%, #543d46 47%, #20212b 100%)",
    posterGlow: "rgba(215, 120, 94, .64)",
    summary: "Gelecekten gönderilen bir cyborg, Sarah Connor'ı bulmak üzere 1980'lerin Los Angeles'ına gelir. Zamana karşı yarış, bilim kurgu ve gerilim dolu bu hikâye, aksiyon sinemasının ikonik serilerinden birini başlattı.",
  },
  {
    title: "Bıçak Sırtı",
    originalTitle: "Blade Runner",
    year: 1982,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "7.9",
    availability: "Max",
    release: "1982 yapımı",
    posterTitle: "BLADE RUNNER",
    posterSubtitle: "İnsan olmanın anlamı",
    posterBg: "linear-gradient(145deg, #d28a54 0%, #6d4c61 47%, #27283a 100%)",
    posterGlow: "rgba(230, 155, 92, .68)",
    summary: "Geleceğin yağmurlu Los Angeles'ında bir dedektif, dünyaya dönmüş yapay insanları bulmakla görevlendirilir. Kimlik, hafıza ve insanlık üzerine sorular soran; görsel dünyasıyla bilim kurgu sinemasına yön vermiş bir klasik.",
  },
  {
    title: "Rocky",
    originalTitle: "Rocky",
    year: 1976,
    genre: "dram",
    genreLabel: "Dram",
    rating: "7.8",
    availability: "Prime Video",
    release: "1976 yapımı",
    posterTitle: "ROCKY",
    posterSubtitle: "Sonuna kadar mücadele",
    posterBg: "linear-gradient(145deg, #bd8b56 0%, #8c594a 47%, #34303a 100%)",
    posterGlow: "rgba(229, 179, 111, .7)",
    summary: "Philadelphia'da yaşayan amatör boksör Rocky Balboa, hayatının en büyük fırsatını yakalar. Ringdeki mücadelenin ötesinde öz güven, azim ve kendine inanma üzerine samimi bir spor draması.",
  },
  {
    title: "Harry Potter ve Felsefe Taşı",
    originalTitle: "Harry Potter and the Philosopher's Stone",
    year: 2001,
    genre: "fantastik",
    genreLabel: "Fantastik",
    rating: "7.9",
    availability: "Max",
    release: "2001 yapımı",
    posterTitle: "HARRY POTTER",
    posterSubtitle: "Büyücülük dünyasına hoş geldin",
    posterBg: "linear-gradient(145deg, #bd965d 0%, #675677 47%, #29263c 100%)",
    posterGlow: "rgba(225, 190, 112, .68)",
    summary: "Harry, büyücü olduğunu öğrenince Hogwarts Cadılık ve Büyücülük Okulu'na davet edilir. Yeni arkadaşlıklar ve büyülü derslerle tanışırken geçmişine dair gizemler de ortaya çıkar. Sevilen fantastik serinin başlangıç filmi.",
  },
  {
    title: "Yıldız Savaşları",
    originalTitle: "Star Wars",
    year: 1977,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.2",
    availability: "Disney+",
    release: "1977 yapımı",
    posterTitle: "STAR WARS",
    posterSubtitle: "Uzak, çok uzak bir galakside",
    posterBg: "linear-gradient(145deg, #c1964f 0%, #735065 47%, #252435 100%)",
    posterGlow: "rgba(232, 194, 109, .68)",
    summary: "Genç Luke Skywalker, galaksinin kaderini etkileyen bir mücadeleye katılır ve farklı müttefiklerle tanışır. Uzay operası, ikonik karakterler ve macera duygusuyla modern popüler kültürün temel taşlarından biri.",
  },
  {
    title: "Kutsal Hazine Avcıları",
    originalTitle: "Raiders of the Lost Ark",
    year: 1981,
    genre: "aksiyon",
    genreLabel: "Aksiyon",
    rating: "7.9",
    availability: "Paramount+",
    release: "1981 yapımı",
    posterTitle: "INDIANA JONES",
    posterSubtitle: "Kayıp hazine peşinde",
    posterBg: "linear-gradient(145deg, #c58f55 0%, #815543 47%, #302838 100%)",
    posterGlow: "rgba(235, 174, 97, .68)",
    summary: "Arkeolog Indiana Jones, paha biçilmez bir tarihî eseri bulmak için dünyanın farklı noktalarında tehlikeli bir yarışa girer. Bulmacalar, macera ve mizahla dolu bu film, klasik serinin ilk büyük yolculuğu.",
  },
  {
    title: "12 Öfkeli Adam",
    originalTitle: "12 Angry Men",
    year: 1957,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.5",
    availability: "MUBI",
    release: "1957 yapımı",
    posterTitle: "12 ANGRY MEN",
    posterSubtitle: "Tek bir karar her şeyi değiştirir",
    posterBg: "linear-gradient(145deg, #a79a7f 0%, #6d6660 47%, #292833 100%)",
    posterGlow: "rgba(218, 196, 146, .63)",
    summary: "Bir jüri odasında toplanan on iki kişi, önemli bir davada ortak karara varmaya çalışır. Tek mekânda geçen bu klasik, önyargı, adalet ve ikna üzerine kurulu güçlü diyaloglarıyla zamana meydan okuyor.",
  },
  {
    title: "Sıkı Dostlar",
    originalTitle: "GoodFellas",
    year: 1990,
    genre: "suç",
    genreLabel: "Suç",
    rating: "8.5",
    availability: "Max",
    release: "1990 yapımı",
    posterTitle: "GOODFELLAS",
    posterSubtitle: "Suç dünyasında bir ömür",
    posterBg: "linear-gradient(145deg, #b37b5d 0%, #694a4a 47%, #26232e 100%)",
    posterGlow: "rgba(224, 156, 108, .66)",
    summary: "Genç Henry Hill, suç dünyasının cazibesine kapılarak mafya çevresinde yükselir. Yıllara yayılan bu hikâye, sadakat, güç ve seçilen hayatın bedeli üzerine enerjik bir suç draması.",
  },
  {
    title: "Otomatik Portakal",
    originalTitle: "A Clockwork Orange",
    year: 1971,
    genre: "bilim-kurgu",
    genreLabel: "Bilim kurgu",
    rating: "8.0",
    availability: "Max",
    release: "1971 yapımı",
    posterTitle: "A CLOCKWORK ORANGE",
    posterSubtitle: "Özgür irade üzerine",
    posterBg: "linear-gradient(145deg, #bd8a58 0%, #875c52 47%, #282631 100%)",
    posterGlow: "rgba(229, 175, 101, .66)",
    summary: "Yakın geleceğin toplumunda şiddete eğilimli genç Alex, davranışlarını değiştirmeyi amaçlayan tartışmalı bir programa alınır. Özgür irade ve toplumsal kontrol üzerine düşündüren, stilize ve provokatif bir distopik film.",
  },
  {
    title: "Piyanist",
    originalTitle: "The Pianist",
    year: 2002,
    genre: "dram",
    genreLabel: "Dram",
    rating: "8.2",
    availability: "Prime Video",
    release: "2002 yapımı",
    posterTitle: "THE PIANIST",
    posterSubtitle: "Müziğin içindeki umut",
    posterBg: "linear-gradient(145deg, #8a9693 0%, #5a6064 47%, #282833 100%)",
    posterGlow: "rgba(184, 203, 189, .62)",
    summary: "Polonyalı piyanist Władysław Szpilman, İkinci Dünya Savaşı sırasında Varşova'da hayatta kalmaya çalışır. Müziğe ve insan dayanıklılığına odaklanan, gerçek yaşam öyküsünden uyarlanmış etkileyici bir tarihî drama.",
  },
  {
    title: "Can Dostum",
    originalTitle: "The Intouchables",
    year: 2011,
    genre: "komedi",
    genreLabel: "Komedi",
    rating: "8.3",
    availability: "Netflix",
    release: "2011 yapımı",
    posterTitle: "THE INTOUCHABLES",
    posterSubtitle: "Beklenmedik bir dostluk",
    posterBg: "linear-gradient(145deg, #7a9fa1 0%, #54747b 47%, #302d43 100%)",
    posterGlow: "rgba(158, 216, 205, .68)",
    summary: "Farklı yaşam deneyimlerine sahip iki adam, bakım veren ve işveren olarak tanışır; zamanla aralarında samimi bir dostluk gelişir. Mizahı, sıcak karakterleri ve gerçek yaşamdan esinlenen hikâyesiyle sevilen bir Fransız filmi.",
  },
];

const upcomingFallbackMovies = [
  {
    releaseDate: "2026-12-25",
    date: "25 ARALIK",
    year: "2026",
    title: "Rafadan Tayfa: Gordion",
    originalTitle: "Rafadan Tayfa: Gordion",
    detail: "Animasyon · Aile",
    genres: ["Animasyon", "Aile"],
    platform: "Sinema",
    summary: "Rafadan Tayfa, gizemli bir vazonun çalınmasıyla Midas'ın mührü efsanesinin içine çekilir.",
    format: "Sinema",
    duration: "Süre bilgisi açıklanmadı",
    popularity: 0,
  },
  {
    releaseDate: "2026-12-25",
    date: "25 ARALIK",
    year: "2026",
    title: "Bartu Barut",
    originalTitle: "Bartu Barut",
    detail: "Animasyon",
    genres: ["Animasyon"],
    platform: "Sinema",
    summary: "Aras Uğur Kılıçaslan'ın yönettiği Türk animasyon filmi.",
    format: "Sinema",
    duration: "Süre bilgisi açıklanmadı",
    popularity: 0,
  },
  {
    releaseDate: "2026-12-25",
    date: "25 ARALIK",
    year: "2026",
    title: "PARS: Yüzleşme",
    originalTitle: "PARS: Yüzleşme",
    detail: "Aksiyon · Gerilim · Suç",
    genres: ["Aksiyon", "Gerilim", "Suç"],
    platform: "Sinema",
    summary: "TMDB'de film özeti henüz paylaşılmadı.",
    format: "Sinema",
    duration: "Süre bilgisi açıklanmadı",
    popularity: 0,
  },
  {
    releaseDate: "2027-01-01",
    date: "01 OCAK",
    year: "2027",
    title: "Werwulf",
    originalTitle: "Werwulf",
    detail: "Korku",
    genres: ["Korku"],
    platform: "Sinema",
    summary: "Adanmışlık, lanetlenme ve insanın içinde saklanan şeytan üzerine ürpertici bir hikâye.",
    format: "Sinema",
    duration: "2 saat",
    popularity: 0,
  },
  {
    releaseDate: "2027-01-01",
    date: "01 OCAK",
    year: "2027",
    title: "Kazım: Yarım Kalan",
    originalTitle: "Kazım: Yarım Kalan",
    detail: "Dram · Müzik",
    genres: ["Dram", "Müzik"],
    platform: "Sinema",
    summary: "Kazım Koyuncu'nun İstanbul'da kendi sesini aradığı, müzik ve yaşam mücadelesini anlatan film.",
    format: "Sinema",
    duration: "Süre bilgisi açıklanmadı",
    popularity: 0,
  },
  {
    releaseDate: "2027-01-01",
    date: "01 OCAK",
    year: "2027",
    title: "Mürekkep",
    originalTitle: "Ink",
    detail: "Tarih · Dram",
    genres: ["Tarih", "Dram"],
    platform: "Sinema",
    summary: "1969'da Rupert Murdoch ve editör Larry Lamb, bir İngiliz gazetesini dönüştürmek için bir araya gelir.",
    format: "Sinema",
    duration: "1 saat 56 dakika",
    popularity: 0,
  },
  {
    releaseDate: "2027-01-01",
    date: "01 OCAK",
    year: "2027",
    title: "Nazik Canavar",
    originalTitle: "Gentle Monster",
    detail: "Dram · Gerilim",
    genres: ["Dram", "Gerilim"],
    platform: "Sinema",
    summary: "Kırsala taşınan ünlü bir piyanistin ortaya çıkan gerçekle yüzleşmesini anlatıyor.",
    format: "Sinema",
    duration: "1 saat 55 dakika",
    popularity: 0,
  },
  {
    releaseDate: "2027-01-08",
    date: "08 OCAK",
    year: "2027",
    title: "Pervaneler",
    originalTitle: "Pervaneler",
    detail: "Komedi",
    genres: ["Komedi"],
    platform: "Sinema",
    summary: "Ata Demirer'in senaryosunu yazdığı, Hakan Algül'ün yönettiği komedi filmi.",
    format: "Sinema",
    duration: "Süre bilgisi açıklanmadı",
    popularity: 0,
  },
  {
    releaseDate: "2027-01-08",
    date: "08 OCAK",
    year: "2027",
    title: "Günyüzü",
    originalTitle: "Günyüzü",
    detail: "Dram",
    genres: ["Dram"],
    platform: "Sinema",
    summary: "Müzisyen Suna, kardeşinin ölümüyle ilgili gerçeği öğrenmek için köyüne döner.",
    format: "Sinema",
    duration: "1 saat 44 dakika",
    popularity: 0,
  },
];
let upcomingMovies = upcomingFallbackMovies;
let upcomingLoadState = "loading";

const posterImages = {
  "Dune: Part Two": "1pdfLvkbY9ohJlCjQH2CZjjYVvJ",
  Oppenheimer: "ptpr0kGAckfQkJeJIt8st5dglvd",
  "Across the Spider-Verse": "8Vt6mWEReuy4Of61Lnj5Xj704m8",
  "The Batman": "74xTEgt7R36Fpooo50r9T25onhq",
  Interstellar: "gEU2QniE6E77NI6lCU6MxlNBvIx",
  Soul: "hm58Jw4Lw8OIeECIq5qyPYhAeRJ",
  Dune: "d5NXSklXo0qyIYkgV94XAgMIckC",
  "Everything Everywhere All at Once": "w3LxiVYdWWRvEVdn5RYq6jIqkb1",
  Inception: "oYuLEt3zVCKq57qu2F8dT7NIa6f",
  "Inside Out 2": "vpnVM9B6NMmQpWeZvzLvDESb2QY",
  Barbie: "iuFNMS8U5cb6xfzi51Dbkovj7vM",
  "Knives Out": "pThyQovXQrw2m0s9x82twj48Jq4",
  "The Lord of the Rings: The Fellowship of the Ring": "6oom5QYQ2yQTMJIbnvbkBL9cHo6",
  Whiplash: "7fn624j5lj3xTme2SgiLCeuedmO",
  Coco: "gGEsBPAijhVUFoiNpgZXqRVWJt2",
  Sicario: "lz8vNyXeidqqOdJW9ZjnDAMb5Vr",
  Arrival: "x2FJsf1ElAgr63Y3PNPtJrcmpoe",
  "The Grand Budapest Hotel": "eWdyYQreja6JGCzqHWXpWHDrrPo",
  "Little Women": "yn5ihODtZ7ofn8pDYfxCmxh8AXI",
  "Pan's Labyrinth": "vbumwidvLwQ3IOFVGnFRHB5aZ3c",
  "Dungeons & Dragons: Honor Among Thieves": "A7AoNT06aRAc4SV89Dwxj3EYAgC",
  Parasite: "7IiTTgloJzvGI1TAYymCfbfl3vT",
  "The Godfather": "3bhkrj58Vtu7enYsRolD1fZdja1",
  "The Shawshank Redemption": "9cqNxx0GxF0bflZmeSMuL5tnGzr",
  "Pulp Fiction": "vQWk5YBFWF4bZaofAbv0tShwBvQ",
  "The Matrix": "dXNAPwY7VrqMAo51EKhhCJfaGb5",
  "The Dark Knight": "qJ2tW6WMUDux911r6m7haRef0WH",
  "Spirited Away": "39wmItIWsg5sZMyRUHLkWBcuVCM",
  "Your Name": "vfJFJPepRKapMd5G2ro7klIRysq",
  Gladiator: "aDb548BOkFfI4nFm0kx8A3Ezh7H",
  Titanic: "9xjZS2rlVxm8SFx8kPC3aIGCOYQ",
  "Forrest Gump": "saHP97rTPS5eLmrLQEcANmKrsFl",
  "The Green Mile": "8VG8fDNiy50H4FedGwdSVUPoaJe",
  "Fight Club": "jSziioSwPVrOy9Yow3XhWIBDjq1",
  Se7en: "191nKfP0ehp3uIvWqgPbFmI4lv9",
  "Mad Max: Fury Road": "ulcAi4dKpAjHwYGS08vNyx9H6I9",
  "La La Land": "uDO8zWDhfWwoFdKS4fzkUJt0Rf0",
  "The Prestige": "Ag2B2KHKQPukjH7WutmgnnSNurZ",
  "1917": "iZf0KyrE25z1sage4SYFLCCrMi9",
  "Top Gun: Maverick": "n0YuM4f5lvGAP6MAW2kBIzugXnc",
  Amelie: "nSxDa3M9aMvGVLoItzWTepQ5h5d",
  "Cinema Paradiso": "aRgPnx4aPS96f7CnhJH7IG5dN1A",
  "Crouching Tiger Hidden Dragon": "iNDVBFNz4XyYzM9Lwip6atSTFqf",
  Oldboy: "iX93YdBrZA1EpGbphmjf4ARj1Za",
  "Life Is Beautiful": "74hLDKjD5aGYOotO6esUVaeISa2",
  "Seven Samurai": "lOMGc8bnSwQhS4XyE1S99uH8NXf",
  "Howl's Moving Castle": "13kOl2v0nD2OLbVSHnHk8GUFEhO",
  "The Departed": "nT97ifVT2J1yMQmeq20Qblg61T",
  "The Lion King": "sKCr78MXSLixwmZ8DyJLrpMsd15",
  "Toy Story": "uXDfjJbdP4ijW5hWSBrPrlKpxab",
  "Finding Nemo": "eHuGQ10FUzK1mdOY69wF5pGgEf5",
  "WALL-E": "hbhFnRzzg6ZDmm8YAmxBnQpQIPh",
  Jaws: "lxM6kqilAdpdhqUl2biYp5frUxE",
  "The Shining": "uAR0AWqhQL1hQa69UDEbb2rE5Wx",
  "The Truman Show": "vuza0WqY239yBXOadKlGwJsZJFE",
  "The Thing": "tzGY49kseSE9QAKk47uuDGwnSCu",
  Alien: "vfrQk5IPloGg1v9Rzbh2Eg3VGyM",
  "The Silence of the Lambs": "uS9m8OBk1A8eM9I042bx8XXpqAq",
  "Back to the Future": "vN5B5WgYscRGcQpVhHl6p9DDTP0",
  "Jurassic Park": "d9mtMGQDLANKieb9PbD3yK7xxzo",
  "Home Alone": "onTSipZ8R3bliBdKfPtsDuHTdlL",
  "Die Hard": "7Bjd8kfmDSOzpmhySpEhkUyK2oH",
  "The Terminator": "qvktm0BHcnmDpul4Hz01GIazWPr",
  "Blade Runner": "63N9uy8nd9j7Eog2axPQ8lbr3Wj",
  Rocky: "raayaQ9WTUGolsYHPWc2bGonu58",
  "Harry Potter and the Philosopher's Stone": "wuMc08IPKEatf9rnMNXvIDxqP4W",
  "Star Wars": "fai0rspsNeJCS69wHNjOdWxcI7P",
  "Raiders of the Lost Ark": "ceG9VzoRAVGwivFU403Wc3AHRys",
  "12 Angry Men": "zhG3vKWyDRaZYoaww1UVAi29T9h",
  GoodFellas: "9OkCLM73MIU2CrKZbqiT8Ln1wY2",
  "A Clockwork Orange": "4sHeTAp65WrSSuc05nRBKddhBxO",
  "The Pianist": "2hFvxCCWrTmCYwfy7yum0GKRi3Y",
  "The Intouchables": "1QU7HKgsQbGpzsJbJK4pAVQV9F5",
  Ratatouille: "a7hjVvftDqdgqZidGyoDkpXWjtK",
};

const movieTrailers = {
  "Dune: Part Two": "Way9Dexny3w",
  Oppenheimer: "bK6ldnjE3Y0",
  "Across the Spider-Verse": "shW9i6k8cB0",
  "The Batman": "mqqft2x_Aa4",
  "The Godfather": "UaVTIH8mujA",
  "The Shawshank Redemption": "6hB3S9bIaco",
  "Pulp Fiction": "s7EdQ4FqbhY",
  "The Matrix": "vKQi3bBA1y8",
  "The Dark Knight": "EXeTwQWrcwY",
  "Spirited Away": "ByXuk9QqQkk",
  "Your Name": "xU47nhruN-Q",
  Gladiator: "P5ieIbInFpg",
  Titanic: "2e-eXJ6HgkQ",
  "Forrest Gump": "bLvqoHBptjg",
  "The Green Mile": "Ki4haFrqSrw",
  Soul: "xOsLIiBStEs",
  Dune: "n9xhJrPXop4",
  "Everything Everywhere All at Once": "wxN1T1uxQ2g",
  "Fight Club": "SUXWAEX2jlg",
  Se7en: "1giVzxyoclE",
  "Mad Max: Fury Road": "hEJnMQG9ev8",
  "La La Land": "0pdqf4P9MB8",
  "The Prestige": "o4gHCmTQDVI",
  "Inside Out 2": "VWavstJydE4",
  Barbie: "pBk4NYhWNMM",
  "Knives Out": "qGqiHJTsRkQ",
  "The Lord of the Rings: The Fellowship of the Ring": "V75dMMIW2B4",
  Coco: "Rvr68u6k5sI",
  Sicario: "7XLQ1bkSLDo",
  Arrival: "tFMo3UJ4B4g",
  "The Grand Budapest Hotel": "1Fg5iWmQjwk",
  "Little Women": "AST2-4db4ic",
  "Pan's Labyrinth": "4H5I6y1Qvz0",
  "Dungeons & Dragons: Honor Among Thieves": "IiMinixSXII",
  Parasite: "5xH0HfJHsaY",
  "1917": "YqNYrYUiMfg",
  "Top Gun: Maverick": "qSqVVswa420",
  Amelie: "HUECWi5pX7o",
  "Cinema Paradiso": "C2-GX0Tltgw",
  "Crouching Tiger Hidden Dragon": "iv_ed8VbeL4",
  Oldboy: "2HkjrJ6IK5E",
  "Life Is Beautiful": "pAYEQP8gx3w",
  "Seven Samurai": "wJ1TOratCTo",
  "Howl's Moving Castle": "iwROgK94zcM",
  "The Departed": "iojhqm0JTW4",
  "The Lion King": "4sj1MT05lAA",
  "Toy Story": "KYz2wyBy3kc",
  "Finding Nemo": "wZdpNglLbt8",
  "WALL-E": "alIq_wG9FNk",
  Jaws: "U1fu_sA7XhE",
  "The Shining": "5Cb3ik6zP2I",
  "The Truman Show": "c3gI9ms8Fdc",
  "The Thing": "5ftmr17M-a4",
  Alien: "LjLamj-b0I8",
  "The Silence of the Lambs": "6iB21hsprAQ",
  "Back to the Future": "qvsgGtivCgs",
  "Jurassic Park": "QWBKEmWWL38",
  "Home Alone": "jEDaVH96k0M",
  "Die Hard": "jaJuwKCmJbY",
  "The Terminator": "k64P4l2Wmeg",
  "Blade Runner": "eogpIG53Cis",
  Rocky: "3VUblDwa648",
  "Harry Potter and the Philosopher's Stone": "VyHV0BRtdxo",
  "Star Wars": "vZ734NWnAHA",
  "Raiders of the Lost Ark": "Rh_BJXG1-44",
  "12 Angry Men": "TEN-2uTi2c0",
  GoodFellas: "qo5jJpHtI1Y",
  "A Clockwork Orange": "SPRzm8ibDQ8",
  "The Pianist": "BFwGqLa_oAo",
  "The Intouchables": "34WIbmXkewU",
  Ratatouille: "NgsQ8mEi0K",
  Whiplash: "7d_jQycdQGo",
  Inception: "YoHD9XEInc0",
  Interstellar: "zSWdZVtXT7E",
};

const movieGrid = document.querySelector("#movie-grid");
const searchInput = document.querySelector("#movie-search");
const emptyState = document.querySelector("#empty-state");
const resultsCount = document.querySelector("#results-count");
const filterButtons = document.querySelectorAll(".filter-button");
const movieDialog = document.querySelector("#movie-dialog");
const loadMoreButton = document.querySelector("#load-more");
const loadLessButton = document.querySelector("#load-less");
const trailerFrame = document.querySelector("#trailer-frame");
const trailerPlayButton = document.querySelector("#trailer-play-button");
const trailerSearchLink = document.querySelector("#trailer-search-link");
let pendingTrailer = null;
if (window.location.protocol === "file:") {
  document.querySelector("#trailer-note").textContent =
    "YouTube fragmanlarının bu sayfada oynatılması için start-site.bat dosyasını çalıştırıp siteyi aç. Tam film burada yer almaz.";
}
const pageSize = 8;
let activeFilter = "all";
let visibleMovieCount = pageSize;
let activeYear = "all";
let activeRating = 0;
let activePlatform = "all";
let activeSort = "featured";
let activeDialogTitle = "";

const peopleCatalog = {
  "Dune: Çöl Gezegeni": { director: "Denis Villeneuve", cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"] },
  "Oppenheimer": { director: "Christopher Nolan", cast: ["Cillian Murphy", "Emily Blunt", "Robert Downey Jr."] },
  "Spider-Man: Örümcek Evreninde": { director: "Joaquim Dos Santos", cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"] },
  "The Batman": { director: "Matt Reeves", cast: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano"] },
  "Interstellar": { director: "Christopher Nolan", cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"] },
  "Soul": { director: "Pete Docter", cast: ["Jamie Foxx", "Tina Fey", "Angela Bassett"] },
  "Başlangıç": { director: "Christopher Nolan", cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"] },
  "Barbie": { director: "Greta Gerwig", cast: ["Margot Robbie", "Ryan Gosling", "America Ferrera"] },
  "Baba": { director: "Francis Ford Coppola", cast: ["Marlon Brando", "Al Pacino", "James Caan"] },
  "Matrix": { director: "The Wachowskis", cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"] },
  "Titanik": { director: "James Cameron", cast: ["Leonardo DiCaprio", "Kate Winslet", "Billy Zane"] },
  "La La Land": { director: "Damien Chazelle", cast: ["Ryan Gosling", "Emma Stone", "John Legend"] },
};

function normalizeSearchText(value) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/ı/g, "i");
}

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";
  card.tabIndex = 0;
  card.setAttribute("aria-label", `${movie.title} filminin spoiler içermeyen özetini aç`);

  const poster = document.createElement("div");
  poster.className = "poster";
  poster.style.setProperty("--poster-bg", movie.posterBg);
  poster.style.setProperty("--poster-glow", movie.posterGlow);
  const posterImage = document.createElement("img");
  posterImage.className = "poster-image";
  posterImage.alt = `${movie.title} filminin afişi`;
  posterImage.loading = "lazy";
  posterImage.decoding = "async";
  posterImage.src = `https://image.tmdb.org/t/p/w500/${posterImages[movie.originalTitle]}.jpg`;
  posterImage.addEventListener("load", () => poster.classList.add("has-image"), { once: true });
  posterImage.addEventListener("error", () => posterImage.remove(), { once: true });

  const posterTop = document.createElement("div");
  posterTop.className = "poster-top";
  const genre = document.createElement("span");
  genre.className = "poster-badge";
  genre.textContent = movie.genreLabel.toLocaleUpperCase("tr-TR");
  const favorite = document.createElement("button");
  favorite.className = "favorite-button";
  favorite.type = "button";
  favorite.setAttribute("aria-label", `${movie.title} filmini favorilere ekle`);
  favorite.setAttribute("aria-pressed", "false");
  favorite.textContent = "♡";
  favorite.addEventListener("click", () => {
    const isFavorite = favorite.getAttribute("aria-pressed") !== "true";
    favorite.setAttribute("aria-pressed", String(isFavorite));
    favorite.classList.toggle("is-favorite", isFavorite);
    favorite.textContent = isFavorite ? "♥" : "♡";
    favorite.setAttribute("aria-label", `${movie.title} filmini ${isFavorite ? "favorilerden çıkar" : "favorilere ekle"}`);
  });
  posterTop.append(genre, favorite);

  const glow = document.createElement("span");
  glow.className = "poster-glow";
  const posterTitle = document.createElement("div");
  posterTitle.className = "poster-title";
  posterTitle.append(document.createTextNode(movie.posterTitle));
  const subtitle = document.createElement("small");
  subtitle.textContent = movie.posterSubtitle;
  posterTitle.append(subtitle);
  poster.append(posterImage, posterTop, glow, posterTitle);

  const info = document.createElement("div");
  info.className = "movie-info";
  const meta = document.createElement("div");
  meta.className = "movie-meta";
  const year = document.createElement("span");
  year.textContent = movie.release;
  const rating = document.createElement("span");
  rating.className = "movie-rating";
  rating.textContent = `★ ${movie.rating}`;
  meta.append(year, rating);
  const title = document.createElement("h3");
  title.className = "movie-name";
  title.textContent = movie.title;
  const availability = document.createElement("div");
  availability.className = "movie-availability";
  const availabilityLabel = document.createElement("span");
  availabilityLabel.textContent = "Yayın";
  const platform = document.createElement("span");
  platform.className = "availability-tag";
  platform.textContent = movie.availability;
  availability.append(availabilityLabel, platform);
  info.append(meta, title, availability);
  card.append(poster, info);
  card.addEventListener("click", (event) => {
    if (!event.target.closest(".favorite-button")) {
      showMovieSummary(movie);
    }
  });
  card.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target === card) {
      event.preventDefault();
      showMovieSummary(movie);
    }
  });
  return card;
}

function configureTrailer(title, originalTitle, type) {
  const trailerId = type === "series" ? null : movieTrailers[originalTitle];
  const searchQuery = `${originalTitle} official trailer`;
  trailerSearchLink.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
  trailerSearchLink.hidden = Boolean(trailerId);
  trailerPlayButton.hidden = !trailerId;
  pendingTrailer = trailerId
    ? `https://www.youtube.com/embed/${trailerId}?rel=0&modestbranding=1&autoplay=1`
    : null;
  document.querySelector("#trailer-player").classList.remove("has-trailer");
  document.querySelector("#trailer-unavailable").hidden = true;
  document.querySelector("#trailer-status").textContent = trailerId ? "Resmi fragman" : "YouTube'da ara";
  document.querySelector("#trailer-unavailable").textContent = `Bu ${type === "series" ? "dizi" : "film"} için fragman bulunamadı. YouTube'da arayabilirsin.`;
  trailerPlayButton.setAttribute("aria-label", `${title} ${type === "series" ? "dizi" : "film"} fragmanını oynat`);
  trailerFrame.title = `${title} ${type === "series" ? "dizi" : "film"} fragmanı`;
  trailerFrame.removeAttribute("src");
  return trailerId;
}

function showMovieSummary(movie, type = "film") {
  const isSeries = type === "series";
  activeDialogTitle = `${type === "series" ? "dizi:" : "film:"}${movie.originalTitle || movie.title}`;
  renderPeoplePanel(movie, type);
  renderSavedReview();
  document.querySelector("#dialog-type-label").textContent = isSeries ? "SPOYLERSIZ DİZİ ÖZETİ" : "SPOYLERSIZ FİLM ÖZETİ";
  document.querySelector("#trailer-type-label").textContent = isSeries ? "DİZİ FRAGMANI" : "FİLM FRAGMANI";
  document.querySelector("#dialog-platform-label").textContent = isSeries ? "Yayın ağı" : "Yayın platformu";
  document.querySelector("#dialog-title").textContent = movie.title;
  document.querySelector("#dialog-summary").textContent = movie.summary;
  document.querySelector("#dialog-platform").textContent = movie.availability;
  const trailerId = configureTrailer(movie.title, movie.originalTitle, type);
  document.querySelector("#dialog-meta").textContent = `${movie.year} · ${movie.genreLabel} · ★ ${movie.rating}`;
  const poster = document.querySelector("#dialog-poster");
  poster.style.setProperty("--poster-bg", movie.posterBg);
  poster.style.setProperty("--poster-glow", movie.posterGlow);
  const dialogPosterImage = document.querySelector("#dialog-poster-image");
  poster.classList.remove("has-image");
  dialogPosterImage.onload = null;
  dialogPosterImage.onerror = null;
  const posterUrl = isSeries
    ? movie.posterUrl
    : `https://image.tmdb.org/t/p/w500/${posterImages[movie.originalTitle]}.jpg`;
  if (posterUrl) {
    dialogPosterImage.src = posterUrl;
    dialogPosterImage.alt = `${movie.title} ${isSeries ? "dizi" : "film"} afişi`;
    dialogPosterImage.onload = () => poster.classList.add("has-image");
    dialogPosterImage.onerror = () => poster.classList.remove("has-image");
  } else {
    dialogPosterImage.removeAttribute("src");
    dialogPosterImage.alt = "";
  }
  document.querySelector("#dialog-poster-title").textContent = movie.posterTitle;
  movieDialog.showModal();
}

function showUpcomingSummary(movie) {
  activeDialogTitle = `film:${movie.originalTitle || movie.title}`;
  renderPeoplePanel(movie, "film");
  renderSavedReview();
  document.querySelector("#dialog-title").textContent = movie.title;
  document.querySelector("#dialog-summary").textContent = movie.summary;
  document.querySelector("#dialog-platform").textContent = movie.platform;
  document.querySelector("#dialog-meta").textContent = `${movie.year} · ${movie.detail} · ${movie.duration}`;
  configureTrailer(movie.title, movie.originalTitle, "film");
  const poster = document.querySelector("#dialog-poster");
  poster.style.setProperty("--poster-bg", "linear-gradient(145deg, #33283f 0%, #17141b 70%, #09080a 100%)");
  poster.style.setProperty("--poster-glow", "rgba(183, 137, 220, .55)");
  poster.classList.remove("has-image");
  const dialogPosterImage = document.querySelector("#dialog-poster-image");
  dialogPosterImage.removeAttribute("src");
  document.querySelector("#dialog-poster-title").textContent = movie.title;
  movieDialog.showModal();
}

movieDialog.addEventListener("close", () => {
  trailerFrame.src = "about:blank";
  pendingTrailer = null;
  document.querySelector("#trailer-player").classList.remove("has-trailer");
});

trailerPlayButton.addEventListener("click", () => {
  if (!pendingTrailer) return;
  trailerFrame.src = pendingTrailer;
  document.querySelector("#trailer-player").classList.add("has-trailer");
});

const reviewStorageKey = "perde-movie-reviews-v1";

function readMovieReviews() {
  try {
    const reviews = JSON.parse(localStorage.getItem(reviewStorageKey) || "{}");
    return reviews && typeof reviews === "object" ? reviews : {};
  } catch {
    return {};
  }
}

function renderSavedReview() {
  const review = readMovieReviews()[activeDialogTitle];
  const starButtons = [...document.querySelectorAll("#star-rating button")];
  starButtons.forEach((button) => {
    const selected = Number(button.dataset.rating) === Number(review?.rating || 0);
    button.classList.toggle("active", selected);
    button.setAttribute("aria-checked", String(selected));
  });
  document.querySelector("#rating-status").textContent = review?.rating ? `${review.rating}/5 puan` : "Puanlanmadı";
  document.querySelector("#movie-review-input").value = review?.text || "";
  const savedReview = document.querySelector("#saved-review");
  savedReview.hidden = !review?.text;
  savedReview.textContent = review?.text ? `“${review.text}”` : "";
  document.querySelector("#movie-review-status").textContent = review ? "Kaydedilen değerlendirmen" : "";
}

function saveMovieReview(rating, text) {
  const reviews = readMovieReviews();
  if (rating || text) reviews[activeDialogTitle] = { rating: rating || 0, text: text || "", updatedAt: new Date().toISOString() };
  else delete reviews[activeDialogTitle];
  try {
    localStorage.setItem(reviewStorageKey, JSON.stringify(reviews));
    document.querySelector("#movie-review-status").textContent = "Değerlendirmen kaydedildi.";
  } catch {
    document.querySelector("#movie-review-status").textContent = "Bu cihazda kalıcı kaydedilemedi.";
  }
  renderSavedReview();
}

document.querySelectorAll("#star-rating button").forEach((button) => {
  button.addEventListener("mouseenter", () => {
    const rating = Number(button.dataset.rating);
    [...document.querySelectorAll("#star-rating button")].forEach((star) =>
      star.classList.toggle("hovered", Number(star.dataset.rating) <= rating)
    );
  });
  button.addEventListener("mouseleave", () => {
    document.querySelectorAll("#star-rating button").forEach((star) => star.classList.remove("hovered"));
  });
  button.addEventListener("click", () => {
    const reviews = readMovieReviews();
    const existing = reviews[activeDialogTitle] || {};
    saveMovieReview(Number(button.dataset.rating), existing.text || "");
  });
});

document.querySelector("#movie-review-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = document.querySelector("#movie-review-input").value.trim();
  const review = readMovieReviews()[activeDialogTitle] || {};
  saveMovieReview(review.rating || 0, text);
});

function renderPeoplePanel(movie, type) {
  const peopleList = document.querySelector("#people-list");
  peopleList.replaceChildren();
  if (type === "series") {
    const personLink = document.createElement("a");
    personLink.className = "person-link";
    personLink.href = `https://www.imdb.com/find/?q=${encodeURIComponent(movie.title)}&s=nm`;
    personLink.target = "_blank";
    personLink.rel = "noopener noreferrer";
    personLink.textContent = "Oyuncu ve ekipte ara";
    peopleList.append(personLink);
    return;
  }

  const people = peopleCatalog[movie.title];
  if (!people) {
    const personLink = document.createElement("a");
    personLink.className = "person-link";
    personLink.href = `https://www.imdb.com/find/?q=${encodeURIComponent(movie.title)}&s=nm`;
    personLink.target = "_blank";
    personLink.rel = "noopener noreferrer";
    personLink.textContent = "Oyuncular & crew";
    peopleList.append(personLink);
    return;
  }

  const names = [
    { name: people.director, role: "Yönetmen" },
    ...people.cast.map((name) => ({ name, role: "Oyuncu" })),
  ];
  peopleList.append(...names.map(({ name, role }) => {
    const link = document.createElement("a");
    link.className = "person-link";
    link.href = `https://www.imdb.com/find/?q=${encodeURIComponent(name)}&s=nm`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = name;
    const label = document.createElement("small");
    label.textContent = role;
    link.append(label);
    return link;
  }));
}

function renderMovies() {
  const query = normalizeSearchText(searchInput.value.trim());
  let visibleMovies = movies.filter((movie) => {
    const matchesGenre = activeFilter === "all" || movie.genre === activeFilter;
    const searchableText = normalizeSearchText(`${movie.title} ${movie.originalTitle} ${movie.genreLabel} ${movie.year}`);
    const matchesYear = activeYear === "all" || movie.year >= Number(activeYear);
    const matchesRating = Number(movie.rating) >= activeRating;
    const matchesPlatform = activePlatform === "all" || movie.availability === activePlatform;
    return matchesGenre && matchesYear && matchesRating && matchesPlatform && searchableText.includes(query);
  });
  if (activeSort === "rating") visibleMovies = [...visibleMovies].sort((a, b) => Number(b.rating) - Number(a.rating));
  if (activeSort === "newest") visibleMovies = [...visibleMovies].sort((a, b) => b.year - a.year);
  if (activeSort === "oldest") visibleMovies = [...visibleMovies].sort((a, b) => a.year - b.year);

  const moviesToRender = visibleMovies.slice(0, visibleMovieCount);
  movieGrid.replaceChildren(...moviesToRender.map(createMovieCard));
  emptyState.hidden = visibleMovies.length !== 0;
  resultsCount.textContent = `${visibleMovies.length} film`;
  loadMoreButton.hidden = moviesToRender.length >= visibleMovies.length;
  loadLessButton.hidden = visibleMovieCount <= pageSize;
}

function renderUpcomingMovies() {
  const list = document.querySelector("#upcoming-list");
  list.replaceChildren();
  const selectedDate = document.querySelector("#upcoming-date-filter").value;
  const selectedGenre = document.querySelector("#upcoming-genre-filter").value;
  const selectedPlatform = document.querySelector("#upcoming-platform-filter").value;
  const sortMode = document.querySelector("#upcoming-sort-filter").value;
  const filteredMovies = upcomingMovies.filter((movie) =>
    (!selectedDate || movie.releaseDate >= selectedDate) &&
    (selectedGenre === "all" || movie.genres.includes(selectedGenre)) &&
    (selectedPlatform === "all" || movie.platform === selectedPlatform)
  ).sort((a, b) => sortMode === "date"
    ? a.releaseDate.localeCompare(b.releaseDate) || b.popularity - a.popularity
    : b.popularity - a.popularity || a.releaseDate.localeCompare(b.releaseDate));
  const emptyState = document.querySelector("#upcoming-empty-state");
  document.querySelector("#upcoming-count").textContent = upcomingLoadState === "loading" && filteredMovies.length === 0
    ? "Yükleniyor"
    : `${filteredMovies.length} film`;
  emptyState.hidden = filteredMovies.length > 0 || upcomingLoadState === "loading";
  if (upcomingLoadState === "fallback") {
    emptyState.textContent = "Seçimlerine uygun kayıtlı vizyon filmi bulunamadı.";
  } else {
    emptyState.textContent = "Bu seçimlere uygun vizyon filmi bulunamadı.";
  }

  for (const movie of filteredMovies) {
    const item = document.createElement("article");
    item.className = "upcoming-item";
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", `${movie.title} hakkında bilgi ve fragmanı aç`);
    const date = document.createElement("time");
    date.className = "upcoming-date";
    date.dateTime = movie.releaseDate;
    date.textContent = movie.date;
    const year = document.createElement("span");
    year.textContent = movie.year;
    date.append(year);
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "upcoming-title";
    title.textContent = movie.title;
    const description = document.createElement("p");
    description.className = "upcoming-detail";
    description.textContent = `${movie.detail} · ${movie.duration}`;
    const meta = document.createElement("span");
    meta.className = "upcoming-format";
    meta.textContent = movie.format;
    details.append(title, description, meta);
    const action = document.createElement("button");
    action.className = "upcoming-action";
    action.type = "button";
    action.textContent = "Fragmanı aç";
    action.addEventListener("click", (event) => {
      event.stopPropagation();
      showUpcomingSummary(movie);
    });
    item.append(date, details, action);
    item.addEventListener("click", () => showUpcomingSummary(movie));
    item.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target === item) {
        event.preventDefault();
        showUpcomingSummary(movie);
      }
    });
    list.append(item);
  }
}

function initializeUpcomingFilters() {
  const genreFilter = document.querySelector("#upcoming-genre-filter");
  const platformFilter = document.querySelector("#upcoming-platform-filter");
  const selectedGenre = genreFilter.value;
  const selectedPlatform = platformFilter.value;
  const genres = [...new Set(upcomingMovies.flatMap((movie) => movie.genres))]
    .sort((a, b) => a.localeCompare(b, "tr-TR"));
  const platforms = [...new Set(upcomingMovies.map((movie) => movie.platform))]
    .sort((a, b) => a.localeCompare(b, "tr-TR"));
  genreFilter.replaceChildren(
    new Option("Tümü", "all"),
    ...genres.map((genre) => new Option(genre, genre))
  );
  platformFilter.replaceChildren(
    new Option("Tümü", "all"),
    ...platforms.map((platform) => new Option(platform, platform))
  );
  genreFilter.value = genres.includes(selectedGenre) ? selectedGenre : "all";
  platformFilter.value = platforms.includes(selectedPlatform) ? selectedPlatform : "all";
}

async function loadUpcomingMovies() {
  const status = document.querySelector("#upcoming-status");
  try {
    const response = await fetch("/api/upcoming");
    if (!response.ok) throw new Error(`Vizyon API yanıt vermedi (${response.status}).`);
    const payload = await response.json();
    if (!payload || !Array.isArray(payload.movies) || payload.movies.some((movie) =>
      !movie ||
      typeof movie.title !== "string" ||
      typeof movie.releaseDate !== "string" ||
      !Array.isArray(movie.genres) ||
      typeof movie.platform !== "string" ||
      typeof movie.popularity !== "number"
    )) {
      throw new Error("Vizyon API beklenen film verisini döndürmedi.");
    }

    upcomingMovies = payload.movies;
    upcomingLoadState = "ready";
    initializeUpcomingFilters();
    status.dataset.state = "ready";
    status.textContent = "En çok beklenen sıralaması TMDB'nin popülerlik verisine dayanır.";
  } catch (error) {
    console.error("Yaklaşan film verileri yüklenemedi:", error);
    upcomingMovies = upcomingFallbackMovies;
    upcomingLoadState = "fallback";
    initializeUpcomingFilters();
    document.querySelector("#upcoming-sort-filter").value = "date";
    status.dataset.state = "fallback";
    status.textContent = "Gerçek filmler ve Türkiye vizyon tarihleri TMDB'den doğrulandı; canlı liste için Vercel'de TMDB_API_KEY ayarı gerekir.";
  }
  renderUpcomingMovies();
}

const upcomingDateFilter = document.querySelector("#upcoming-date-filter");
upcomingDateFilter.addEventListener("input", renderUpcomingMovies);
upcomingDateFilter.addEventListener("change", renderUpcomingMovies);
[
  "#upcoming-genre-filter",
  "#upcoming-platform-filter",
  "#upcoming-sort-filter",
].forEach((selector) => {
  document.querySelector(selector).addEventListener("change", renderUpcomingMovies);
});

let recommendationOffset = 0;

function renderRecommendations() {
  const genreFilter = document.querySelector("#recommendation-genre");
  const platformFilter = document.querySelector("#recommendation-platform");
  const ratingFilter = document.querySelector("#recommendation-rating");
  const sortFilter = document.querySelector("#recommendation-sort");
  const platforms = [...new Set(movies.map((movie) => movie.availability))]
    .sort((a, b) => a.localeCompare(b, "tr-TR"));
  const selectedPlatform = platformFilter.value || "all";
  platformFilter.replaceChildren(
    new Option("Tümü", "all"),
    ...platforms.map((platform) => new Option(platform, platform))
  );
  platformFilter.value = platforms.includes(selectedPlatform) ? selectedPlatform : "all";

  let candidates = movies.filter((movie) =>
    (genreFilter.value === "all" || movie.genre === genreFilter.value) &&
    (platformFilter.value === "all" || movie.availability === platformFilter.value) &&
    Number(movie.rating) >= Number(ratingFilter.value)
  );
  if (sortFilter.value === "rating-desc" || sortFilter.value === "recommended") {
    candidates.sort((a, b) => Number(b.rating) - Number(a.rating));
  } else if (sortFilter.value === "rating-asc") {
    candidates.sort((a, b) => Number(a.rating) - Number(b.rating));
  } else if (sortFilter.value === "newest") {
    candidates.sort((a, b) => b.year - a.year);
  }

  const count = Math.min(4, candidates.length);
  const start = candidates.length ? recommendationOffset % candidates.length : 0;
  const recommendations = Array.from({ length: count }, (_, index) =>
    candidates[(start + index) % candidates.length]
  );

  const grid = document.querySelector("#recommendation-grid");
  const refreshButton = document.querySelector("#recommendation-refresh");
  refreshButton.disabled = candidates.length <= 4;
  const cards = recommendations.map((movie) => {
    const card = document.createElement("article");
    card.className = "recommendation-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${movie.title} film özetini aç`);
    const image = document.createElement("img");
    image.className = "recommendation-poster";
    image.loading = "lazy";
    image.alt = "";
    image.style.setProperty("--poster-bg", movie.posterBg);
    if (posterImages[movie.originalTitle]) {
      image.src = `https://image.tmdb.org/t/p/w92/${posterImages[movie.originalTitle]}.jpg`;
    }
    const copy = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = movie.title;
    const meta = document.createElement("span");
    meta.textContent = `${movie.year} · ${movie.genreLabel} · ★ ${movie.rating}`;
    const availability = document.createElement("span");
    availability.textContent = `Platform: ${movie.availability}`;
    const summary = document.createElement("p");
    summary.className = "recommendation-summary";
    summary.textContent = movie.summary;
    copy.append(title, meta, availability, summary);
    card.append(image, copy);
    card.addEventListener("click", () => showMovieSummary(movie));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showMovieSummary(movie);
      }
    });
    return card;
  });
  if (!cards.length) {
    const empty = document.createElement("p");
    empty.className = "recommendation-empty";
    empty.textContent = "Bu seçimlere uygun öneri bulunamadı. Filtrelerini değiştirmeyi dene.";
    cards.push(empty);
  }
  grid.replaceChildren(...cards);
}

document.querySelector("#recommendation-refresh").addEventListener("click", () => {
  recommendationOffset += 4;
  renderRecommendations();
});

[
  "#recommendation-genre",
  "#recommendation-platform",
  "#recommendation-rating",
  "#recommendation-sort",
].forEach((selector) => {
  document.querySelector(selector).addEventListener("change", () => {
    recommendationOffset = 0;
    renderRecommendations();
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    visibleMovieCount = pageSize;
    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("selected", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderMovies();
  });
});

searchInput.addEventListener("input", () => {
  visibleMovieCount = pageSize;
  renderMovies();
});
document.querySelector("#year-filter").addEventListener("change", (event) => {
  activeYear = event.target.value;
  visibleMovieCount = pageSize;
  renderMovies();
});
document.querySelector("#rating-filter").addEventListener("change", (event) => {
  activeRating = Number(event.target.value);
  visibleMovieCount = pageSize;
  renderMovies();
});
document.querySelector("#platform-filter").addEventListener("change", (event) => {
  activePlatform = event.target.value;
  visibleMovieCount = pageSize;
  renderMovies();
});
document.querySelector("#sort-filter").addEventListener("change", (event) => {
  activeSort = event.target.value;
  visibleMovieCount = pageSize;
  renderMovies();
});
loadMoreButton.addEventListener("click", () => {
  visibleMovieCount += pageSize;
  renderMovies();
});
loadLessButton.addEventListener("click", () => {
  visibleMovieCount = pageSize;
  renderMovies();
  document.querySelector("#filmler").scrollIntoView({ behavior: "smooth", block: "start" });
});
document.querySelector("#dialog-close").addEventListener("click", () => movieDialog.close());
movieDialog.addEventListener("click", (event) => {
  if (event.target === movieDialog) {
    movieDialog.close();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && movieDialog.open) {
    movieDialog.close();
    return;
  }
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

const chatStorageKey = "perde-chat-messages-v1";
const chatRooms = [
  { id: "general", title: "Genel sohbet" },
  ...movies.map((movie) => ({ id: `movie:${movie.originalTitle}`, title: movie.title })),
];
const chatRoomList = document.querySelector("#chat-rooms");
const chatMessageList = document.querySelector("#chat-messages");
const chatRoomTitle = document.querySelector("#chat-room-title");
const chatMessageCount = document.querySelector("#chat-message-count");
const chatForm = document.querySelector("#chat-form");
const chatNameInput = document.querySelector("#chat-name");
const chatInput = document.querySelector("#chat-input");
const chatSpoilerInput = document.querySelector("#chat-spoiler");
const chatCharCount = document.querySelector("#chat-char-count");
const chatStorageStatus = document.querySelector("#chat-storage-status");
const chatFilmPicker = document.querySelector("#chat-film-picker");
const chatFilmTitle = document.querySelector("#chat-film-title");
const chatFilmOptions = document.querySelector("#chat-film-options");
const chatFilmPickerStatus = document.querySelector("#chat-film-picker-status");
let activeChatRoom = chatRooms[0].id;

chatFilmOptions.replaceChildren(...movies.map((movie) => {
  const option = document.createElement("option");
  option.value = movie.title;
  return option;
}));

function readChatMessages() {
  try {
    const savedMessages = JSON.parse(localStorage.getItem(chatStorageKey) || "[]");
    if (!Array.isArray(savedMessages)) return [];
    return savedMessages.filter((message) =>
      message &&
      chatRooms.some((room) => room.id === message.room) &&
      typeof message.author === "string" &&
      typeof message.text === "string" &&
      typeof message.createdAt === "string"
    ).slice(-200);
  } catch {
    return [];
  }
}

let chatMessages = readChatMessages();

function renderChatRooms() {
  const visibleRooms = chatRooms.slice(0, 7);
  const activeRoom = chatRooms.find((room) => room.id === activeChatRoom);
  if (!visibleRooms.some((room) => room.id === activeChatRoom)) visibleRooms.push(activeRoom);
  chatRoomList.replaceChildren(...visibleRooms.map((room) => {
    const button = document.createElement("button");
    button.className = "chat-room-button";
    button.type = "button";
    button.textContent = room.title;
    button.setAttribute("aria-pressed", String(room.id === activeChatRoom));
    if (room.id === activeChatRoom) button.classList.add("selected");
    button.addEventListener("click", () => {
      activeChatRoom = room.id;
      chatRoomTitle.textContent = room.title;
      chatFilmTitle.value = "";
      chatFilmPickerStatus.textContent = "";
      renderChatRooms();
      renderChatMessages();
    });
    return button;
  }));
}

chatFilmPicker.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedTitle = normalizeSearchText(chatFilmTitle.value.trim());
  const movie = movies.find((item) =>
    normalizeSearchText(item.title) === selectedTitle || normalizeSearchText(item.originalTitle) === selectedTitle
  );
  if (!movie) {
    chatFilmPickerStatus.textContent = "Listeden bir film seçerek odasına katıl.";
    return;
  }

  activeChatRoom = `movie:${movie.originalTitle}`;
  chatRoomTitle.textContent = movie.title;
  chatFilmTitle.value = "";
  chatFilmPickerStatus.textContent = `${movie.title} sohbet odasındasın.`;
  renderChatRooms();
  renderChatMessages();
});

chatFilmTitle.addEventListener("input", () => {
  chatFilmPickerStatus.textContent = "";
});

function renderChatMessages() {
  const roomMessages = chatMessages.filter((message) => message.room === activeChatRoom);
  chatMessageCount.textContent = `${roomMessages.length} mesaj`;
  if (roomMessages.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "chat-empty-state";
    emptyMessage.textContent = "Bu odada henüz mesaj yok. İlk yorumu sen başlat.";
    chatMessageList.replaceChildren(emptyMessage);
    return;
  }

  chatMessageList.replaceChildren(...roomMessages.map((message) => {
    const item = document.createElement("li");
    item.className = "chat-message";
    const avatar = document.createElement("span");
    avatar.className = "chat-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = message.author.trim().slice(0, 1).toLocaleUpperCase("tr-TR") || "S";
    const content = document.createElement("div");
    content.className = "chat-message-content";
    const meta = document.createElement("div");
    meta.className = "chat-message-meta";
    const author = document.createElement("strong");
    author.textContent = message.author;
    const time = document.createElement("time");
    time.dateTime = message.createdAt;
    time.textContent = new Date(message.createdAt).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    meta.append(author, time);
    content.append(meta);

    if (message.spoiler) {
      const revealButton = document.createElement("button");
      revealButton.className = "spoiler-reveal";
      revealButton.type = "button";
      revealButton.textContent = "Spoiler içeriyor · görmek için tıkla";
      revealButton.addEventListener("click", () => {
        const text = document.createElement("p");
        text.className = "chat-message-text";
        text.textContent = message.text;
        revealButton.replaceWith(text);
      });
      content.append(revealButton);
    } else {
      const text = document.createElement("p");
      text.className = "chat-message-text";
      text.textContent = message.text;
      content.append(text);
    }

    item.append(avatar, content);
    return item;
  }));
  chatMessageList.scrollTop = chatMessageList.scrollHeight;
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const author = chatNameInput.value.trim();
  const text = chatInput.value.trim();
  if (!author || !text) return;

  const message = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    room: activeChatRoom,
    author: author.slice(0, 24),
    text: text.slice(0, 500),
    spoiler: chatSpoilerInput.checked,
    createdAt: new Date().toISOString(),
  };
  chatMessages.push(message);
  chatMessages = chatMessages.slice(-200);
  try {
    localStorage.setItem(chatStorageKey, JSON.stringify(chatMessages));
    chatStorageStatus.textContent = "Mesajlar bu cihazda saklanır";
  } catch {
    chatStorageStatus.textContent = "Mesaj bu oturumda görünüyor; kalıcı kaydedilemedi";
  }
  chatInput.value = "";
  chatSpoilerInput.checked = false;
  chatCharCount.textContent = "0 / 500";
  renderChatMessages();
  if (window.perdeChatChannel) {
    window.perdeChatChannel.send({ type: "broadcast", event: "chat-message", payload: message });
  }
});

chatInput.addEventListener("input", () => {
  chatCharCount.textContent = `${chatInput.value.length} / 500`;
});

window.addEventListener("storage", (event) => {
  if (event.key !== chatStorageKey) return;
  chatMessages = readChatMessages();
  renderChatMessages();
});

async function initializeRealtimeChat() {
  const config = window.KIRMIZI_PERDE_AUTH_CONFIG || {};
  if (!config.supabaseUrl?.trim() || !config.supabaseAnonKey?.trim()) return;
  try {
    const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
    const supabase = createClient(config.supabaseUrl.trim(), config.supabaseAnonKey.trim());
    const channel = supabase.channel("perde-live-chat");
    channel.on("broadcast", { event: "chat-message" }, ({ payload }) => {
      if (!payload || !payload.room || !payload.author || !payload.text || !payload.createdAt) return;
      if (chatMessages.some((message) => message.id === payload.id)) return;
      chatMessages.push(payload);
      chatMessages = chatMessages.slice(-200);
      renderChatMessages();
    });
    const status = await channel.subscribe();
    if (status === "SUBSCRIBED") {
      window.perdeChatChannel = channel;
      chatStorageStatus.textContent = "Canlı sohbet aktif";
      document.querySelector("#chat-privacy-note").textContent = "Mesajlar canlı olarak bu sohbet odasında paylaşılır.";
    }
  } catch {
    chatStorageStatus.textContent = "Cihaz içi sohbet aktif";
  }
}

const seriesSearchInput = document.querySelector("#series-search");
const seriesStatus = document.querySelector("#series-status");
const seriesGrid = document.querySelector("#series-grid");
const seriesLoadMoreButton = document.querySelector("#series-load-more");
const seriesLoadLessButton = document.querySelector("#series-load-less");
const seriesEmptyState = document.querySelector("#series-empty-state");
const seriesFilterRow = document.querySelector("#series-filter-row");
const seriesYearFilter = document.querySelector("#series-year-filter");
const seriesRatingFilter = document.querySelector("#series-rating-filter");
const seriesPlatformFilter = document.querySelector("#series-platform-filter");
const seriesSortFilter = document.querySelector("#series-sort-filter");
const seriesGenres = [
  { value: "all", label: "Tümü" },
  { value: "Drama", label: "Dram" },
  { value: "Comedy", label: "Komedi" },
  { value: "Action", label: "Aksiyon" },
  { value: "Crime", label: "Suç" },
  { value: "Romance", label: "Romantik" },
  { value: "Thriller", label: "Gerilim" },
  { value: "Mystery", label: "Gizem" },
  { value: "Science-Fiction", label: "Bilim kurgu" },
  { value: "Fantasy", label: "Fantastik" },
  { value: "Horror", label: "Korku" },
  { value: "Animation", label: "Animasyon" },
  { value: "Adventure", label: "Macera" },
  { value: "Documentary", label: "Belgesel" },
  { value: "Family", label: "Aile" },
];
const seriesBatchSize = pageSize;
let seriesCatalog = [];
let seriesCatalogIds = new Set();
let seriesVisibleCount = 0;
let seriesSearchVisibleCount = seriesBatchSize;
let seriesRenderedCount = 0;
let seriesCatalogPage = 0;
let seriesCatalogHasMore = true;
let seriesCatalogLoading = false;
let seriesViewMode = "catalog";
let activeSeriesGenre = "all";
let activeSeriesYear = "all";
let activeSeriesRating = 0;
let activeSeriesPlatform = "all";
let activeSeriesSort = "featured";
let seriesSearchResults = [];
let seriesSearchPending = false;
let seriesSearchTimer;
let seriesSearchController;

function createSeriesCard(show) {
  const card = document.createElement("article");
  card.className = "movie-card series-card";
  card.tabIndex = 0;
  card.setAttribute("aria-label", `${show.name} dizisinin özeti ve fragmanını aç`);

  const poster = document.createElement("div");
  poster.className = "poster series-poster";
  poster.style.setProperty("--poster-bg", "linear-gradient(145deg, #324d50, #1d2027 70%)");
  poster.style.setProperty("--poster-glow", "rgba(134, 201, 180, .55)");
  if (show.image?.medium && show.image.medium.startsWith("https://static.tvmaze.com/")) {
    const image = document.createElement("img");
    image.className = "poster-image";
    image.src = show.image.medium;
    image.alt = `${show.name} afişi`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      image.remove();
    }, { once: true });
    image.addEventListener("load", () => poster.classList.add("has-image"), { once: true });
    poster.append(image);
  }

  const posterTop = document.createElement("div");
  posterTop.className = "poster-top";
  const genre = document.createElement("span");
  genre.className = "poster-badge";
  genre.textContent = show.genres?.length ? show.genres.slice(0, 2).join(" · ").toLocaleUpperCase("tr-TR") : "DİZİ";
  const favorite = document.createElement("button");
  favorite.className = "favorite-button";
  favorite.type = "button";
  favorite.setAttribute("aria-label", `${show.name} dizisini favorilere ekle`);
  favorite.setAttribute("aria-pressed", "false");
  favorite.textContent = "♡";
  favorite.addEventListener("click", () => {
    const isFavorite = favorite.getAttribute("aria-pressed") !== "true";
    favorite.setAttribute("aria-pressed", String(isFavorite));
    favorite.classList.toggle("is-favorite", isFavorite);
    favorite.textContent = isFavorite ? "♥" : "♡";
    favorite.setAttribute("aria-label", `${show.name} dizisini ${isFavorite ? "favorilerden çıkar" : "favorilere ekle"}`);
  });
  posterTop.append(genre, favorite);

  const glow = document.createElement("span");
  glow.className = "poster-glow";
  const posterTitle = document.createElement("div");
  posterTitle.className = "poster-title";
  posterTitle.textContent = show.name || "İsimsiz dizi";
  poster.append(posterTop, glow, posterTitle);

  const info = document.createElement("div");
  info.className = "movie-info";
  const meta = document.createElement("div");
  meta.className = "movie-meta";
  const year = document.createElement("span");
  year.textContent = show.premiered?.slice(0, 4) || show.status || "Yapım yılı yok";
  const rating = document.createElement("span");
  rating.className = "movie-rating";
  rating.textContent = Number.isFinite(show.rating?.average) ? `★ ${show.rating.average}` : "Puanlanmadı";
  meta.append(year, rating);

  const title = document.createElement("h3");
  title.className = "movie-name";
  title.textContent = show.name || "İsimsiz dizi";
  title.title = title.textContent;

  const availability = document.createElement("a");
  availability.className = "movie-availability series-details-link";
  availability.href = show.url;
  availability.target = "_blank";
  availability.rel = "noopener noreferrer";
  availability.addEventListener("click", (event) => event.stopPropagation());
  const availabilityLabel = document.createElement("span");
  availabilityLabel.textContent = "Ayrıntı";
  const platform = document.createElement("span");
  platform.className = "availability-tag";
  platform.textContent = show.network?.name || show.webChannel?.name || show.status || "TVmaze";
  availability.append(availabilityLabel, platform);

  info.append(meta, title, availability);
  card.append(poster, info);
  card.addEventListener("click", (event) => {
    if (!event.target.closest(".favorite-button, .series-details-link")) {
      showSeriesSummary(show);
    }
  });
  card.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target === card) {
      event.preventDefault();
      showSeriesSummary(show);
    }
  });
  return card;
}

function showSeriesSummary(show) {
  const summary = show.summary
    ? new DOMParser().parseFromString(show.summary, "text/html").body.textContent.trim()
    : "Bu dizi için henüz özet eklenmemiş.";
  const posterUrl = [show.image?.original, show.image?.medium].find((url) =>
    typeof url === "string" && url.startsWith("https://static.tvmaze.com/")
  ) || "";
  showMovieSummary({
    title: show.name,
    originalTitle: show.name,
    year: show.premiered?.slice(0, 4) || show.status || "Yayın yılı yok",
    genreLabel: show.genres?.join(", ") || "Dizi",
    rating: show.rating?.average ?? "Puanlanmadı",
    summary,
    availability: show.network?.name || show.webChannel?.name || show.status || "Bilgi yok",
    posterBg: "linear-gradient(145deg, #324d50, #1d2027 70%)",
    posterGlow: "rgba(134, 201, 180, .55)",
    posterTitle: show.name,
    posterUrl,
  }, "series");
}

function filterSeriesByGenre(shows) {
  const filteredShows = shows.filter((show) => {
    const matchesGenre = activeSeriesGenre === "all" || show.genres?.includes(activeSeriesGenre);
    const year = Number(show.premiered?.slice(0, 4));
    const rating = Number(show.rating?.average || 0);
    const network = show.network?.name || show.webChannel?.name || "";
    const matchesYear = activeSeriesYear === "all" ||
      (Number.isFinite(year) && year >= Number(activeSeriesYear));
    const matchesRating = rating >= activeSeriesRating;
    const matchesPlatform = activeSeriesPlatform === "all" || network === activeSeriesPlatform;
    return matchesGenre && matchesYear && matchesRating && matchesPlatform;
  });

  if (activeSeriesSort === "rating") {
    return filteredShows.sort((a, b) => Number(b.rating?.average || 0) - Number(a.rating?.average || 0));
  }
  if (activeSeriesSort === "newest" || activeSeriesSort === "oldest") {
    const direction = activeSeriesSort === "newest" ? -1 : 1;
    return filteredShows.sort((a, b) =>
      (Number(a.premiered?.slice(0, 4)) - Number(b.premiered?.slice(0, 4))) * direction
    );
  }
  return filteredShows;
}

function updateSeriesPlatformOptions(shows) {
  const platforms = [...new Set(shows
    .map((show) => show.network?.name || show.webChannel?.name)
    .filter((name) => typeof name === "string" && name.trim()))]
    .sort((a, b) => a.localeCompare(b, "tr-TR"));
  if (activeSeriesPlatform !== "all" && !platforms.includes(activeSeriesPlatform)) {
    platforms.unshift(activeSeriesPlatform);
  }

  const options = [new Option("Tümü", "all"), ...platforms.map((platform) => new Option(platform, platform))];
  seriesPlatformFilter.replaceChildren(...options);
  seriesPlatformFilter.value = activeSeriesPlatform;
}

function applySeriesAdvancedFilters() {
  seriesSearchVisibleCount = seriesBatchSize;
  if (seriesViewMode === "catalog") {
    seriesVisibleCount = Math.min(seriesBatchSize, filterSeriesByGenre(seriesCatalog).length);
    renderSeriesCatalog(true);
  } else {
    renderSeriesSearchResults();
  }
}

function renderSeriesSearchResults() {
  if (seriesSearchPending) return;
  updateSeriesPlatformOptions(seriesSearchResults);
  const filteredShows = filterSeriesByGenre(seriesSearchResults);
  const visibleShows = filteredShows.slice(0, seriesSearchVisibleCount);
  seriesGrid.replaceChildren(...visibleShows.map(createSeriesCard));
  seriesRenderedCount = 0;
  seriesLoadMoreButton.hidden = visibleShows.length >= filteredShows.length;
  seriesLoadMoreButton.disabled = false;
  seriesLoadMoreButton.textContent = "Daha fazla dizi göster ↓";
  seriesLoadLessButton.hidden = seriesSearchVisibleCount <= seriesBatchSize;
  seriesStatus.textContent = `${visibleShows.length} dizi`;
  seriesEmptyState.hidden = visibleShows.length === 0;
  if (activeSeriesGenre !== "all" && filteredShows.length === 0) {
    const genreLabel = seriesGenres.find((genre) => genre.value === activeSeriesGenre).label;
    seriesEmptyState.textContent = `Arama sonuçlarında ${genreLabel} türünde dizi yok.`;
  } else {
    seriesEmptyState.textContent = "Bu aramayla eşleşen bir dizi bulamadı.";
  }
}

function renderSeriesGenreFilters() {
  const filterButtons = seriesGenres.map((genre) => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.type = "button";
    button.textContent = genre.label;
    const isSelected = genre.value === activeSeriesGenre;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
    button.addEventListener("click", () => {
      activeSeriesGenre = genre.value;
      seriesSearchVisibleCount = seriesBatchSize;
      renderSeriesGenreFilters();
      if (seriesViewMode === "catalog") {
        seriesVisibleCount = Math.min(seriesBatchSize, filterSeriesByGenre(seriesCatalog).length);
        renderSeriesCatalog(true);
      } else {
        renderSeriesSearchResults();
      }
    });
    return button;
  });
  seriesFilterRow.replaceChildren(...filterButtons, seriesStatus);
}

function renderSeriesCatalog(reset = false) {
  if (reset) {
    seriesGrid.replaceChildren();
    seriesRenderedCount = 0;
  }
  const filteredCatalog = filterSeriesByGenre(seriesCatalog);
  const visibleShows = filteredCatalog.slice(0, seriesVisibleCount);
  const newShows = visibleShows.slice(seriesRenderedCount);
  seriesGrid.append(...newShows.map(createSeriesCard));
  seriesRenderedCount = visibleShows.length;
  seriesStatus.textContent = `${visibleShows.length} dizi`;
  seriesEmptyState.hidden = visibleShows.length !== 0 || (seriesCatalogLoading && !seriesCatalog.length);
  if (activeSeriesGenre === "all") {
    seriesEmptyState.textContent = "Katalogda gösterilecek başka dizi bulunamadı.";
  } else if (visibleShows.length) {
    seriesEmptyState.textContent = "";
  } else {
    const genreLabel = seriesGenres.find((genre) => genre.value === activeSeriesGenre).label;
    seriesEmptyState.textContent = seriesCatalogHasMore
      ? `${genreLabel} türünde henüz sonuç yok. Kataloğun devamını yükle.`
      : "Bu türde dizi bulunamadı.";
  }
  seriesLoadMoreButton.hidden = seriesViewMode !== "catalog" ||
    (!seriesCatalogHasMore && seriesVisibleCount >= filteredCatalog.length);
  seriesLoadMoreButton.disabled = seriesCatalogLoading;
  seriesLoadMoreButton.textContent = "Daha fazla dizi göster ↓";
  seriesLoadLessButton.hidden = seriesViewMode !== "catalog" || seriesVisibleCount <= seriesBatchSize;
}

async function loadSeriesCatalogPage() {
  if (seriesCatalogLoading || !seriesCatalogHasMore) return;
  seriesCatalogLoading = true;
  if (seriesViewMode === "catalog") {
    seriesStatus.textContent = seriesCatalog.length
      ? `${seriesVisibleCount} dizi gösteriliyor. Kataloğun devamı yükleniyor...`
      : "Dizi kataloğu yükleniyor...";
    seriesEmptyState.hidden = true;
    if (seriesCatalog.length) {
      seriesLoadMoreButton.hidden = false;
      seriesLoadMoreButton.disabled = true;
      seriesLoadMoreButton.textContent = "Diziler yükleniyor...";
    }
  }

  try {
    const response = await fetch(`https://api.tvmaze.com/shows?page=${seriesCatalogPage}`);
    if (response.status === 404) {
      seriesCatalogHasMore = false;
      if (seriesViewMode === "catalog") renderSeriesCatalog();
      return;
    }
    if (!response.ok) throw new Error("Dizi kataloğu yanıt vermedi.");
    const shows = await response.json();
    if (!Array.isArray(shows)) throw new Error("Dizi kataloğu yanıtı geçersiz.");

    const wasCaughtUp = seriesVisibleCount >= filterSeriesByGenre(seriesCatalog).length;
    for (const show of shows) {
      if (!show || !Number.isFinite(show.id) || !show.name || seriesCatalogIds.has(show.id)) continue;
      seriesCatalogIds.add(show.id);
      seriesCatalog.push(show);
    }
    updateSeriesPlatformOptions(seriesCatalog);
    seriesCatalogPage += 1;
    if (wasCaughtUp) {
      seriesVisibleCount = Math.min(seriesVisibleCount + seriesBatchSize, filterSeriesByGenre(seriesCatalog).length);
    }
    if (seriesViewMode === "catalog") renderSeriesCatalog();
  } catch {
    if (seriesViewMode === "catalog") {
      seriesStatus.textContent = "0 dizi";
      seriesEmptyState.textContent = "Dizi kataloğuna ulaşılamadı. İnternet bağlantını kontrol edip yeniden dene.";
      seriesEmptyState.hidden = false;
      seriesLoadMoreButton.hidden = false;
      seriesLoadMoreButton.disabled = false;
      seriesLoadMoreButton.textContent = "Kataloğu yeniden yükle ↻";
    }
  } finally {
    seriesCatalogLoading = false;
    if (seriesViewMode === "catalog" && !seriesEmptyState.textContent.includes("ulaşılamadı")) {
      renderSeriesCatalog();
    }
  }
}

seriesLoadMoreButton.addEventListener("click", () => {
  if (seriesViewMode === "search") {
    seriesSearchVisibleCount += seriesBatchSize;
    renderSeriesSearchResults();
    return;
  }

  const filteredCatalog = filterSeriesByGenre(seriesCatalog);
  if (seriesVisibleCount < filteredCatalog.length) {
    seriesVisibleCount = Math.min(seriesVisibleCount + seriesBatchSize, filteredCatalog.length);
    renderSeriesCatalog();
    return;
  }
  loadSeriesCatalogPage();
});

seriesLoadLessButton.addEventListener("click", () => {
  if (seriesViewMode === "search") {
    seriesSearchVisibleCount = seriesBatchSize;
    renderSeriesSearchResults();
  } else {
    seriesVisibleCount = Math.min(seriesBatchSize, filterSeriesByGenre(seriesCatalog).length);
    renderSeriesCatalog(true);
  }
  document.querySelector("#diziler").scrollIntoView({ behavior: "smooth", block: "start" });
});

seriesYearFilter.addEventListener("change", () => {
  activeSeriesYear = seriesYearFilter.value;
  applySeriesAdvancedFilters();
});
seriesRatingFilter.addEventListener("change", () => {
  activeSeriesRating = Number(seriesRatingFilter.value);
  applySeriesAdvancedFilters();
});
seriesPlatformFilter.addEventListener("change", () => {
  activeSeriesPlatform = seriesPlatformFilter.value;
  applySeriesAdvancedFilters();
});
seriesSortFilter.addEventListener("change", () => {
  activeSeriesSort = seriesSortFilter.value;
  applySeriesAdvancedFilters();
});

async function searchSeries(query) {
  seriesSearchController?.abort();
  const controller = new AbortController();
  seriesSearchController = controller;
  seriesStatus.textContent = "Dizi kataloğu aranıyor...";
  seriesEmptyState.hidden = true;

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`, {
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Dizi kataloğu yanıt vermedi.");
    const matches = await response.json();
    if (controller.signal.aborted) return;
    seriesSearchResults = matches.map((match) => match.show).filter((show) => show && show.name);
    updateSeriesPlatformOptions(seriesSearchResults);
    seriesSearchPending = false;
    renderSeriesSearchResults();
  } catch (error) {
    if (error.name === "AbortError") return;
    seriesSearchPending = false;
    seriesGrid.replaceChildren();
    seriesRenderedCount = 0;
    seriesRenderedCount = 0;
    seriesStatus.textContent = "0 dizi";
    seriesEmptyState.textContent = "Dizi kataloğuna ulaşılamadı. İnternet bağlantını kontrol edip yeniden dene.";
    seriesEmptyState.hidden = false;
  }
}

seriesSearchInput.addEventListener("input", () => {
  clearTimeout(seriesSearchTimer);
  seriesSearchController?.abort();
  const query = seriesSearchInput.value.trim();
  seriesSearchVisibleCount = seriesBatchSize;
  if (query.length < 2) {
    if (query) {
      seriesViewMode = "search";
      seriesSearchPending = false;
      seriesSearchResults = [];
      seriesGrid.replaceChildren();
      seriesRenderedCount = 0;
      seriesLoadMoreButton.hidden = true;
      seriesLoadLessButton.hidden = true;
      seriesStatus.textContent = "0 dizi";
      seriesEmptyState.textContent = "Aramak için en az iki harf yaz.";
      seriesEmptyState.hidden = false;
      return;
    }
    seriesViewMode = "catalog";
    seriesSearchPending = false;
    seriesSearchResults = [];
    if (seriesCatalog.length) {
      seriesVisibleCount = Math.min(seriesVisibleCount, filterSeriesByGenre(seriesCatalog).length);
      renderSeriesCatalog(true);
    } else if (seriesCatalogLoading) {
      seriesStatus.textContent = "Dizi kataloğu yükleniyor...";
    } else {
      loadSeriesCatalogPage();
    }
    return;
  }

  seriesViewMode = "search";
  seriesSearchPending = true;
  seriesSearchResults = [];
  seriesGrid.replaceChildren();
  seriesRenderedCount = 0;
  seriesLoadMoreButton.hidden = true;
  seriesLoadLessButton.hidden = true;
  seriesStatus.textContent = "Dizi kataloğu aranıyor...";
  seriesEmptyState.hidden = true;
  seriesSearchTimer = setTimeout(() => searchSeries(query), 450);
});

renderSeriesGenreFilters();
function renderHeroFilmReel() {
  const track = document.querySelector("#hero-film-track");
  const featuredMovies = movies.filter((movie) => posterImages[movie.originalTitle]).slice(0, 12);
  const filmSets = Array.from({ length: 2 }, () => {
    const filmSet = document.createElement("div");
    filmSet.className = "hero-film-set";
    filmSet.setAttribute("aria-hidden", "true");

    for (const movie of featuredMovies) {
      const poster = document.createElement("figure");
      poster.className = "hero-film-poster";
      const image = document.createElement("img");
      image.src = `https://image.tmdb.org/t/p/w500/${posterImages[movie.originalTitle]}.jpg`;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => image.remove(), { once: true });
      const title = document.createElement("figcaption");
      title.textContent = movie.title;
      poster.append(image, title);
      filmSet.append(poster);
    }

    return filmSet;
  });
  track.replaceChildren(...filmSets);
}

renderSeriesGenreFilters();
renderHeroFilmReel();
loadSeriesCatalogPage();

renderChatRooms();
renderChatMessages();
initializeRealtimeChat();

renderMovies();
initializeUpcomingFilters();
const today = new Date();
upcomingDateFilter.value = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");
renderUpcomingMovies();
loadUpcomingMovies();
renderRecommendations();
