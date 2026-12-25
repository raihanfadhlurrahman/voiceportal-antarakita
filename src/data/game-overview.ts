import type { CharacterName } from "@/types";

export interface CharacterProfile {
  name: CharacterName;
  slug: string;
  roleLabel: string;
  isPlayer?: boolean;
  accentColor: string;
  imagePath: string | null;
  shortBio: string;
  voiceProfile: string;
  toneBadge: string;
}

export function getCharacterAccentColor(characterName: string): string {
  const found = CHARACTER_PROFILES.find((c) => c.name === characterName);
  return found?.accentColor ?? "#D98C3D";
}

export function getCharacterBySlug(slug: string): CharacterProfile | undefined {
  return CHARACTER_PROFILES.find((c) => c.slug === slug);
}

export function getCharacterSlug(characterName: string): string {
  const found = CHARACTER_PROFILES.find((c) => c.name === characterName);
  return found?.slug ?? characterName.toLowerCase().replace(/\s+/g, "-");
}

export interface SceneOverview {
  sceneNumber: number;
  title: string;
  location: string;
  timeOfDay: string;
  imagePath: string;
  summary: string;
  whatHappens: string;
}

export const GAME_INFO = {
  title: "Antara Kita",
  subtitle: "Game Edukasi Anti-Bullying Berbasis Visual Novel 2D",
  heroImage: "/images/hero-classroom.png",
  targetAudience: "Siswa SD Kelas IV–VI (Usia 10–12 Tahun)",
  genre: "Narrative Interactive / Visual Novel",
  synopsis:
    "Cerita mengikuti perjalanan Dito, seorang siswa kelas 5 SD yang mendapati temannya, Raka, menjadi target perundungan bertubi-tubi oleh Fajar dan kelompoknya. Pemain menentukan apakah Dito hanya diam menonton, ikut-ikutan, menghibur korban, atau berani membela dan melapor.",
  castingGoal:
    "Portal ini dibuat untuk mengaudisi dan mengumpulkan rekaman suara (Voice Over) tiap tokoh dan narator untuk pengembangan Tugas Akhir / Skripsi.",
  recordingTips: [
    "Rekam di ruangan yang tenang agar suara latar (noise) minimal.",
    "Jaga jarak mikrofon yang konsisten di tiap klip dialog.",
    "Bisa upload file (.mp3, .wav, .m4a, .ogg, .webm, maks 15 MB) atau rekam langsung lewat tombol di browser.",
  ],
} as const;

