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
      image: 'assets/images/jero-makam.jpg',
      imageAlt: 'Suasana bagian dalam kawasan Makam Raja-Raja Mataram Kotagede',
      heroImages: [
        {
          src: 'assets/images/jero-makam.jpg',
          alt: 'Suasana bagian dalam kawasan Makam Raja-Raja Mataram Kotagede',
        },
        {
          src: 'assets/images/mejid-gede.jpg',
          alt: 'Kawasan Masjid Gede Mataram Kotagede, Yogyakarta',
        },
        {
          src: 'assets/images/plang-makam.jpeg',
          alt: 'Plang penanda kawasan Makam Raja-Raja Mataram Kotagede',
        },
        {
          src: 'assets/images/pos-makaam.jpg',
          alt: 'Pos penjagaan abdi dalem di kawasan Makam Raja-Raja Kotagede',
        },
      ],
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
        'Gerbang beratap berhias kala, kelir (aling-aling), dan pagar bata yang membentuk hierarki ruang suci kawasan.',
      articleId: 'hierarki-ruang-pasarean-agung',
    },
    {
      order: 2,
      title: 'Masjid Gedhe Mataram',
      shortDesc:
        'Masjid tertua di Yogyakarta yang dibangun Sultan Agung pada 1640 M secara gotong royong dan masih aktif hingga kini.',
      articleId: 'masjid-gedhe-mataram-1640',
    },
    {
      order: 3,
      title: 'Sendang Seliran',
      shortDesc:
        'Kolam mata air peninggalan Mataram Islam dengan tradisi tahunan Nawu Sendang Seliran yang sarat makna kesucian.',
      articleId: 'tradisi-nawu-sendang-seliran',
    },
    {
      order: 4,
      title: 'Kompleks Makam Raja-Raja Mataram',
      shortDesc:
        'Bekas kediaman Ki Ageng Pemanahan di Alas Mentaok yang menjadi peristirahatan terakhir keluarga pendiri Mataram Islam.',
      articleId: 'alas-mentaok-ke-makam-raja',
    },
  ],
  articles: [
    {
      id: 'arsitektur-masjid-gedhe-mataram',
      title: 'Mengenal Arsitektur Masjid Gedhe Mataram: Saka Guru, Tajug, dan Ruang Kota Kotagede',
      category: 'Arsitektur',
      readTime: '3 mnt baca',
      image: 'assets/images/jero-masjid-artikel.jpeg',
      imageAlt: 'Detail arsitektur tradisional Jawa pada kompleks Masjid Gedhe Mataram Kotagede',
      summary:
        'Dari atap tajug tumpang tiga hingga dinding batu putih dan jagang, arsitektur Masjid Gedhe Mataram adalah perpaduan kuat tradisi Jawa dan unsur Islam.',
      routeOrder: 1,
      relatedIds: ['hierarki-ruang-pasarean-agung', 'masjid-gedhe-mataram-1640'],
      didYouKnow:
        'Empat saka guru kayu yang menopang atap utama masjid ini berukuran sekitar 0,3 × 0,3 m² dengan tinggi 5 meter, dan berfungsi menopang atap tajug tumpang tiga khas Jawa.',
      sections: [
        {
          heading: 'Bagian dari Struktur Ruang Kota Kotagede',
          paragraphs: [
            'Masjid Gedhe Mataram merupakan bagian dari kompleks bersejarah yang terhubung langsung dengan makam para raja dan tokoh awal Mataram Islam.',
            'Letaknya yang berdekatan dengan pasar, makam, dan elemen ruang kota lainnya menunjukkan bahwa sejak awal masjid ini tidak berdiri sebagai bangunan terpisah, melainkan menyatu dalam struktur ruang Kotagede.',
          ],
        },
        {
          heading: 'Saka Guru dan Atap Tajug Tumpang Tiga',
          paragraphs: [
            'Secara arsitektural, masjid ini memperlihatkan karakter kuat arsitektur tradisional Jawa yang berpadu dengan unsur Islam. Bangunan utamanya berbentuk persegi atau bujur sangkar dan ditopang empat saka guru dari kayu berdimensi sekitar 0,3 × 0,3 m² dengan tinggi 5 meter.',
            'Keempat tiang utama ini menopang struktur atap tajug tumpang tiga—yaitu susunan atap bertingkat yang semakin mengecil ke arah puncak, sekaligus menjadi ciri visual paling khas dari masjid tradisional Jawa.',
          ],
        },
        {
          heading: 'Material Batu Putih, Pawestren, dan Jagang',
          paragraphs: [
            'Keunikan masjid juga terlihat dari material dan elemen bangunannya. Dinding ruang utama menggunakan balok-balok batu putih, sementara struktur bagian dalam didominasi kayu dengan mihrab di sisi barat serta mimbar kayu berukir.',
            'Di bagian luar terdapat serambi, pawestren sebagai ruang ibadah bagi perempuan, serta jagang atau parit yang mengelilingi sebagian sisi kompleks masjid. Keseluruhan unsur ini menunjukkan bagaimana Masjid Mataram memadukan fungsi ibadah dengan karakter arsitektur Jawa era Mataram Islam.',
          ],
        },
      ],
    },
{
      id: 'pasarean-hastana-kitha-ageng',
      title: 'Pasarean Hastana Kitha Ageng: Ratusan Makam & Cikal Bakal Kerajaan Mataram Islam',
      category: 'Tokoh',
      readTime: '3 mnt baca',
      image: 'assets/images/tokoh-artikel.jpg',
      imageAlt: 'Kompleks Makam Raja-raja Mataram atau Pasarean Hastana Kitha Ageng di Kotagede',
      summary:
        'Dibangun pada 1589 oleh Panembahan Senopati, kompleks makam ini menyimpan sedikitnya 627 makam termasuk para perintis Kerajaan Mataram Islam.',
      routeOrder: null,
      relatedIds: ['alas-mentaok-ke-makam-raja', 'tradisi-nawu-sendang-seliran'],
      didYouKnow:
        'Menurut salah satu abdi dalem, terdapat sedikitnya 627 makam yang tercatat di dalam kompleks Pasarean Hastana Kitha Ageng—dan masih banyak lagi yang tidak tercatat.',
      sections: [
        {
          heading: 'Dikelola Dua Keraton Besar',
          paragraphs: [
            'Kotagede menyimpan harta karun budaya yang tak ternilai, salah satunya adalah Makam Raja-raja Mataram atau biasa disebut Pasarean Hastana Kitha Ageng. Kompleks ini dibangun oleh Panembahan Senopati pada tahun 1589 dan selesai pada 1606, tepat di sebelah barat Masjid Agung Kotagede.',
            'Hingga kini, kawasan yang berada di Dusun Sayangan, Jagalan, Banguntapan, Bantul, Yogyakarta ini dikelola bersama oleh Kasultanan Yogyakarta dan Kasunanan Surakarta.',
          ],
        },
        {
          heading: 'Dari Kadipaten Pajang ke Kerajaan Mataram Islam',
          paragraphs: [
            'Panembahan Senopati atau Danang Sutawijaya adalah putra dari Ki Ageng Pemanahan. Atas jasanya membantu Sultan Hadiwijaya (Jaka Tingkir) meredam pemberontakan Arya Penangsang, Ki Ageng Pemanahan mendapat hadiah berupa Alas Mentaok sebagai tanah perdikan.',
            'Pada masa Ki Ageng Pemanahan, wilayah ini masih berupa kadipaten di bawah Kerajaan Pajang. Setelah beliau wafat, Sutawijaya diberi hak oleh Pangeran Benowo untuk melepaskan diri dari Pajang, lalu mendirikan Kerajaan Mataram Islam.',
          ],
        },
        {
          heading: 'Tokoh Penting yang Dimakamkan di Sini',
          paragraphs: [
            'Kompleks makam ini dikelilingi tembok batu bata yang sisi timurnya menyatu dengan tembok Masjid Agung Kotagede, dengan pintu masuk di bagian selatan halaman masjid. Di dalamnya bersemayam sekitar 627 makam yang tercatat.',
            'Sejumlah tokoh penting yang dimakamkan di sini antara lain Ki Ageng Pemanahan (perintis wangsa Mataram), Nyai Ageng Nis (nenek Panembahan Senopati), Kanjeng Panembahan Senopati, Prabu Hanyokrowati, Panembahan Joyoprono, hingga Sultan Hadiwijaya atau Jaka Tingkir.',
          ],
        },
      ],
    },
    {
      id: 'tradisi-nawu-sendang-seliran',
      title: 'Tradisi Nawu Sendang Seliran: Makna Simbolik di Balik Pembersihan Air Suci',
      category: 'Sendang Seliran',
      readTime: '4 mnt baca',
      image: 'assets/images/sendang-artikel.jpeg',
      imageAlt: 'Kolam mata air Sendang Seliran dengan dinding bata merah dan air jernih',
      summary:
        'Bukan sekadar festival tahunan, tradisi Nawu Sendang Seliran menyimpan makna mendalam tentang kesucian, rasa syukur, dan penghormatan kepada Panembahan Senopati.',
      routeOrder: 3,
      relatedIds: ['masjid-gedhe-mataram-1640', 'alas-mentaok-ke-makam-raja'],
      didYouKnow:
        'Dalam tradisi Nawu Sendang Seliran, benda-benda seperti siwur, jodhang, dan gunungan bukan sekadar properti upacara, melainkan simbol budaya yang sarat nilai mitos dan sejarah Mataram Islam.',
      sections: [
        {
          heading: 'Lebih dari Sekadar Perayaan Budaya',
          paragraphs: [
            'Setiap tahun, masyarakat di lingkungan Makam Raja-Raja Mataram, Kotagede, menggelar tradisi Nawu Sendang Seliran—sebuah warisan Kerajaan Mataram Islam berupa ritual membersihkan air di dalam sendang.',
            'Sayangnya, banyak orang masih menganggap tradisi ini hanya sebagai festival perayaan budaya biasa. Padahal, secara filosofis tradisi ini mengandung makna mendalam tentang kebersihan dan kesucian yang wajib dijaga oleh setiap manusia, sekaligus bentuk penghormatan kepada Panembahan Senopati dan keluarga kerajaan yang telah membuat sendang tersebut.',
          ],
        },
        {
          heading: 'Lima Bentuk Simbolik dalam Tradisi',
          paragraphs: [
            'Di balik prosesinya, terdapat lima unsur simbolik yang saling berkaitan: mitos, bahasa, seni, sejarah, dan ilmu pengetahuan. Unsur mitos tercermin dari cara masyarakat memaknai benda-benda seperti siwur, jodhang, gunungan, dan air sendang itu sendiri.',
            'Sementara itu, bahasa berperan penting dalam mengungkapkan nilai-nilai tradisi tersebut, sedangkan unsur seni yang tampak pada busana dan aksesori para peserta menjadi sarana mempererat kebersamaan warga Kotagede dalam merawat kebudayaan.',
          ],
        },
        {
          heading: 'Rasa Syukur dan Penghormatan pada Sejarah',
          paragraphs: [
            'Secara keseluruhan, seluruh simbol dalam Nawu Sendang Seliran berpijak pada tiga fungsi utama: sebagai ungkapan rasa syukur kepada Sang Pencipta, penghormatan kepada sejarah kepemimpinan Panembahan Senopati, serta upaya pelestarian kebudayaan Jawa agar tetap hidup di tengah masyarakat Kotagede.',
          ],
        },
      ],
    },
    {
      id: 'alas-mentaok-ke-makam-raja',
      title: 'Dari Alas Mentaok ke Makam Raja: Awal Mula Berdirinya Mataram di Kotagede',
      category: 'Makam Raja',
      readTime: '3 mnt baca',
      image: 'assets/images/makam-artikel.jpg',
      imageAlt: 'Pelataran teduh kompleks Makam Raja-Raja Mataram Kotagede dengan pintu kayu ukir',
      summary:
        'Bermula dari hadiah tanah perdikan berupa hutan belantara bernama Alas Mentaok, bekas kediaman Ki Ageng Pemanahan ini kini menjadi Kompleks Makam Raja Mataram Kotagede.',
      routeOrder: 4,
      relatedIds: ['pasarean-hastana-kitha-ageng', 'arsitektur-masjid-gedhe-mataram'],
      didYouKnow:
        'Lokasi tempat Ki Ageng Pemanahan dan keluarganya pertama kali membangun rumah di sebelah selatan pohon beringin Sunan Kalijaga kini berada tepat di dalam Kompleks Makam Raja Mataram Kotagede.',
      sections: [
        {
          heading: 'Hadiah Tanah Perdikan: Alas Mentaok',
          paragraphs: [
            'Mataram bermula dari tanah perdikan yang diberikan kepada Ki Ageng Pemanahan (putra Ki Ageng Enis, cucu Ki Ageng Sela) oleh Mas Karebet atau Jaka Tingkir, Sultan Kasultanan Pajang yang bergelar Sultan Hadiwijaya (1549–1582).',
            'Pemberian ini merupakan balas jasa karena Ki Ageng Pemanahan telah membantu Kasultanan Pajang menghadapi perlawanan Arya Penangsang dari Jipang. Saat diberikan, tanah perdikan tersebut masih berupa hutan belantara yang dikenal dengan nama Alas Mentaok.',
          ],
        },
        {
          heading: 'Membangun Rumah di Selatan Pohon Beringin',
          paragraphs: [
            'Ki Ageng Pemanahan berangkat menuju Alas Mentaok bersama Nyi Ageng Ngenis (orang tuanya), penasihatnya Ki Juru Mertani, putranya Danang Sutawijaya, serta dua menantunya yakni Raden Dadap Tulis dan Tumenggung Mayang.',
            'Mereka mencari pohon beringin yang sebelumnya telah ditanam oleh Sunan Kalijaga. Setelah ditemukan, dipilihlah tanah di sebelah selatan pohon tersebut untuk membangun rumah dan halaman keluarga. Selama kurang lebih tujuh tahun, Ki Ageng Pemanahan membangun Alas Mentaok hingga berkembang menjadi Mataram dengan Kotagede sebagai pusat kekuasaannya.',
          ],
        },
        {
          heading: 'Rumah Tinggal yang Menjadi Kompleks Makam',
          paragraphs: [
            'Rumah dan halaman yang dahulu ditempati Ki Ageng Pemanahan bersama keluarga dan kerabatnya itu, saat ini berada di dalam Kompleks Makam Raja Mataram Kotagede.',
            'Ketika Nyi Ageng Ngenis wafat, Ki Ageng Pemanahan menginginkan agar beliau dimakamkan di halaman rumah. Demikian pula sebelum wafat, Ki Ageng Pemanahan berpesan kepada putranya, Danang Sutawijaya, agar kelak dimakamkan di halaman rumah yang dahulu mereka tempati.',
          ],
        },
      ],
    },
    {
      id: 'hierarki-ruang-pasarean-agung',
      title: 'Gapura Paduraksa, Kelir, dan Pager: Hierarki Ruang di Pasarean Agung Kotagede',
      category: 'Arsitektur',
      readTime: '4 mnt baca',
      image: 'assets/images/bangunan-makam-artikel.jpg',
      imageAlt: 'Susunan bata merah dan gerbang Paduraksa di kompleks Pasarean Agung Kotagede',
      summary:
        'Bukan sekadar kumpulan nisan, kompleks makam raja Mataram memiliki struktur ruang dan hierarki kesakralan yang dibentuk melalui gapura, kelir, dan pagar.',
      routeOrder: null,
      relatedIds: ['arsitektur-masjid-gedhe-mataram', 'masjid-gedhe-mataram-1640'],
      didYouKnow:
        'Di belakang Gapura Paduraksa terdapat kelir (aling-aling) yang memaksa pengunjung berbelok sebelum masuk—secara simbolis bermakna upaya untuk meredam niat buruk.',
      sections: [
        {
          heading: 'Struktur dan Hierarki Pasarean Agung',
          paragraphs: [
            'Di bagian belakang yang terhubung langsung dengan kompleks masjid terdapat Kompleks Makam Raja-Raja Mataram, yang dikenal sebagai Pasarean Agung Kotagede. Di sinilah Panembahan Senopati, pendiri Kerajaan Mataram Islam, beserta keluarga dan tokoh kerajaan lainnya dimakamkan.',
            'Susunan ruang makam memiliki pola tertentu, baik secara horizontal maupun vertikal. Makam tidak dapat dipahami hanya sebagai kumpulan nisan, melainkan sebagai ruang yang memiliki struktur dan hierarki tersendiri melalui keberadaan gapura, kelir, dan pagar.',
          ],
        },
        {
          heading: 'Gapura Paduraksa dan Kelir',
          paragraphs: [
            'Gapura Paduraksa adalah gerbang beratap penutup dengan hiasan kala—ornamen wajah raksasa bermata melotot, bertaring, dan tanpa rahang bawah—yang serupa dengan ragam hias candi kuno Hindu-Buddha. Terbagi menjadi tiga bagian (kepala, badan, dan kaki), gapura ini membatasi ruang madya mandala (njobo njero) dengan area utama mandala (njero) yang lebih sakral.',
            'Tepat di belakang gapura terdapat kelir (aling-aling atau wrana), yakni dinding batu bata yang menutupi pandangan langsung ke ruang utama sehingga seseorang harus berbelok untuk melanjutkan langkah. Pola sirkulasi berbelok ini bermakna simbolik sebagai upaya "meredam niat buruk" sekaligus menggambarkan bahwa hati dan maksud seseorang tidak mudah ditebak.',
          ],
        },
        {
          heading: 'Pager: Batas Ruang dan Makna Material',
          paragraphs: [
            'Secara struktural, pager (pagar) dibedakan menjadi dua jenis: Pager Njero yang membatasi antarkawasan di dalam kompleks (mengatur ruang sakral dan profan), serta Pager Njobo sebagai batas terluar yang melindungi kesucian kawasan dari lingkungan luar.',
            'Berdasarkan materialnya, pagar batu putih yang mengelilingi area makam melambangkan kesucian dan keabadian. Sementara itu, pagar bata merah di sekitar masjid mencerminkan karakter komunal dan kesederhanaan yang sejalan dengan fungsi masjid sebagai pusat aktivitas keagamaan dan sosial masyarakat.',
          ],
        },
      ],
    },
    {
      id: 'masjid-gedhe-mataram-1640',
      title: 'Masjid Gedhe Mataram Kotagede: Jejak Gotong Royong & Toleransi Sejak 1640',
      category: 'Masjid Gede',
      readTime: '5 mnt baca',
      image: 'assets/images/mejid-artikel.jpg',
      imageAlt: 'Masjid Gedhe Mataram Kotagede dengan gapura paduraksa dan halaman berpohon beringin tua',
      summary:
        'Dibangun oleh Sultan Agung pada 1640 M bersama warga Hindu dan Buddha, masjid tertua di Yogyakarta ini menyimpan banyak cerita di balik setiap sudut bangunannya.',
      routeOrder: 2,
      relatedIds: ['arsitektur-masjid-gedhe-mataram', 'tradisi-nawu-sendang-seliran'],
      didYouKnow:
        'Tembok bata merah di sebelah kiri halaman masjid merupakan bangunan asli masa Sultan Agung yang direkatkan menggunakan air aren hingga membatu, membuatnya tetap kokoh selama ratusan tahun.',
      sections: [
        {
          heading: 'Jejak Awal dan Wringin Sepuh',
          paragraphs: [
            'Menjelajah Kotagede belum lengkap jika belum mengunjungi Masjid Gedhe Mataram. Berada di kompleks pemakaman raja-raja Mataram (Dusun Sayangan RT 04 Jagalan, Kecamatan Banguntapan, Bantul), masjid tertua di Yogyakarta ini dibangun oleh Sultan Agung pada tahun 1640 M.',
            'Menariknya, pembangunan masjid dilakukan secara bergotong royong bersama masyarakat sekitar yang kala itu umumnya masih memeluk agama Hindu dan Buddha. Sebelum memasuki kompleks masjid, kamu akan melewati gapura berbentuk paduraksa dengan tembok bertuliskan huruf L—sebuah simbol toleransi Sultan Agung terhadap warga yang ikut membangun masjid.',
            'Saat memasuki halaman, sebuah pohon beringin berusia ratusan tahun yang disebut Wringin Sepuh langsung menyambut. Konon, siapa saja yang bertapa di bawahnya hingga mendapati dua lembar daun jatuh dengan posisi satu menelungkup dan satu terlentang, keinginannya akan terkabul.',
          ],
        },
        {
          heading: 'Dua Tahap Pembangunan yang Berbeda',
          paragraphs: [
            'Di bagian depan kompleks masjid terdapat sebuah prasasti berbentuk bujur sangkar berhiaskan lambang Kasunanan Surakarta. Prasasti ini mencatat bahwa pembangunan masjid dilakukan dalam dua tahap.',
            'Tahap pertama dilakukan pada masa Sultan Agung dengan membangun inti masjid berukuran kecil yang disebut Langgar, menggunakan tiang berbahan kayu. Tahap kedua dilanjutkan oleh Raja Kasunanan Surakarta, Pakubuwono X, yang dapat dikenali dari penggunaan tiang berbahan besi.',
          ],
        },
        {
          heading: 'Bedug Nyai Pringgit, Mimbar Palembang, dan Parit Ikonik',
          paragraphs: [
            'Secara keseluruhan, bangunan masjid berbentuk limasan yang terbagi menjadi ruang inti dan serambi. Di sini terdapat bedug tua hadiah dari Nyai Pringgit yang hingga sekarang masih digunakan sebagai penanda masuk waktu salat. Di dalam masjid, tersimpan pula mimbar kayu ukir hadiah dari Sultan Palembang kepada Sultan Agung, meski kini sudah tidak lagi digunakan untuk berkhotbah.',
            'Di sekeliling inti masjid terdapat parit yang dulunya berfungsi sebagai saluran drainase air wudu di sisi utara. Kini warga memperbaiki parit tersebut dengan memasang porselen di dasarnya untuk memelihara ikan, lengkap dengan jembatan kayu kecil bagi jemaah yang hendak beribadah.',
          ],
        },
        {
          heading: 'Tembok Bata Merah dan Cara Menuju Lokasi',
          paragraphs: [
            'Jika berjalan mengitari masjid, kamu akan menemukan perbedaan pada tembok di sebelah kiri halaman. Tembok batu bata merah dengan batu marmer beraksara Jawa itu merupakan bangunan asli masa Sultan Agung yang menggunakan air aren sebagai perekat alami sehingga sangat kuat.',
            'Untuk mencapai Masjid Gedhe Mataram Kotagede, kamu bisa mengambil jalan di sebelah barat Pasar Kotagede, lalu lurus menyusuri Jalan Watu Gilang ke arah selatan hingga menemukan papan nama Masjid Agung Mataram Kotagede dan Makam Raja Mataram Kotagede.',
          ],
        },
      ],
    },
  ],
};

window.ARTICLES = window.KRTN_DATA.articles;
