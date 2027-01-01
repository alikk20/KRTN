/**
 * KRTN — Kotagede Heritage Archive
 * Data artikel, kategori, dan rute jelajah titik.
 * Disimpan sebagai variabel global agar website dapat dibuka langsung (file://)
 * tanpa memerlukan server lokal.
 */

window.KRTN_DATA = {
  site: {
    name: 'KRTN',
    tagline: 'Kotagede Heritage Archive',
    hero: {
      title: 'Menyusuri Jejak Awal Mataram di Sudut Bata Merah Kotagede',
      subtitle:
        'Panduan cerita singkat untuk memahami makna di balik gapura, masjid tertua, sendang, hingga kompleks makam raja-raja—langsung dari genggamanmu.',
      image: 'assets/images/hero-kotagede.jpg',
      imageAlt: 'Suasana pagi di gerbang bata merah Masjid Gede Mataram Kotagede, Yogyakarta',
    },
  },
  categories: [
    'Semua',
    'Masjid Gede',
    'Makam Raja',
    'Sendang Seliran',
    'Arsitektur',
    'Tokoh',
  ],
  routePoints: [
    {
      order: 1,
      title: 'Gapura Paduraksa',
      shortDesc:
        'Gerbang bata merah bergaya Hindu-Jawa yang menjadi batas antara dunia luar dan kawasan suci.',
      articleId: 'gapura-berbentuk-candi',
    },
    {
      order: 2,
      title: 'Masjid Gede Mataram',
      shortDesc:
        'Masjid tertua di Yogyakarta yang berdiri sejak 1587 dan masih hidup sebagai pusat ibadah warga.',
      articleId: 'masjid-tertua-yogyakarta',
    },
    {
      order: 3,
      title: 'Sendang Seliran',
      shortDesc:
        'Dua kolam mata air peninggalan abad ke-16 yang dipercaya tak pernah kering meski kemarau panjang.',
      articleId: 'sendang-seliran-abad-16',
    },
    {
      order: 4,
      title: 'Kompleks Makam Raja-Raja Mataram',
      shortDesc:
        'Peristirahatan terakhir Panembahan Senopati dan keluarga pendiri Dinasti Mataram Islam.',
      articleId: 'tata-krama-makam-raja',
    },
  ],
  articles: [
    {
      id: 'gapura-berbentuk-candi',
      title: 'Mengapa Gapura Masjid Gede Mataram Berbentuk Seperti Candi?',
      category: 'Arsitektur',
      readTime: '3 mnt baca',
      image: 'assets/images/gapura-paduraksa.jpg',
      imageAlt: 'Detail gapura bata merah Paduraksa di kompleks Masjid Gede Mataram Kotagede',
      summary:
        'Di balik gerbang bata merah ini tersimpan strategi dakwah damai yang merangkul budaya lama masyarakat Jawa.',
      routeOrder: 1,
      relatedIds: ['bata-merah-tanpa-semen', 'masjid-tertua-yogyakarta'],
      didYouKnow:
        'Bentuk gerbang beratap ini disebut Paduraksa, sementara gerbang terbelah tanpa atap disebut Candi Bentar. Keduanya lazim ditemukan pada kompleks pura dan candi era Majapahit.',
      sections: [
        {
          heading: 'Kejutan Pertama di Pelataran Masjid',
          paragraphs: [
            'Begitu melangkah mendekati Masjid Gede Mataram dari jalan sempit Kotagede, hal pertama yang menyambutmu bukanlah kubah atau menara tinggi, melainkan sebuah gerbang bata merah berundak yang sekilas mirip pintu masuk candi Hindu-Buddha.',
            'Banyak pengunjung berhenti sejenak di sini, mengira mereka salah masuk ke situs purbakala. Padahal, gerbang inilah pintu gerbang utama menuju salah satu masjid paling bersejarah di tanah Jawa.',
          ],
        },
        {
          heading: 'Diplomasi Budaya Abad ke-16',
          paragraphs: [
            'Saat Panembahan Senopati membangun masjid ini sekitar tahun 1587, masyarakat sekitar Kotagede masih sangat akrab dengan tradisi Hindu-Buddha. Mengubah tampilan ruang suci secara drastis justru bisa menciptakan jarak sosial.',
            'Karena itu, arsitektur Paduraksa sengaja dipertahankan. Pesannya halus namun kuat: Islam hadir bukan untuk menghapus jati diri Jawa, melainkan berjalan berdampingan dan memberi makna baru.',
          ],
        },
        {
          heading: 'Ambang Transisi Batin',
          paragraphs: [
            'Secara simbolis, melewati celah sempit Gapura Paduraksa mengajak siapa pun yang masuk untuk menundukkan kepala sejenak—meninggalkan hiruk-pikuk urusan duniawi di luar pagar sebelum menapaki ruang ibadah yang tenang.',
          ],
        },
      ],
    },
    {
      id: 'jejak-sunan-kalijaga',
      title: 'Jejak Sunan Kalijaga dan Batu Gilang di Kotagede',
      category: 'Tokoh',
      readTime: '4 mnt baca',
      image: 'assets/images/batu-gilang.jpg',
      imageAlt: 'Batu Gilang berwarna hitam mengilap di pelataran teduh Kotagede',
      summary:
        'Sebongkah batu hitam datar menyimpan kisah nasihat spiritual untuk pendiri Kerajaan Mataram Islam.',
      routeOrder: null,
      relatedIds: ['tata-krama-makam-raja', 'sendang-seliran-abad-16'],
      didYouKnow:
        'Di permukaan Batu Gilang terdapat guratan kalimat dalam berbagai aksara—Latin, Jawa, Arab, hingga Prancis—yang konon dipahat jauh setelah masa Mataram awal sebagai pengingat tentang kekuasaan yang fana.',
      sections: [
        {
          heading: 'Batu Duduk Sang Penasihat',
          paragraphs: [
            'Tidak jauh dari area makam dan masjid, terdapat sebuah pendopo kecil yang menaungi lempengan batu andesit hitam bernama Watu Gilang. Batu ini bukan sekadar hiasan taman, melainkan saksi bisu lahirnya strategi politik dan spiritual Mataram.',
            'Dalam tutur lisan masyarakat Kotagede, batu datar ini sering digunakan Ki Ageng Pemanahan dan putranya, Danang Sutawijaya (Panembahan Senopati), untuk beristirahat dan berdialog.',
          ],
        },
        {
          heading: 'Restu dan Nasihat Sunan Kalijaga',
          paragraphs: [
            'Nama Sunan Kalijaga lekat dalam kisah berdirinya Alas Mentaok yang kelak menjadi Kotagede. Beliau dikenal sebagai wali yang paling luwes memadukan nilai Islam dengan kearifan lokal Jawa.',
            'Nasihatnya kepada penguasa Mataram sederhana: kekuasaan sejati tidak dibangun dari ketakutan, melainkan dari keteduhan hati pemimpin yang mau mendengar rakyatnya.',
          ],
        },
        {
          heading: 'Mengapa Masih Dirawat Hingga Kini?',
          paragraphs: [
            'Hingga hari ini, Watu Gilang tetap dijaga kebersihannya oleh para abdi dalem. Bagi peziarah yang tahu ceritanya, berdiri di sisi batu ini seperti menyimak percakapan sunyi antara seorang guru spiritual dan raja muda yang sedang merancang masa depan.',
          ],
        },
      ],
    },
    {
      id: 'sendang-seliran-abad-16',
      title: 'Sendang Seliran: Sumber Air yang Tak Pernah Kering Sejak Abad ke-16',
      category: 'Sendang Seliran',
      readTime: '3 mnt baca',
      image: 'assets/images/sendang-seliran.jpg',
      imageAlt: 'Kolam mata air Sendang Seliran dengan dinding bata merah dan air jernih',
      summary:
        'Dua kolam mata air di sisi selatan makam ini menjadi nadi kehidupan sekaligus simbol penyucian diri.',
      routeOrder: 3,
      relatedIds: ['masjid-tertua-yogyakarta', 'tata-krama-makam-raja'],
      didYouKnow:
        'Sendang Seliran terbagi menjadi dua kolam terpisah: Sendang Kakung (untuk laki-laki) dan Sendang Putri (untuk perempuan), masing-masing dikelilingi tembok bata tinggi untuk menjaga privasi.',
      sections: [
        {
          heading: 'Oase di Balik Tembok Bata',
          paragraphs: [
            'Menuruni beberapa anak tangga di sisi selatan kompleks makam, suasana langsung terasa beberapa derajat lebih sejuk. Di sinilah Sendang Seliran berada—dua kolam mata air alami yang dikelilingi tembok bata kuno dan pepohonan rindang.',
            'Di tengah panasnya siang Yogyakarta, gemericik air dan bayangan daun kamboja di permukaan kolam membuat tempat ini terasa seperti ruang jeda dari waktu.',
          ],
        },
        {
          heading: 'Air Kehidupan Sejak Masa Awal Mataram',
          paragraphs: [
            'Menurut catatan sejarah lisan, mata air ini digali langsung atas prakarsa Ki Ageng Pemanahan dan Panembahan Senopati untuk memenuhi kebutuhan air bersih warga serta jamaah masjid.',
            'Menariknya, meski Yogyakarta dilanda musim kemarau panjang, debit air Sendang Seliran nyaris tidak pernah benar-benar surut.',
          ],
        },
        {
          heading: 'Adab Sebelum Masuk Area Suci',
          paragraphs: [
            'Dahulu, sebelum berziarah ke makam raja, pengunjung membasuh muka atau bersuci di sendang ini. Kini, pengunjung tetap dipersilakan menikmati ketenangannya selama menjaga kebersihan air dan tidak membuang benda apa pun ke dalam kolam.',
          ],
        },
      ],
    },
    {
      id: 'tata-krama-makam-raja',
      title: 'Tata Krama dan Makna di Balik Kompleks Makam Raja-Raja Mataram',
      category: 'Makam Raja',
      readTime: '4 mnt baca',
      image: 'assets/images/makam-raja.jpg',
      imageAlt: 'Pelataran teduh kompleks Makam Raja-Raja Mataram Kotagede dengan pintu kayu ukir',
      summary:
        'Mengapa pengunjung diminta melepas alas kaki dan mengenakan busana tradisional? Ini filosofi di baliknya.',
      routeOrder: 4,
      relatedIds: ['jejak-sunan-kalijaga', 'gapura-berbentuk-candi'],
      didYouKnow:
        'Pakaian adat Jawa (peranakan untuk pria dan kemben/kebaya untuk wanita) yang disewakan di pintu masuk bukan sekadar aturan wisata, melainkan bentuk penyetaraan derajat di hadapan leluhur.',
      sections: [
        {
          heading: 'Lebih dari Sekadar Latar Foto Vintage',
          paragraphs: [
            'Tembok bata tinggi, pintu kayu jati berukir, dan pelataran berpasir halus membuat kompleks makam ini kerap memikat mata pencinta fotografi. Namun bagi masyarakat Yogyakarta, tempat ini adalah ruang aktif yang sangat dihormati.',
            'Di dalam cungkup utama bersemayam Panembahan Senopati, pendiri Kerajaan Mataram Islam, beserta ayahandanya Ki Ageng Pemanahan dan sejumlah tokoh penting dinasti.',
          ],
        },
        {
          heading: 'Filosofi Busana Peranakan',
          paragraphs: [
            'Jika ingin masuk ke area inti makam pada jam ziarah, pengunjung diwajibkan mengenakan pakaian adat Jawa tanpa alas kaki dan menanggalkan aksesori modern seperti topi atau kacamata hitam.',
            'Aturan ini dirancang agar setiap orang—dari kalangan mana pun ia berasal—hadir dengan kerendahan hati yang sama, tanpa pamer status sosial.',
          ],
        },
        {
          heading: 'Panduan Singkat untuk Pengunjung',
          paragraphs: [
            'Jika datang di luar jam buka cungkup utama, kamu tetap bisa menyusuri pelataran luar dengan tenang. Jaga suara tetap pelan, hindari memotret area dalam cungkup yang dilarang, dan sapa para abdi dalem yang berjaga dengan ramah.',
          ],
        },
      ],
    },
    {
      id: 'bata-merah-tanpa-semen',
      title: 'Dinding Bata Merah Tanpa Semen: Rahasia Konstruksi Kuno Kotagede',
      category: 'Arsitektur',
      readTime: '3 mnt baca',
      image: 'assets/images/bata-merah.jpg',
      imageAlt: 'Susunan bata merah kuno tanpa semen dengan tekstur khas Kotagede',
      summary:
        'Bagaimana tembok setinggi beberapa meter ini bisa bertahan ratusan tahun tanpa adukan semen modern?',
      routeOrder: null,
      relatedIds: ['gapura-berbentuk-candi', 'masjid-tertua-yogyakarta'],
      didYouKnow:
        "Teknik menggosok dua permukaan bata hingga rata dan menempelkannya dengan air disebut teknik 'kosod', warisan tukang bangunan Jawa sejak era Majapahit.",
      sections: [
        {
          heading: 'Perhatikan Celah Antar-Bata',
          paragraphs: [
            'Coba dekati dinding pagar keliling Masjid Gede Mataram atau kompleks makam. Jika diperhatikan dari jarak satu jengkal, kamu hampir tidak akan menemukan garis abu-abu adukan semen di antara susunan batanya.',
            'Bata-bata berukuran lebih besar dan lebih tebal daripada bata modern ini menempel begitu rapat, seolah menyatu.',
          ],
        },
        {
          heading: 'Rahasia Teknik Kosod',
          paragraphs: [
            'Para perajin zaman dahulu tidak menggunakan semen Portland. Mereka memakai teknik kosod: dua buah bata merah yang sudah dibakar sempurna digosok-gosokkan satu sama lain sambil dibasahi air.',
            'Gesekan itu menghasilkan serbuk halus dari tanah liat bata yang bercampur air menjadi pasta alami. Saat ditekan, pori-pori kedua bata saling mengunci dengan sangat kuat.',
          ],
        },
        {
          heading: 'Lentur Menghadapi Gempa',
          paragraphs: [
            'Keunggulan lain dari konstruksi bata kosod yang tebal adalah kemampuannya meredam getaran. Ketika gempa besar melanda Yogyakarta pada 2006, banyak struktur bata kuno Kotagede tetap bertahan kokoh sementara bangunan modern di sekitarnya retak.',
          ],
        },
      ],
    },
    {
      id: 'masjid-tertua-yogyakarta',
      title: 'Masjid Tertua di Yogyakarta yang Masih Berdenyut Hingga Kini',
      category: 'Masjid Gede',
      readTime: '4 mnt baca',
      image: 'assets/images/masjid-gede.jpg',
      imageAlt: 'Serambi Masjid Gede Mataram Kotagede dengan tiang kayu jati tua dan cahaya pagi',
      summary:
        'Dibangun pada 1587, masjid ini bukan monumen mati—melainkan rumah ibadah yang terus hidup bersama warganya.',
      routeOrder: 2,
      relatedIds: ['gapura-berbentuk-candi', 'sendang-seliran-abad-16'],
      didYouKnow:
        'Masjid Gede Mataram pernah mengalami pemugaran besar pada masa Sultan Agung dan Pakubuwono X, namun struktur tiang utama kayu jati dan tata ruang intinya tetap dipertahankan.',
      sections: [
        {
          heading: 'Empat Abad Menjaga Nafas Warga',
          paragraphs: [
            'Berbeda dengan situs purbakala yang sunyi dan hanya dibuka untuk tiket masuk, Masjid Gede Mataram adalah ruang yang terus berdenyut. Lima kali sehari, azan masih berkumandang dari serambi kayunya.',
            'Dibangun sekitar tahun 1587 atas kerja sama warga Muslim dan Hindu-Buddha Kotagede pada masa Panembahan Senopati, masjid ini menjadi penanda awal berdirinya pusat peradaban Mataram Islam.',
          ],
        },
        {
          heading: 'Keteduhan Serambi dan Soko Guru',
          paragraphs: [
            'Melangkah ke bagian serambi, hawa panas jalanan seketika luruh. Atap limasan yang tinggi ditopang oleh deretan tiang kayu jati kokoh yang telah melewati ratusan musim hujan.',
            'Di bagian dalam ruang utama, mihrab berukir dan bedug tua berdiameter besar menjadi pengingat bagaimana tradisi dan ibadah berpadu tanpa tergesa.',
          ],
        },
        {
          heading: 'Menghormati Ruang yang Hidup',
          paragraphs: [
            'Jika kamu berkunjung bertepatan dengan waktu salat, luangkan waktu sejenak untuk duduk tenang di serambi atau ikut berjamaah. Menyaksikan warga sekitar berbincang santai di pelataran masjid adalah cara terbaik merasakan sejarah yang masih bernapas.',
          ],
        },
      ],
    },
  ],
};

window.ARTICLES = window.KRTN_DATA.articles;