export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    name: "Dito",
    slug: "dito",
    roleLabel: "Player / Tokoh Utama (Bystander)",
    isPlayer: true,
    accentColor: "#3B729F",
    imagePath: "/images/characters/dito.jpg",
    shortBio:
      "Siswa kelas 5 SD yang berada di tengah situasi perundungan terhadap Raka. Punya banyak dialog pilihan serta monolog batin yang mencerminkan dilema moral.",
    voiceProfile:
      "Suara anak laki-laki/remaja awal yang natural, hangat, jelas, dan ekspresif (bisa tegas saat membela maupun pelan saat monolog batin).",
    toneBadge: "Hangat • Bimbang • Asertif",
  },
  {
    name: "Raka",
    slug: "raka",
    roleLabel: "Korban Perundungan",
    accentColor: "#5E8E73",
    imagePath: "/images/characters/raka.jpg",
    shortBio:
      "Siswa pendiam dan kurang percaya diri yang menjadi sasaran ejekan Fajar. Meski tertekan, ia tetap berusaha menahan harga dirinya.",
    voiceProfile:
      "Suara anak laki-laki agak pelan, lembut, terdengar tertekan/ragu saat diejek, namun tulus dan lega saat mendapat dukungan.",
    toneBadge: "Pelan • Tertekan • Tulus",
  },
  {
    name: "Fajar",
    slug: "fajar",
    roleLabel: "Pelaku Utama Bullying",
    accentColor: "#D97736",
    imagePath: "/images/characters/fajar.jpg",
    shortBio:
      "Siswa populer dan atletis di kelas yang sering melontarkan ejekan, ancaman pengucilan, dan lelucon meremehkan.",
    voiceProfile:
      "Suara anak laki-laki lantang, percaya diri, agak sombong/sinis saat mengejek, namun terdengar kikuk atau gengsi ketika ditegur.",
    toneBadge: "Dominan • Mengejek • Kikuk saat ditegur",
  },
  {
    name: "Mawar",
    slug: "mawar",
    roleLabel: "Teman Fajar (Pengikut)",
    accentColor: "#B86B77",
    imagePath: "/images/characters/mawar.jpg",
    shortBio:
      "Siswi teman satu geng Fajar yang sering tertawa geli menimpali ejekan terhadap Raka, baik di lapangan, grup chat, maupun kantin.",
    voiceProfile:
      "Suara anak perempuan yang ekspresif, nada geli/centil menyindir, dan terdengar agak malu saat ditegur di grup chat.",
    toneBadge: "Ceria • Menyindir • Ikut-ikutan",
  },
  {
    name: "Budi",
    slug: "budi",
    roleLabel: "Teman Fajar (Pengikut)",
    accentColor: "#8A7B6E",
    imagePath: "/images/characters/budi.jpg",
    shortBio:
      "Kiper tim Fajar dan teman dekatnya. Suka ikut tertawa terbahak-bahak dan mengompori suasana saat Fajar mengejek Raka.",
    voiceProfile:
      "Suara anak laki-laki riang, bertenaga, suka tertawa lepas dan menimpali candaan teman.",
    toneBadge: "Riang • Lantang • Mengompori",
  },
  {
    name: "Bu Rina",
    slug: "bu-rina",
    roleLabel: "Guru Wali Kelas V-A",
    accentColor: "#993D3D",
    imagePath: "/images/characters/bu-rina.jpg",
    shortBio:
      "Guru kelas yang perhatian, keibuan, dan berwibawa. Menegur siswa yang pilih-pilih teman serta memediasi suasana kelas agar kembali aman.",
    voiceProfile:
      "Suara perempuan dewasa yang tenang, artikulasi jelas, keibuan namun tegas dan berwibawa saat memberi nasihat di kelas.",
    toneBadge: "Dewasa • Tegas • Hangat",
  },
  {
    name: "Narator",
    slug: "narator",
    roleLabel: "Pembawa Cerita & Transisi",
    accentColor: "#D98C3D",
    imagePath: null,
    shortBio:
      "Suara pencerita yang mengantar suasana pembuka, transisi antar adegan, dan menggambarkan dampak pilihan pemain di Scene 1–8.",
    voiceProfile:
      "Suara netral (pria atau wanita), tempo terjaga, artikulasi rapi seperti pendongeng game cerita/visual novel.",
    toneBadge: "Jelas • Tenang • Mengalir",
  },
];

