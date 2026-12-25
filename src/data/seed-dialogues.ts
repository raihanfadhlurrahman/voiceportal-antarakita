import type { NewDialogueRow } from "@/db/schema";

/**
 * Kumpulan lengkap seluruh dialog & narasi Game Edukasi "Antara Kita".
 * Disusun dari:
 * - Dokumen/Storyline_Deskriptif.md (Scene 1 s.d. Scene 8)
 * - AntaraKita/Assets/Scripts/Scene1/Scene1DialogueSetup.cs & Scene2DialogueSetup.cs
 * - AntaraKita/Assets/Scripts/Parallax/CorridorStoryFlowController.cs
 * - Dokumen/StoryboardScript/storyboard_animasi_scene1.md s.d. scene7.md
 */
export const SEED_DIALOGUES: NewDialogueRow[] = [
  // =========================================================================
  // SCENE 0 — KORIDOR & TRANSISI UNITY
  // =========================================================================
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 1,
    sectionLabel: "Batin Koridor (Pagi — Ke Lapangan)",
    emotionDirection: "Ringan, mengingatkan diri sendiri saat mengecek pintu kelas",
    dialogueText: "Belum waktunya masuk kelas, ke Lapangan dulu yuk!",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 2,
    sectionLabel: "Batin Koridor (Pagi — Ruang Guru)",
    emotionDirection: "Santai, bergumam pelan",
    dialogueText: "Sepertinya belum ada perlu di ruang guru.",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 3,
    sectionLabel: "Batin Koridor (Pagi — Gerbang)",
    emotionDirection: "Santai, bergumam pelan",
    dialogueText: "Masih jam sekolah, belum waktunya pulang!",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 4,
    sectionLabel: "Batin Koridor (Usai Olahraga — Lapangan)",
    emotionDirection: "Mengajak diri sendiri bergegas ke kelas",
    dialogueText: "Olahraga sudah selesai, ayo masuk ke Kelas!",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 5,
    sectionLabel: "Batin Koridor (Usai Olahraga — Ruang Guru)",
    emotionDirection: "Tenang, bergumam pelan",
    dialogueText: "Belum ada perlu ke ruang guru sekarang.",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 6,
    sectionLabel: "Batin Koridor (Usai Olahraga — Gerbang)",
    emotionDirection: "Santai, mengingatkan diri sendiri",
    dialogueText: "Belum bel pulang nih, ayo masuk ke Kelas dulu!",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Narator",
    lineOrder: 7,
    sectionLabel: "Transisi Timeskip (Kelas ke Sore)",
    emotionDirection: "Tenang, hangat, tempo lambat sebagai transisi waktu",
    dialogueText:
      "Pelajaran berlangsung hingga sore, sampai akhirnya bel pulang berbunyi...",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 8,
    sectionLabel: "Batin Koridor (Sore — Kelas)",
    emotionDirection: "Lega, bersiap pulang",
    dialogueText: "Kelas sudah selesai, waktunya pulang lewat gerbang!",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 9,
    sectionLabel: "Batin Koridor (Sore — Lapangan)",
    emotionDirection: "Tenang, ingin segera pulang",
    dialogueText: "Sudah sore, waktunya pulang ke rumah.",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 10,
    sectionLabel: "Batin Koridor (Sore — Ruang Guru)",
    emotionDirection: "Pelan, agak lelah",
    dialogueText: "Ruang guru sudah sepi, ayo pulang.",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 11,
    sectionLabel: "Batin Koridor (Pagi Hari Berikutnya — Lapangan)",
    emotionDirection: "Tenang, bersiap masuk kelas",
    dialogueText: "Pagi ini ada pelajaran IPS di kelas.",
  },
  {
    sceneNumber: 0,
    sceneTitle: "Koridor & Transisi",
    characterName: "Dito",
    lineOrder: 12,
    sectionLabel: "Batin Koridor (Pagi Hari Berikutnya — Gerbang)",
    emotionDirection: "Segar, baru tiba di sekolah",
    dialogueText: "Baru saja tiba di sekolah, ayo masuk ke kelas!",
  },

  // =========================================================================
  // SCENE 1 — LAPANGAN OLAHRAGA
  // =========================================================================
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 1,
    sectionLabel: "Narasi Pembuka (Naskah Lengkap)",
    emotionDirection: "Cerah, mengalir, artikulasi jelas untuk membangun suasana",
    dialogueText:
      "Hari ini jam pelajaran olahraga untuk kelas 5. Semua siswa-siswi telah berkumpul di lapangan berseragam olahraga. Siswa laki-laki bermain sepak bola, sementara siswi perempuan menonton dari tepi garis lapangan di bawah pohon yang teduh.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 2,
    sectionLabel: "Narasi Pembuka",
    emotionDirection: "Informatif, hangat",
    dialogueText:
      "Kamu, Dito, berada dalam satu tim bersama Raka melawan tim Fajar, dengan Budi yang menjaga gawang lawan.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 3,
    sectionLabel: "Narasi Pembuka (Aksi Pertandingan)",
    emotionDirection: "Tempo meningkat lalu mendadak tegang saat Raka terpeleset",
    dialogueText:
      "Pertandingan berlangsung sengit menjelang menit-menit akhir. Raka berlari kencang mengejar umpan terobosan. Ini kesempatan emas bagi Raka untuk mencetak gol ke gawang Budi dan membawa tim kalian menang. Tapi... saat hendak menendang, kaki Raka terpeleset rumput. Bola melambung liar jauh ke luar garis lapangan. Peluit panjang wasit berbunyi. Tim kamu kalah.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 4,
    sectionLabel: "Narasi Pembuka (Transisi Tawa)",
    emotionDirection: "Singkat, menegaskan perubahan suasana",
    dialogueText: "Suara tawa langsung meledak dari lapangan dan tepi garis.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Fajar",
    lineOrder: 5,
    sectionLabel: "Dialog Inti",
    emotionDirection: "Tertawa lepas sambil berkacak pinggang, nada mengejek",
    dialogueText: "Aduh, Raka! Kamu nendang apa sih? Angin?!",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Budi",
    lineOrder: 6,
    sectionLabel: "Dialog Inti",
    emotionDirection: "Berdiri di depan gawang sambil tertawa terbahak-bahak",
    dialogueText:
      "Hahaha! Untung melambung ke langit! Makanya olahraga dong, Ka!",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Mawar",
    lineOrder: 7,
    sectionLabel: "Dialog Inti",
    emotionDirection: "Menonton dari tepi lapangan, tertawa geli/centil",
    dialogueText:
      "Hahaha, ya ampun, padahal gawangnya segede itu, kok gak bisa gitu doang!",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 8,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Pelan, empatik, menggambarkan rasa malu Raka",
    dialogueText:
      "Raka menunduk di atas rumput. Mukanya merah padam menahan malu, dia tidak menjawab.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Fajar",
    lineOrder: 9,
    sectionLabel: "Dialog Inti (Ejekan Nama Orang Tua)",
    emotionDirection: "Makin memancing sambil menunjuk Raka, nada sombong dan mengejek",
    dialogueText:
      "Hendro, Hendro! Lemes banget tendangannya, nurun dari bapaknya ya? Hahaha!",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 10,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Serius, menggambarkan tekanan kelompok",
    dialogueText:
      "Beberapa anak di sekitar lapangan dan penonton di pinggir garis ikut tertawa terbahak-bahak mendengar celetukan nama orang tua itu.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Fajar",
    lineOrder: 11,
    sectionLabel: "Dialog Inti",
    emotionDirection: "Menepuk dada dengan sombong dan meremehkan",
    dialogueText: "Untung aja tim gue tadi nggak ada si Hendro ini.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Dito",
    lineOrder: 12,
    sectionLabel: "Batin Dito (Titik Pilihan)",
    emotionDirection: "Serius, bimbang, reflektif sebelum memilih",
    dialogueText:
      "Kamu berdiri tidak jauh dari sana di tengah lapangan. Sebagai teman satu timnya, kamu melihat semuanya. Apa yang kamu lakukan?",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Dito",
    lineOrder: 13,
    sectionLabel: "Pilihan A (Membela Asertif)",
    emotionDirection: "Tegas, tenang, membela tanpa berteriak atau kasar",
    dialogueText:
      "Udah, Jar. Nggak usah bawa-bawa nama orang tua gitu. Semua orang juga bisa kepleset.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Fajar",
    lineOrder: 14,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Menghentikan tawa sebentar, melirik kikuk dan defensif",
    dialogueText: "Eh, santai dong, Dit. Kan bercanda doang.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 15,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Tenang, sedikit lega",
    dialogueText:
      "Fajar tidak melanjutkan ejekannya. Raka perlahan mengangkat kepalanya, melirik kamu dengan tatapan lega.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Dito",
    lineOrder: 16,
    sectionLabel: "Pilihan B (Mengalihkan Situasi)",
    emotionDirection: "Ceria, lantang, berusaha mencairkan dan mengalihkan perhatian",
    dialogueText: "Eh, siapa yang mau main lagi? Masih ada waktu nih!",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 17,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Netral cenderung lega",
    dialogueText:
      "Beberapa siswa teralihkan dan mulai bergerak lagi. Celetukan Fajar terhenti karena perhatian kerumunan teralihkan. Raka masih menunduk di pinggir garis, tapi kerumunan yang mengejek mulai bubar.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Dito",
    lineOrder: 18,
    sectionLabel: "Batin Dito — Pilihan C (Diam)",
    emotionDirection: "Pelan, ragu, serba salah",
    dialogueText:
      "Aku memilih diam di tempat, berpura-pura melihat ke arah lain.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 19,
    sectionLabel: "Respons Pilihan C",
    emotionDirection: "Muram, menyentuh empati",
    dialogueText:
      "Ejekan nama orang tua itu berlanjut beberapa detik lagi, ditimpali tawa siswa lain. Raka yang semakin tersudut berjalan pelan ke tepi lapangan dan duduk sendirian. Tidak ada yang menghampirinya.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Dito",
    lineOrder: 20,
    sectionLabel: "Batin Dito — Pilihan D (Ikut Tertawa)",
    emotionDirection: "Agak canggung tapi ikut larut dalam tawa kelompok",
    dialogueText: "Aku ikut tersenyum dan tertawa kecil bersama yang lain.",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Fajar",
    lineOrder: 21,
    sectionLabel: "Respons Pilihan D",
    emotionDirection: "Semakin bersemangat, puas merasa didukung",
    dialogueText:
      "Nah, Dito juga setuju kan! Emang beneran lemes kayak si Hendro!",
  },
  {
    sceneNumber: 1,
    sceneTitle: "Lapangan Olahraga",
    characterName: "Narator",
    lineOrder: 22,
    sectionLabel: "Respons Pilihan D",
    emotionDirection: "Pelan, sedih, menyorot luka Raka",
    dialogueText:
      "Raka menunduk lebih dalam, menahan air mata yang mulai menggenang.",
  },

  // =========================================================================
  // SCENE 2 — GRUP CHAT KELAS (CYBERBULLYING)
  // =========================================================================
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 1,
    sectionLabel: "Narasi Pembuka",
    emotionDirection: "Tenang, suasana malam hari yang sunyi",
    dialogueText:
      "Malam hari setelah pulang sekolah. Kamu duduk santai sambil memegang HP.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 2,
    sectionLabel: "Narasi Pembuka",
    emotionDirection: "Agak kaget/antusias saat notifikasi masuk bertubi-tubi",
    dialogueText:
      "Tiba-tiba HP-mu bergetar! Grup chat Kelas 5A mendadak ramai dengan notifikasi bertumpuk.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 3,
    sectionLabel: "Narasi Pembuka",
    emotionDirection: "Menjelaskan isi chat dengan jelas",
    dialogueText:
      "Kamu buka. Fajar mengirim video pendek — rekaman saat Raka terpeleset tadi siang. Mawar, Budi, dan teman lain langsung membalas dengan tawa.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Fajar",
    lineOrder: 4,
    sectionLabel: "Layar Chat (Teks Pesan)",
    emotionDirection: "Nada iseng, tertawa puas sambil mengetik chat",
    dialogueText: "Wkwkwk, jangan lupa ini highlight olahraga hari ini.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Mawar",
    lineOrder: 5,
    sectionLabel: "Layar Chat (Teks Pesan)",
    emotionDirection: "Terkikik geli menimpali",
    dialogueText: "Wkwk ampun deh.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Budi",
    lineOrder: 6,
    sectionLabel: "Layar Chat (Teks Pesan)",
    emotionDirection: "Tertawa mengompori",
    dialogueText: "Hahaha ntar jadi viral nih.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 7,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Pelan, menyorot kesendirian Raka",
    dialogueText:
      "Kamu melihat nama Raka di daftar anggota grup yang sudah membaca pesan itu... tapi dia hanya diam.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Dito",
    lineOrder: 8,
    sectionLabel: "Batin Dito (Titik Pilihan)",
    emotionDirection: "Gelisah, berpikir serius menatap layar HP",
    dialogueText:
      "Raka pasti melihat semua ejekan ini malam ini. Apa yang harus aku lakukan?",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Dito",
    lineOrder: 9,
    sectionLabel: "Pilihan A (Membela di Chat)",
    emotionDirection: "Tegas, sopan, mantap menegur di grup",
    dialogueText: "Jar, hapus videonya ya. Raka juga ada di sini. Nggak enak.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Fajar",
    lineOrder: 10,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Defensif, menganggap remeh",
    dialogueText: "Ih, lebay. Bercanda doang.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Mawar",
    lineOrder: 11,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Agak malu, mengalah pelan",
    dialogueText: "Iya deh sorry.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 12,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Tenang, suasana mereda",
    dialogueText:
      "Chat seketika sepi sebentar. Video tidak dihapus, tapi tidak ada yang mengirim emoji ejekan lagi dan suasana grup mereda.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Dito",
    lineOrder: 13,
    sectionLabel: "Batin Dito — Pilihan B (Lapor Orang Tua)",
    emotionDirection: "Serius, mencari langkah aman",
    dialogueText:
      "Aku menyimpan screenshot chat ini lalu menceritakannya kepada orang tuaku malam itu.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 14,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Tenang, memberi harapan",
    dialogueText:
      "Orang tuamu menyarankan untuk bilang ke guru besok. Raka belum tahu kamu melakukan ini, tapi besok situasinya mungkin berbeda.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Dito",
    lineOrder: 15,
    sectionLabel: "Batin Dito — Pilihan C (Diam / Tutup HP)",
    emotionDirection: "Enggan terlibat, pelan",
    dialogueText:
      "Aku menutup HP-ku dan memilih tidak membalas apa-apa di grup.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 16,
    sectionLabel: "Respons Pilihan C",
    emotionDirection: "Sepi, sedikit muram",
    dialogueText:
      "Grup terus ramai sampai hampir jam 9 malam. Kamu tidak tahu apa yang dirasakan Raka malam itu. Kamu hanya menaruh HP dan tidur.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Dito",
    lineOrder: 17,
    sectionLabel: "Batin Dito — Pilihan D (Ikut Kirim Emoji)",
    emotionDirection: "Santai tanpa berpikir panjang, agak tertawa",
    dialogueText: "Aku ikut mengirim emoji tertawa tanpa berpikir panjang.",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Fajar",
    lineOrder: 18,
    sectionLabel: "Respons Pilihan D",
    emotionDirection: "Antusias, merasa menang",
    dialogueText: "Nah, Dito juga ketawa!",
  },
  {
    sceneNumber: 2,
    sceneTitle: "Grup Chat Kelas",
    characterName: "Narator",
    lineOrder: 19,
    sectionLabel: "Respons Pilihan D",
    emotionDirection: "Pelan, menyorot kesepian Raka di balik layar",
    dialogueText:
      "Grup semakin ramai. Di pojok layar, kamu lihat tanda centang dua biru di pesan Raka yang tetap diam membisu.",
  },

  // =========================================================================
  // SCENE 3 — PEMBAGIAN KELOMPOK (EKSKLUSI SOSIAL)
  // =========================================================================
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 1,
    sectionLabel: "Narasi Pembuka",
    emotionDirection: "Cerah, suasana pagi di ruang kelas",
    dialogueText:
      "Pagi hari jam pelajaran IPS. Bu Rina berdiri di depan papan tulis kelas 5A membawa buku catatan absensi dan lembar tugas.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Bu Rina",
    lineOrder: 2,
    sectionLabel: "Dialog Pembuka",
    emotionDirection: "Ramah, jelas, berwibawa sebagai wali kelas",
    dialogueText:
      "Anak-anak, untuk tugas proyek IPS minggu ini, kalian akan bekerja dalam kelompok yang beranggotakan 4 orang. Nama-nama kelompok sudah Ibu susun secara merata di papan tulis ya. Silakan kalian berkumpul sesuai kelompok masing-masing.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 3,
    sectionLabel: "Narasi Pengantar",
    emotionDirection: "Mengalir, lalu berubah waspada saat Fajar mendekat",
    dialogueText:
      "Bu Rina menuliskan daftar kelompok di papan tulis. Suasana kelas mulai riuh saat murid-murid beranjak mencari teman sekelompoknya. Kamu resmi satu kelompok bersama Raka. Belum sempat kamu merapikan bukumu, Fajar mendadak melangkah menghampiri mejamu sambil tertawa mengejek.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Fajar",
    lineOrder: 4,
    sectionLabel: "Dialog Inti (Ejekan Akademik)",
    emotionDirection: "Tertawa meremehkan, lantang agar didengar sekitar",
    dialogueText:
      "Aduh, Dit! Apes banget kamu! Kalo kamu sekelompok sama Raka, nanti nilaimu ikut jelek loh! Hahaha!",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 5,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Menyorot rasa malu dan minder yang dirasakan Raka",
    dialogueText:
      "Mawar dan Budi yang sudah merapatkan meja kelompok mereka ikut menoleh dan tertawa geli menimpali celetukan Fajar. Di sudut meja seberang, Raka yang mendengar jelas ejekan itu langsung menundukkan kepalanya dalam-dalam. Wajahnya memerah menahan malu dan rasa bersalah, merasa dirinya adalah beban sial bagi kelompokmu.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Bu Rina",
    lineOrder: 6,
    sectionLabel: "Dialog Tengah",
    emotionDirection: "Tegas tapi hangat menertibkan kelas dari depan",
    dialogueText: "Ayo anak-anak, rapikan mejanya sekarang, jangan berisik ya!",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Fajar",
    lineOrder: 7,
    sectionLabel: "Dialog Inti (Ancaman Pengucilan)",
    emotionDirection: "Berbisik menekan dengan senyum sinis, mengancam halus",
    dialogueText:
      "Lagian ngapain sih mau sekelompok sama dia? Mending kamu minta tukar kelompok gih ke Bu Rina. Pokoknya... kalau kamu tetep mau sekelompok sama Raka, nanti kamu nggak bakalan kita temenin main lagi lho!",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 8,
    sectionLabel: "Narasi Titik Pilihan",
    emotionDirection: "Tegang, memberi jeda reflektif sebelum pemain memilih",
    dialogueText:
      "Budi mengangguk mengiyakan dari mejanya, sementara Mawar tersenyum sinis. Raka melirik sebentar ke arahmu dengan tatapan mata cemas dan serba salah, lalu cepat-cepat menatap lantai kelas, menunggu dengan takut bagaimana responmu. Apa yang kamu lakukan?",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Dito",
    lineOrder: 9,
    sectionLabel: "Pilihan A — Bagian 1 (Membantah Fajar)",
    emotionDirection: "Mantap, tegas, penuh percaya diri membela kelompok",
    dialogueText:
      "Nggak usah sok tahu, Jar. Nilai kita belum tentu jelek! Kan tugas kelompok, kalau dikerjain bareng-bareng pasti bisa dapet nilai bagus. Lagian ini udah dibagi Bu Rina.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Dito",
    lineOrder: 10,
    sectionLabel: "Pilihan A — Bagian 2 (Mengajak Raka)",
    emotionDirection: "Hangat, tersenyum ramah dan menyemangati Raka",
    dialogueText: "Ayo Ka, kita buktiin bareng-bareng. Kita mulai bagi tugasnya ya.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Fajar",
    lineOrder: 11,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Mendengus gengsi dan kesal sebelum pergi",
    dialogueText: "Ya udah kalau nggak mau dibilangin, jangan nyesel ya.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 12,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Hangat, mengharukan",
    dialogueText:
      "Fajar terdiam kaget mendengar ketegasanmu. Dia melirik Bu Rina lalu mendengus gengsi dan kembali ke mejanya. Raka perlahan mengangkat kepalanya, matanya berbinar haru dan senyum tulus mengembang di bibirnya. Dia membuka buku catatannya dengan semangat baru.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Dito",
    lineOrder: 13,
    sectionLabel: "Pilihan B (Mendukung Personal)",
    emotionDirection: "Lembut, ramah, menenangkan perasaan Raka",
    dialogueText:
      "Nggak usah didengerin ya, Ka. Santai aja, kita kerjain bareng-bareng.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Raka",
    lineOrder: 14,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Pelan, sangat tersentuh dan tulus berterima kasih",
    dialogueText: "Iya, Dit... makasih banyak ya.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 15,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Tenang, hangat",
    dialogueText:
      "Fajar mendengus melihat kamu tidak menggubris ancamannya, lalu berbalik mengobrol dengan kelompoknya sendiri. Raka yang mendengar bisikan lembutmu tampak sangat tersentuh. Pundaknya yang semula bungkuk perlahan tegak. Suasana kelompok terasa aman.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 16,
    sectionLabel: "Respons Pilihan C (Diam Canggung)",
    emotionDirection: "Dingin, canggung",
    dialogueText:
      "Kamu diam membisu, tidak membantah Fajar tapi juga tidak membela Raka. Kamu menarik kursimu mendekat ke meja Raka dengan canggung dan enggan tanpa berbicara sepatah kata pun.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Fajar",
    lineOrder: 17,
    sectionLabel: "Respons Pilihan C",
    emotionDirection: "Tertawa puas, menyindir keras",
    dialogueText: "Tuh kan, Dito aja males sekelompok sama kamu.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 18,
    sectionLabel: "Respons Pilihan C",
    emotionDirection: "Pelan, kaku, sedih",
    dialogueText:
      "Fajar berlalu. Raka semakin menunduk lesu di mejanya, merasa dirinya adalah beban memalukan bagi Dito. Sepanjang jam pelajaran, suasana kelompok kaku dan dingin.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Dito",
    lineOrder: 19,
    sectionLabel: "Pilihan D — Bagian 1 (Mengeluh)",
    emotionDirection: "Mengeluh dan tertawa canggung mengikuti Fajar",
    dialogueText: "Aduh iya nih, kok bisa sih sekelompok sama Raka.",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Dito",
    lineOrder: 20,
    sectionLabel: "Pilihan D — Bagian 2 (Tambahan Storyboard)",
    emotionDirection: "Agak ragu mengangkat tangan bertanya ke guru",
    dialogueText: "Bu Rina, boleh tukar kelompok nggak, Bu?",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Bu Rina",
    lineOrder: 21,
    sectionLabel: "Respons Pilihan D",
    emotionDirection: "Tegas menegur dari depan kelas agar mendidik",
    dialogueText:
      "Dito, tidak boleh pilih-pilih teman! Belajar bekerja sama dengan siapa saja!",
  },
  {
    sceneNumber: 3,
    sceneTitle: "Pembagian Kelompok",
    characterName: "Narator",
    lineOrder: 22,
    sectionLabel: "Respons Pilihan D",
    emotionDirection: "Berat, penuh empati atas luka batin Raka",
    dialogueText:
      "Fajar, Mawar, dan Budi tertawa terbahak-bahak melihat reaksimu. Raka tertunduk hancur di kursinya, mencengkeram erat pensilnya menahan air mata yang mulai menetes karena secara terang-terangan ditolak dan dipermalukan di hadapan kelas.",
  },

  // =========================================================================
  // SCENE 4 — DAMPAK BERTAHAP (CUTSCENE NON-INTERAKTIF)
  // =========================================================================
  {
    sceneNumber: 4,
    sceneTitle: "Dampak Bertahap",
    characterName: "Narator",
    lineOrder: 1,
    sectionLabel: "Jalur Positif (AC + PC ≥ 2)",
    emotionDirection: "Tenang, membawa harapan dan perubahan positif",
    dialogueText:
      "Beberapa hari berlalu. Raka masih pendiam, tapi ada yang sedikit berbeda. Terkadang dia menjawab kalau kamu menyapanya. Waktu istirahat, dia tidak selalu sendirian.",
  },
  {
    sceneNumber: 4,
    sceneTitle: "Dampak Bertahap",
    characterName: "Narator",
    lineOrder: 2,
    sectionLabel: "Jalur Positif (AC + PC ≥ 2)",
    emotionDirection: "Kalem, observatif",
    dialogueText:
      "Fajar masih sesekali berkomentar, tapi tidak sepede biasanya — ada yang berbeda di kelas. Beberapa teman mulai tidak ikut-ikutan. Bu Rina memperhatikan. Beliau terlihat mengamati dinamika kelas dengan lebih seksama.",
  },
  {
    sceneNumber: 4,
    sceneTitle: "Dampak Bertahap",
    characterName: "Narator",
    lineOrder: 3,
    sectionLabel: "Jalur Negatif (PD + AD ≥ 2)",
    emotionDirection: "Pelan, muram, menggambarkan isolasi bertahap",
    dialogueText:
      "Beberapa hari berlalu. Raka semakin jarang berbicara. Waktu istirahat, dia selalu duduk sendirian di pojok kelas, membaca buku atau hanya menatap meja.",
  },
  {
    sceneNumber: 4,
    sceneTitle: "Dampak Bertahap",
    characterName: "Narator",
    lineOrder: 4,
    sectionLabel: "Jalur Negatif (PD + AD ≥ 2)",
    emotionDirection: "Serius, sunyi",
    dialogueText:
      "Pernah satu kali kamu melewatinya di koridor. Dia tidak mengangkat kepala. Bu Rina mencatat sesuatu di bukunya. Beliau tampaknya mulai memperhatikan.",
  },
  {
    sceneNumber: 4,
    sceneTitle: "Dampak Bertahap",
    characterName: "Dito",
    lineOrder: 5,
    sectionLabel: "Narasi Batin Universal",
    emotionDirection: "Monolog batin — pelan, reflektif, ada beban moral",
    dialogueText:
      "Aku melihat semuanya. Setiap hari. Aku tahu apa yang terjadi. Tapi apakah aku sudah melakukan sesuatu yang benar? Besok, semuanya mungkin akan memuncak.",
  },

  // =========================================================================
  // SCENE 5 — KLIMAKS (KANTIN SEKOLAH)
  // =========================================================================
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 1,
    sectionLabel: "Narasi Pembuka",
    emotionDirection: "Menggambarkan suasana kantin ramai yang mendadak tegang",
    dialogueText:
      "Jam istirahat. Kantin ramai. Kamu baru mengambil minuman saat kamu melihat Raka duduk sendirian di pojok. Dia membuka bekal dari rumah. Fajar datang bersama Mawar dan Budi. Mereka menarik kursi di dekat meja Raka dan duduk, padahal meja lain masih banyak yang kosong. Fajar mulai berbicara — cukup keras sehingga meja-meja di sekitarnya ikut mendengar.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Fajar",
    lineOrder: 2,
    sectionLabel: "Dialog Inti",
    emotionDirection: "Suara lantang agar didengar meja sekitar, nada menyindir",
    dialogueText:
      "Eh Ka, tadi tugas kelompok kamu gimana hasilnya? Semoga nggak jelek-jelek amat ya.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 3,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Singkat, observatif",
    dialogueText: "Beberapa siswa di sekitar melirik. Ada yang ikut senyum.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Mawar",
    lineOrder: 4,
    sectionLabel: "Dialog Inti",
    emotionDirection: "Tertawa kecil menyindir",
    dialogueText: "Iya, kasian yang sekelompok sama kamu.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 5,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Tegang, menyorot tangan Raka yang menggenggam sendok erat",
    dialogueText:
      "Raka menunduk. Bekalnya sudah tidak dimakan. Tangannya menggenggam sendok dengan erat. Kamu berdiri tidak jauh. Semua orang di kantin bisa melihat. Apa yang kamu lakukan?",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Dito",
    lineOrder: 6,
    sectionLabel: "Batin Dito (Storyboard Frame 04)",
    emotionDirection: "Gelisah, suara batin tertahan di tengah keramaian",
    dialogueText:
      "Aku tidak bisa terus diam seperti ini... apa yang harus aku lakukan?",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Fajar",
    lineOrder: 7,
    sectionLabel: "Dialog Inti (Eskalasi)",
    emotionDirection: "Menekan langsung ke arah Raka",
    dialogueText: "Hei, aku ngomong sama kamu, Ka.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 8,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Singkat, tegang",
    dialogueText: "Raka tidak menjawab. Wajahnya semakin merah.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Budi",
    lineOrder: 9,
    sectionLabel: "Dialog Inti",
    emotionDirection: "Mengejek dengan nada memprovokasi",
    dialogueText: "Wih, diem aja. Malu ya?",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 10,
    sectionLabel: "Narasi Tengah",
    emotionDirection: "Tegang menjelang titik keputusan",
    dialogueText: "Beberapa siswa di meja lain mulai melirik dan berbisik-bisik.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Dito",
    lineOrder: 11,
    sectionLabel: "Pilihan A (Tegur Asertif)",
    emotionDirection: "Tegas, berwibawa, tenang tapi lantang membela",
    dialogueText:
      "Fajar, cukup. Raka lagi makan. Kalau ada masalah, ngomongnya yang baik-baik.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Fajar",
    lineOrder: 12,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Kaget lalu gengsi dan kesal saat beranjak pergi",
    dialogueText: "Ih, lebay amat.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 13,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Tenang, penuh kelegaan",
    dialogueText:
      "Fajar menghentikan bicaranya. Suasana kantin tiba-tiba sepi. Tapi dia pergi bersama Mawar dan Budi. Raka mengangkat kepalanya, menatapmu. Matanya sedikit merah.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Dito",
    lineOrder: 14,
    sectionLabel: "Pilihan B (Evakuasi Korban)",
    emotionDirection: "Ramah, suportif, mengajak Raka dengan suara hangat",
    dialogueText: "Ka, ayo pindah meja sama aku.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Fajar",
    lineOrder: 15,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Menyeru heran sambil mencibir dari kejauhan",
    dialogueText: "Loh, kabur?",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 16,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Tenang, aman",
    dialogueText:
      "Raka berdiri dan mengikutimu dengan cepat, membawa bekalnya. Kalian sudah menjauh. Raka duduk di mejamu. Dia tidak berkata apa-apa, tapi sedikit lebih tenang.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 17,
    sectionLabel: "Respons Pilihan C (Cari Guru)",
    emotionDirection: "Cepat, serius, lalu mereda penuh harapan",
    dialogueText:
      "Kamu berbalik dan berjalan ke ruang guru. Kamu ceritakan apa yang terjadi ke Bu Rina. Beberapa menit kemudian Bu Rina datang ke kantin. Situasinya sudah agak mereda karena waktu istirahat hampir habis, tapi Bu Rina melihat Raka masih sendirian dan menghampirinya. Besok ada perubahan.",
  },
  {
    sceneNumber: 5,
    sceneTitle: "Klimaks (Kantin)",
    characterName: "Narator",
    lineOrder: 18,
    sectionLabel: "Respons Pilihan D (Diam di Tempat)",
    emotionDirection: "Muram, berat, menggambarkan penyesalan",
    dialogueText:
      "Kamu tetap berdiri di tempatmu. Kamu menatap Fajar, tapi tidak bergerak dan tidak berkata apa-apa. Fajar semakin berani. Ejekannya berlanjut beberapa menit. Akhirnya bel berbunyi dan situasi mereda sendiri. Raka mengemasi bekalnya yang hampir tidak dimakan dan pergi duluan. Kamu tetap berdiri di tempatmu.",
  },

  // =========================================================================
  // SCENE 6 — CLOSURE (KELAS & LORONG SORE)
  // =========================================================================
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Narator",
    lineOrder: 1,
    sectionLabel: "Narasi Pembuka",
    emotionDirection: "Sunyi, melankolis, suasana kelas sore sepulang sekolah",
    dialogueText:
      "Bel pulang sudah berbunyi. Hampir semua siswa sudah pergi. Kamu mengambil tas, tapi ketika menoleh, kamu melihat Raka masih duduk sendirian. Dia tidak bergerak. Hanya menatap mejanya. Kamu berhenti. Tiba-tiba kamu mengingat semua yang terjadi — lapangan olahraga, grup chat, pembagian kelompok, kantin hari ini.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Dito",
    lineOrder: 2,
    sectionLabel: "Narasi Batin Dito",
    emotionDirection: "Monolog batin — pelan, penuh perenungan moral",
    dialogueText:
      "Selama ini, aku melihat semuanya. Aku tahu apa yang terjadi pada Raka. Tapi apa yang sudah aku lakukan? Apakah itu cukup? Atau aku bisa melakukan lebih?",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Narator",
    lineOrder: 3,
    sectionLabel: "Narasi Titik Pilihan",
    emotionDirection: "Pelan, memberi urgensi halus",
    dialogueText:
      "Raka akhirnya bergerak — dia hendak berdiri dan pergi. Kamu punya satu kesempatan sekarang. Apa yang kamu lakukan?",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Dito",
    lineOrder: 4,
    sectionLabel: "Pilihan A — Panggil (Storyboard Frame 04A)",
    emotionDirection: "Tertahan, tulus memanggil dari lorong",
    dialogueText: "Raka, tunggu!",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Dito",
    lineOrder: 5,
    sectionLabel: "Pilihan A (Meminta Maaf)",
    emotionDirection: "Rendah hati, tulus, sedikit bergetar karena menyesal",
    dialogueText:
      "Ka... maaf ya. Aku harusnya lebih banyak ngomong dari tadi-tadi.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Raka",
    lineOrder: 6,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Pelan, lega, tulus memaafkan",
    dialogueText: "Iya, Dit... nggak apa-apa kok.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Narator",
    lineOrder: 7,
    sectionLabel: "Respons Pilihan A",
    emotionDirection: "Hangat, penuh kelegaan",
    dialogueText:
      "Raka berhenti. Dia menatapmu sebentar — ada kebingungan di wajahnya, tapi juga ada sesuatu yang lain. Tapi dia tidak langsung pergi. Kalian berbicara sebentar.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Dito",
    lineOrder: 8,
    sectionLabel: "Pilihan B (Ajak Bergabung)",
    emotionDirection: "Hangat, bersahabat, tulus mengajak berteman",
    dialogueText:
      "Ka, besok istirahat bareng aku ya. Ayo duduk sama kita-kita.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Raka",
    lineOrder: 9,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Agak ragu pelan namun penuh harap",
    dialogueText: "Beneran?",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Dito",
    lineOrder: 10,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Mantap, tersenyum meyakinkan",
    dialogueText: "Beneran.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Narator",
    lineOrder: 11,
    sectionLabel: "Respons Pilihan B",
    emotionDirection: "Hangat, menyentuh hati",
    dialogueText:
      "Raka terlihat ragu sedetik. Lalu dia mengangguk pelan. Dia tersenyum tipis — mungkin senyum pertamanya yang terlihat dalam beberapa hari ini.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Narator",
    lineOrder: 12,
    sectionLabel: "Respons Pilihan C (Lapor Bu Rina)",
    emotionDirection: "Mantap, serius, menunjukkan keberanian",
    dialogueText:
      "Kamu tutup tas dan langsung ke ruang guru. Kamu ceritakan semuanya ke Bu Rina — dari Scene 1 sampai hari ini. Bu Rina mendengarkan dengan serius. Beliau berterima kasih karena kamu sudah berani bercerita.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Bu Rina",
    lineOrder: 13,
    sectionLabel: "Respons Pilihan C",
    emotionDirection: "Hangat, bangga, mengapresiasi keberanian Dito",
    dialogueText:
      "Kamu sudah melakukan hal yang tepat, Dito. Besok Ibu akan mengambil langkah.",
  },
  {
    sceneNumber: 6,
    sceneTitle: "Closure (Kelas)",
    characterName: "Narator",
    lineOrder: 14,
    sectionLabel: "Respons Pilihan D (Abaikan)",
    emotionDirection: "Sunyi, berat, penuh rasa bersalah",
    dialogueText:
      "Kamu mengalihkan pandangan. Kamu pura-pura sibuk mengatur tas dan akhirnya keluar duluan. Di luar, kamu berhenti sebentar. Entah kenapa ada sesuatu yang terasa berat di dadamu. Kamu tidak menoleh.",
  },

  // =========================================================================
  // SCENE 7 — INTERVENSI BU RINA (CUTSCENE BERCABANG)
  // =========================================================================
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Narator",
    lineOrder: 1,
    sectionLabel: "Versi Positif — Pembuka",
    emotionDirection: "Serius, tenang, suasana pagi di kelas",
    dialogueText: "Pagi hari. Bu Rina masuk dengan ekspresi serius.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Bu Rina",
    lineOrder: 2,
    sectionLabel: "Versi Positif — Naskah Induk",
    emotionDirection: "Teduh, berwibawa, tenang namun tegas",
    dialogueText:
      "Anak-anak, sebelum pelajaran dimulai, Ibu ingin bicara sebentar.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Narator",
    lineOrder: 3,
    sectionLabel: "Versi Positif — Naskah Induk",
    emotionDirection: "Netral, menekankan keheningan kelas",
    dialogueText:
      "Beliau berbicara tentang pentingnya saling menghargai. Tidak menyebut nama, tapi semua orang tahu tentang apa.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Bu Rina",
    lineOrder: 4,
    sectionLabel: "Versi Positif — Naskah Induk",
    emotionDirection: "Tegas mendidik, mengingatkan batas bercanda",
    dialogueText:
      "Ingat ya, bercanda itu ada batasnya. Jangan sampai bercanda pakai fisik—seperti dorong-dorongan, menyandung, atau memukul—karena meski niatnya bercanda, akibatnya bisa menyakiti dan berbahaya bagi teman.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Bu Rina",
    lineOrder: 5,
    sectionLabel: "Versi Positif — Naskah Induk",
    emotionDirection: "Hangat, bangga, menguatkan sikap saling menjaga",
    dialogueText:
      "Ibu bangga dengan siswa yang berani berkata benar. Dan Ibu ingin kita semua bisa saling menjaga satu sama lain di kelas ini.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Narator",
    lineOrder: 6,
    sectionLabel: "Versi Positif — Penutup",
    emotionDirection: "Hangat, melegakan",
    dialogueText:
      "Fajar menunduk. Mawar dan Budi diam. Raka duduk lebih tegak dari biasanya. Dia melirik ke arahmu sebentar.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Bu Rina",
    lineOrder: 7,
    sectionLabel: "Versi Positif — Alternatif Storyboard",
    emotionDirection: "Keibuan, teduh, berwibawa penuh empati",
    dialogueText:
      "Selamat pagi, anak-anak. Sebelum kita mulai pelajaran hari ini, Ibu ingin berbicara sebentar. Di kelas ini, kita bukan cuma berkumpul untuk belajar berhitung atau membaca buku. Kelas ini adalah rumah kedua kita. Tempat di mana setiap orang berhak merasa aman, nyaman, dan dihargai... tanpa perlu merasa takut diejek, ditertawakan, atau disisihkan.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Bu Rina",
    lineOrder: 8,
    sectionLabel: "Versi Positif — Alternatif Storyboard",
    emotionDirection: "Bangga dan mengapresiasi keberanian moral",
    dialogueText:
      "Ibu sangat bangga pada anak-anak yang memiliki keberanian moral—keberanian untuk berkata benar, kejujuran untuk mengakui kesalahan, dan kebaikan hati untuk merangkul temannya yang sedang kesepian. Mari kita mulai hari ini dengan saling menjaga satu sama lain. Buka buku tema kalian halaman empat puluh.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Narator",
    lineOrder: 9,
    sectionLabel: "Versi Netral — Pembuka",
    emotionDirection: "Singkat, formal",
    dialogueText:
      "Pagi hari. Bu Rina masuk dan memberikan pengumuman singkat.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Bu Rina",
    lineOrder: 10,
    sectionLabel: "Versi Netral — Naskah Induk",
    emotionDirection: "Tegas tapi netral, mengingatkan norma kelas",
    dialogueText:
      "Ibu mendengar ada ketidaknyamanan di antara beberapa anak. Ibu harap ini tidak perlu terjadi lagi. Tolong jaga ucapan dan hindari bercandaan fisik dalam bentuk apa pun—jangan sampai ada yang terluka. Saling menghargai itu penting.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Narator",
    lineOrder: 11,
    sectionLabel: "Versi Netral — Penutup",
    emotionDirection: "Sedikit canggung, menggantung",
    dialogueText:
      "Suasana kelas sedikit kikuk. Fajar tidak berkomentar. Raka menatap meja. Tidak banyak yang berubah hari ini, tapi setidaknya sudah disampaikan.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Narator",
    lineOrder: 12,
    sectionLabel: "Versi Negatif — Naskah Induk",
    emotionDirection: "Datar, dingin, menyisakan keprihatinan",
    dialogueText:
      "Pagi hari. Bu Rina masuk seperti biasa. Tidak ada yang berbeda. Pelajaran berjalan seperti biasa. Raka duduk di pojok. Fajar duduk di baris depan. Tidak ada yang berubah hari ini. Tapi ada satu hal: Bu Rina sempat menatap Raka lebih lama dari biasanya sebelum mulai menulis di papan tulis.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Bu Rina",
    lineOrder: 13,
    sectionLabel: "Versi Negatif — Alternatif Storyboard",
    emotionDirection: "Rutin biasa, tanpa teguran khusus",
    dialogueText:
      "Selamat pagi, anak-anak. Hari ini kita langsung masuk ke materi baru. Silakan keluarkan buku paket kalian halaman empat puluh.",
  },
  {
    sceneNumber: 7,
    sceneTitle: "Intervensi Bu Rina",
    characterName: "Dito",
    lineOrder: 14,
    sectionLabel: "Versi Negatif — Batin Storyboard",
    emotionDirection: "Monolog batin — berat, penuh rasa bersalah",
    dialogueText:
      "Hari berlalu seolah tidak ada apa-apa yang terjadi. Namun di balik keheningan ini, ada luka yang dibiarkan menganga... dan rasa bersalah yang terus membuntuti setiap langkahku.",
  },

  // =========================================================================
  // SCENE 8 — EPILOG & REPORT SUMMARY
  // =========================================================================
  {
    sceneNumber: 8,
    sceneTitle: "Epilog & Report",
    characterName: "Dito",
    lineOrder: 1,
    sectionLabel: "Monolog Akhir — Versi Terbaik (AC ≥ 3)",
    emotionDirection: "Monolog batin — tenang, jujur, matang, penuh kesadaran",
    dialogueText:
      "Sekarang aku mengerti. Bukan hanya soal membela atau diam. Tapi soal keberanian untuk jujur — jujur bahwa aku melihat sesuatu yang salah, dan aku punya pilihan untuk melakukan sesuatu. Raka tidak langsung berubah menjadi siswa yang paling ceria di kelas. Itu tidak realistis. Tapi dia sekarang tahu: ada seseorang yang melihatnya. Ada seseorang yang tidak diam. Dan ternyata, itu sudah cukup untuk memulai perubahan kecil.",
  },
  {
    sceneNumber: 8,
    sceneTitle: "Epilog & Report",
    characterName: "Dito",
    lineOrder: 2,
    sectionLabel: "Monolog Akhir — Versi Menengah (PC / Campuran)",
    emotionDirection: "Monolog batin — reflektif, bertekad menjadi lebih berani",
    dialogueText:
      "Aku tidak selalu melakukan hal yang benar. Tapi aku akhirnya menyadari satu hal: diam juga merupakan sebuah pilihan. Dan pilihan itu juga punya konsekuensi. Lain kali, aku ingin lebih berani. Bukan berani bertengkar — tapi berani berkata: 'Ini tidak benar, dan aku tidak akan pura-pura tidak melihat.'",
  },
  {
    sceneNumber: 8,
    sceneTitle: "Epilog & Report",
    characterName: "Dito",
    lineOrder: 3,
    sectionLabel: "Monolog Akhir — Versi Rendah (PD / AD)",
    emotionDirection: "Monolog batin — pelan, menyesal, ada niat berubah",
    dialogueText:
      "Aku mengira diam adalah cara paling aman. Tapi ternyata... diam pun adalah sebuah pilihan. Dan pilihan itu juga meninggalkan dampak. Mungkin besok, aku bisa mencoba berbeda.",
  },
  {
    sceneNumber: 8,
    sceneTitle: "Epilog & Report",
    characterName: "Narator",
    lineOrder: 4,
    sectionLabel: "Pesan Edukatif Penutup",
    emotionDirection: "Hangat, menginspirasi, artikulasi jelas sebagai penutup game",
    dialogueText:
      "Menjadi saksi yang ikut melihat bukan berarti kamu tidak punya pilihan. Justru, kamu punya lebih banyak pilihan dari yang kamu kira. Jaga batas bercanda, jauhi bercandaan fisik yang bisa melukai, dan berani berkata benar, membantu, atau mencari bantuan — itulah langkah nyata menghentikan perundungan.",
  },
];
