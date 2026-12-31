/**
 * ============================================================
 *   KONFIGURASI WEBSITE 1 BULAN PACARAN
 *   Edit bagian di bawah ini untuk mengganti nama, tanggal,
 *   foto, kata-kata romantis, dan surat cinta sesuai kisah kalian!
 * ============================================================
 */

const LOVE_CONFIG = {
  // Nama panggilan kalian
  myName: "Dudut",
  partnerName: "Sayangkuu",
  coupleTitle: "Dudut & Sayangkuu",

  // Tanggal jadian (Format: YYYY-MM-DDTHH:MM:SS)
  // Default diset 1 bulan sebelum hari ini (30 November 2026)
  startDate: "2026-11-30T19:00:00",
  dateDisplayText: "30 November 2026 — 30 Desember 2026",

  // Judul utama di halaman Beranda
  heroEyebrow: "Happy 1st Mensiversary",
  heroSubtitle:
    "Satu bulan penuh tawa, cerita hangat, dan ribuan alasan kenapa aku selalu jatuh cinta lagi padamu setiap hari.",

  // Foto utama di halaman Beranda
  spotlightPhoto: "images/foto-utama.jpg",
  spotlightCaption: "Bunga terindah tetap kalah indah dibanding senyummu.",
  spotlightQuote:
    "“Dari sekian banyak kebetulan di dunia ini, bertemu dan memilihmu adalah favoritku.”",

  // Lagu latar resmi via YouTube ("Coming Up Roses" - Harry Styles)
  // atau pakai file MP3 sendiri di audio/lagu.mp3 (isi customAudioFile).
  songLabel: "Coming Up Roses",
  youtubeVideoId: "M4qX5wzx-wY",
  customAudioFile: "",

  // Bagian-bagian Album di halaman Galeri Kita
  gallerySections: [
    {
      id: "bagian-1",
      badge: "Bagian 1",
      title: "Photobooth Kita",
      cover: "images/foto-berdua-2.jpg",
      coverPosition: "center 30%",
    },
    {
      id: "bagian-2",
      badge: "Bagian 2",
      title: "Ekspresi Lucu Berdua",
      cover: "images/foto-berdua-4.jpg",
      coverPosition: "center 35%",
    },
    {
      id: "bagian-3",
      badge: "Bagian 3",
      title: "Jalan & Cerita Kita",
      cover: "images/foto-berdua-6.jpg",
      coverPosition: "center 50%",
    },
    {
      id: "bagian-4",
      badge: "Bagian 4",
      title: "Spesial Untuk Bebe",
      cover: "images/foto-utama.jpg",
      coverPosition: "center 22%",
    },
  ],

  // Daftar foto untuk halaman Galeri Kita
  // Ganti file di folder images/ dengan foto kalian berdua!
  gallery: [
    {
      src: "images/foto-berdua-1.jpg",
      title: "Langkah Pertama Bersama",
      section: "bagian-1",
      rotate: "-2.5deg",
    },
    {
      src: "images/foto-berdua-2.jpg",
      title: "Sorot Merah Favoritku",
      section: "bagian-1",
      rotate: "2deg",
    },
    {
      src: "images/foto-berdua-10.jpg",
      title: "Tatapan Penuh Cinta",
      section: "bagian-1",
      rotate: "-1.9deg",
      position: "center 28%",
    },
    {
      src: "images/foto-berdua-4.jpg",
      title: "Seribu Ekspresi Lucu",
      section: "bagian-2",
      rotate: "2.6deg",
    },
    {
      src: "images/foto-berdua-5.jpg",
      title: "Dekat & Apa Adanya",
      section: "bagian-2",
      rotate: "-2deg",
    },
    {
      src: "images/foto-berdua-9.jpg",
      title: "Gaya Kacamata Lucu",
      section: "bagian-2",
      rotate: "2.3deg",
      position: "center 65%",
    },
    {
      src: "images/foto-berdua-6.jpg",
      title: "Gendong Di Hutan Pinus",
      section: "bagian-3",
      rotate: "-2.2deg",
      position: "center 52%",
    },
    {
      src: "images/foto-berdua-13.jpg",
      title: "Selfie Berdua",
      section: "bagian-3",
      rotate: "-1.6deg",
      position: "50% 12%",
    },
    {
      src: "images/foto-berdua-11.jpg",
      title: "Jari Menunjuk Bersama",
      section: "bagian-3",
      rotate: "1.7deg",
      position: "center 42%",
    },
    {
      src: "images/foto-bagian4-1.jpg",
      title: "Buket Bunga Untuk Bebe",
      section: "bagian-4",
      rotate: "-1.5deg",
      position: "center 45%",
    },
    {
      src: "images/foto-bagian4-2.jpg",
      title: "Mirror Selfie Berdua",
      section: "bagian-4",
      rotate: "2.1deg",
      position: "center 68%",
    },
    {
      src: "images/foto-utama.jpg",
      title: "Bunga & Senyummu",
      section: "bagian-4",
      rotate: "1.8deg",
      position: "center 22%",
    },
  ],

  // Isi Surat Cinta (halaman Surat Cinta)
  letter: {
    greeting: "Untuk Anabila Laila Zakyatunisa,",
    dateLine: "Dari Dudut, Untuk Bebe · 1 Bulan Pertama Kita",
    paragraphs: [
      "Hai Bebe sayang, perempuan tercantik di hidupku. Rasanya baru kemarin kita masih malu-malu saling menyapa dan mencari topik biar obrolannya tidak putus. Tanpa terasa, hari ini sudah genap satu bulan kita berjalan berdampingan, saling menemani, dan belajar memahami satu sama lain.",
      "Terima kasih ya Bebe, sudah hadir dengan segala kehangatan, kesabaran, dan tawamu yang selalu berhasil menyembuhkan hari-hari berat Dudut. Hal-hal sederhana seperti mendengar ceritamu, melihat senyummu, atau sekadar tahu Bebe ada di sampingku sudah menjadi kebahagiaan terbesar buat Dudut.",
      "Mungkin Dudut belum selalu sempurna, dan satu bulan ini baru langkah yang sangat kecil. Tapi satu hal yang paling Dudut yakini: Dudut selalu ingin berusaha menjadi rumah yang nyaman dan tempat pulang yang aman buat Bebe.",
      "Selamat 1 bulan pacaran, Bebe. Semoga masih ada bulan-bulan ke-2, ke-12, dan tahun-tahun berikutnya yang kita rayakan bersama dengan cinta yang makin tumbuh, makin hangat, dan makin kuat. Dudut sayang banget sama Bebe, hari ini dan seterusnya.",
    ],
    closing: "Dengan seluruh cinta dan peluk hangat untuk Bebe,",
    signature: "Dari Dudut ♥",
  },

  // Kartu flip "Alasan Aku Sayang Kamu"
  reasons: [
    {
      front: "Alasan #1",
      icon: "rose",
      title: "Senyummu",
      text: "Cara kamu tersenyum selalu berhasil bikin hari-hariku yang berantakan berubah jadi tenang dan penuh warna.",
    },
    {
      front: "Alasan #2",
      icon: "heart",
      title: "Perhatian Kecilmu",
      text: "Sekecil apa pun perhatian yang kamu beri tanpa diminta, semuanya selalu bikin hatiku hangat dan merasa disayang dengan tulus.",
    },
    {
      front: "Alasan #3",
      icon: "sparkle",
      title: "Suara & Ceritamu",
      text: "Aku tidak pernah bosan mendengarkan cerita random kamu, sekecil apa pun itu, karena semuanya terasa spesial.",
    },
    {
      front: "Alasan #4",
      icon: "letter",
      title: "Kehangatan Hatimu",
      text: "Kebaikan dan ketulusan hatimu adalah alasan kenapa jatuh cinta kepadamu terasa begitu mudah dan indah.",
    },
    {
      front: "Alasan #5",
      icon: "ribbon",
      title: "Tawamu",
      text: "Mendengar kamu tertawa lepas adalah melodi favoritku yang tidak akan pernah tergantikan oleh lagu apa pun.",
    },
    {
      front: "Alasan #6",
      icon: "infinity",
      title: "Dirimu Apa Adanya",
      text: "Kamu tidak perlu menjadi siapa-siapa untuk membuatku kagum. Cukup jadi dirimu sendiri, dan itu sudah lebih dari cukup.",
    },
  ],

  // Kutipan romantis yang berganti otomatis / tombol berikutnya
  quotes: [
    "“Aku mencintaimu bukan hanya karena siapa dirimu, tapi karena siapa diriku saat berada di sisimu.”",
    "“Kalau bunga mawar bisa bicara, mereka akan iri melihat betapa indahnya caramu membuatku jatuh cinta.”",
    "“Satu bulan terasa singkat, tapi rasa sayangku kepadamu terasa seperti sudah tumbuh sejak lama.”",
    "“Di antara ribuan bintang di malam hari, senyummu tetap menjadi cahaya paling hangat untukku.”",
    "“Aku tidak berjanji perjalanan kita selalu tanpa hujan, tapi aku berjanji akan selalu memayungimu.”",
    "“Kamu adalah doa baik yang diam-diam dikabulkan dengan cara paling manis.”",
  ],

  // Timeline 30 Hari Pertama
  timeline: [
    {
      badge: "Hari 1",
      title: "Resmi Menjadi Kita",
      desc: "Hari di mana detak jantung berdebar paling kencang, lalu berubah menjadi rasa syukur paling hangat.",
    },
    {
      badge: "Minggu 1",
      title: "Awal Cerita Panjang",
      desc: "Mulai terbiasa berbagi kabar setiap pagi dan malam, dan menunggu notif darimu jadi rutinitas favorit.",
    },
    {
      badge: "Minggu 2",
      title: "Makin Dekat & Nyaman",
      desc: "Tertawa bersama hal-hal receh, saling mengenal kebiasaan unik, dan merasa makin betah satu sama lain.",
    },
    {
      badge: "Minggu 3",
      title: "Rumah Paling Hangat",
      desc: "Menyadari bahwa tidak peduli seberapa lelahnya hari, berbicara denganmu selalu menyembuhkan.",
    },
    {
      badge: "1 Bulan",
      title: "Happy 1st Mensiversary!",
      desc: "Tiga puluh hari pertama yang penuh bunga, senyum, dan cinta. Mari terus menulis kisah ini bersama.",
    },
  ],

  // Harapan & Janji untuk bulan-bulan berikutnya
  promises: [
    "Selalu mendengarkan ceritamu dengan sabar dan sepenuh hati.",
    "Tetap merayakan hal-hal kecil dan tidak lupa membuatmu tersenyum.",
    "Saling menjaga komunikasi, kepercayaan, dan ruang tumbuh bersama.",
    "Membuat lebih banyak foto, kenangan manis, dan kencan seru berdua.",
    "Menjadi tempat pulang paling aman setiap kali harimu terasa berat.",
  ],

  // Kupon cinta manis yang muncul di Kejutan Akhir
  coupons: [
    { title: "Peluk Hangat Sepuasnya", note: "Berlaku kapan saja tanpa syarat" },
    { title: "Date Favorit", note: "Kamu yang pilih tempat & makanannya" },
    { title: "Ditemani Curhat Full", note: "Siap jadi pendengar setia 24/7" },
  ],
};