export const SCENE_OVERVIEWS: SceneOverview[] = [
  {
    sceneNumber: 0,
    title: "Koridor & Transisi",
    location: "Koridor & Halaman Sekolah",
    timeOfDay: "Pagi & Sore",
    imagePath: "/images/scenes/scene-0.jpg",
    summary: "Eksplorasi koridor antar scene (transisi gerak pemain).",
    whatHappens:
      "Pemain menggerakkan Dito menyusuri lorong sekolah menuju lapangan, kelas, atau gerbang pulang sambil bergumam singkat sesuai misi.",
  },
  {
    sceneNumber: 1,
    title: "Lapangan Olahraga",
    location: "Lapangan Sepak Bola SD",
    timeOfDay: "Siang, Jam Olahraga",
    imagePath: "/images/scenes/scene-1.png",
    summary: "Bullying verbal langsung & tekanan kelompok sebaya.",
    whatHappens:
      "Raka terpeleset saat menendang bola hingga tim kalah. Fajar, Budi, dan Mawar menertawakan lalu mengejek nama ayah Raka. Dito harus memilih bersuara atau diam.",
  },
  {
    sceneNumber: 2,
    title: "Grup Chat Kelas",
    location: "Kamar Dito (Layar HP)",
    timeOfDay: "Malam Hari",
    imagePath: "/images/scenes/scene-2.png",
    summary: "Cyberbullying di grup chat 'Kelas 5A'.",
    whatHappens:
      "Fajar menyebarkan video Raka terpeleset ke grup chat dan ditertawakan teman-teman, sementara Raka hanya membacanya diam-diam. Dito bimbang menegur, lapor ortu, atau ikut emoji.",
  },
  {
    sceneNumber: 3,
    title: "Pembagian Kelompok",
    location: "Ruang Kelas V-A",
    timeOfDay: "Pagi, Pelajaran IPS",
    imagePath: "/images/scenes/scene-3.png",
    summary: "Eksklusi sosial & ancaman dijauhi teman populer.",
    whatHappens:
      "Bu Rina memasangkan Dito sekelompok dengan Raka. Fajar meremehkan nilai Raka dan mengancam tidak akan menemani Dito lagi jika tetap mau satu kelompok dengannya.",
  },
  {
    sceneNumber: 4,
    title: "Dampak Bertahap",
    location: "Kelas & Koridor Sekolah",
    timeOfDay: "Beberapa Hari Kemudian",
    imagePath: "/images/scenes/scene-4.png",
    summary: "Cutscene cermin dampak psikologis Raka.",
    whatHappens:
      "Menampilkan perubahan sikap Raka (mulai terbuka atau makin mengisolasi diri) tergantung pilihan Dito di Scene 1–3, diakhiri monolog batin Dito.",
  },
  {
    sceneNumber: 5,
    title: "Klimaks (Kantin)",
    location: "Kantin Sekolah",
    timeOfDay: "Jam Istirahat",
    imagePath: "/images/scenes/scene-5.png",
    summary: "Intimidasi terbuka di depan banyak siswa.",
    whatHappens:
      "Kelompok Fajar mengepung meja Raka yang sedang makan bekal sendirian dan menyindirnya keras-keras sampai dilihat seisi kantin. Momen intervensi paling krusial.",
  },
  {
    sceneNumber: 6,
    title: "Closure (Kelas)",
    location: "Ruang Kelas & Lorong",
    timeOfDay: "Sore Sepulang Sekolah",
    imagePath: "/images/scenes/scene-6.png",
    summary: "Kesadaran moral & kesempatan memperbaiki keadaan.",
    whatHappens:
      "Saat kelas sudah sepi, Dito melihat Raka masih duduk sendirian. Ini kesempatan terakhir Dito untuk meminta maaf, mengajak berteman, melapor ke Bu Rina, atau pergi diam.",
  },
  {
    sceneNumber: 7,
    title: "Intervensi Bu Rina",
    location: "Ruang Kelas V-A",
    timeOfDay: "Keesokan Paginya",
    imagePath: "/images/scenes/scene-7.png",
    summary: "Peran guru menegakkan norma saling menghargai.",
    whatHappens:
      "Bu Rina masuk kelas dengan penyikapan yang bercabang (positif, netral, atau rutinitas biasa) berdasarkan rangkaian tindakan Dito selama ini.",
  },
  {
    sceneNumber: 8,
    title: "Epilog & Report",
    location: "Sudut Pandang Dito",
    timeOfDay: "Beberapa Hari Kemudian",
    imagePath: "/images/scenes/scene-8.png",
    summary: "Monolog refleksi diri & pesan edukatif penutup.",
    whatHappens:
      "Dito menutup cerita dengan refleksi batin tentang arti menjadi saksi yang berani bersikap, ditutup pesan edukatif oleh Narator.",
  },
];
