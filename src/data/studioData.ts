export const STUDIO_MEDIA = {
  heroDesk: "/src/assets/images/hero_studio_desk_1798435097856.jpg",
  koperasi: "/src/assets/images/showcase_koperasi_1798435098453.jpg",
  mobileApk: "/src/assets/images/showcase_mobile_apk_1798435096852.jpg",
  aiWorkflow: "/src/assets/images/showcase_ai_workflow_1798435098398.jpg",
};

export interface ServicePackage {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  recommended?: boolean;
  startPrice: string;
  startPriceNum: number;
  maxPriceNum: number;
  rangeText: string;
  timeline: string;
  platformSupport: string;
  suitableFor: string;
  summary: string;
  features: string[];
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "starter",
    number: "01",
    name: "Paket Starter",
    subtitle: "Landing & Internal Ringan",
    startPrice: "Rp 1.800.000",
    startPriceNum: 1_800_000,
    maxPriceNum: 3_500_000,
    rangeText: "Kisaran Rp 1,8 – 3,5 jt",
    timeline: "4 – 7 hari",
    platformSupport: "Web App atau APK ringan",
    suitableFor: "UMKM, tim internal, pencatatan operasional ringan",
    summary:
      "Aplikasi pencatatan rapi, form input otomatis, dashboard rekap data dasar, dan export Excel/PDF berbasis Google Sheets atau database ringan.",
    features: [
      "Form input data otomatis dan validasi dasar",
      "Dashboard ringkas real-time untuk pantau rekap harian",
      "Export laporan ke format Excel dan PDF sederhana",
      "Berbasis database ringan agar hemat biaya server",
      "Pilihan Web App responsif atau file Android APK ringan",
      "Garansi perbaikan bug 30 hari serta panduan penggunaan",
    ],
  },
  {
    id: "reguler",
    number: "02",
    name: "Paket Reguler",
    subtitle: "Operasional Lengkap",
    recommended: true,
    startPrice: "Rp 4.500.000",
    startPriceNum: 4_500_000,
    maxPriceNum: 7_500_000,
    rangeText: "Kisaran Rp 4,5 – 7,5 jt",
    timeline: "1 – 3 minggu",
    platformSupport: "Web App + opsi Android APK",
    suitableFor: "Instansi, sekolah, koperasi, bisnis & organisasi aktif",
    summary:
      "Sistem informasi operasional dengan multi-role login, hitung saldo/kas/absensi otomatis, identitas logo instansi penuh, dan cetak laporan PDF siap print.",
    features: [
      "Multi-role login aman (Admin, Petugas, Anggota / User)",
      "Kalkulasi saldo, angsuran, kas, dan absensi otomatis",
      "Branding penuh sesuai logo dan identitas instansi Anda",
      "Cetak bukti transaksi dan laporan PDF siap print",
      "Antarmuka responsif laptop/HP dengan opsi build APK",
      "Garansi perbaikan bug 30 hari + panduan pengoperasian",
    ],
  },
  {
    id: "pro-ai",
    number: "03",
    name: "Paket Pro AI",
    subtitle: "Sistem Terintegrasi AI",
    startPrice: "Rp 6.500.000",
    startPriceNum: 6_500_000,
    maxPriceNum: 11_000_000,
    rangeText: "Kisaran Rp 6,5 – 11 jt",
    timeline: "2 – 4 minggu",
    platformSupport: "Full-Stack Web + Android APK",
    suitableFor: "Lembaga pendidikan, startup, otomasi dokumen cerdas",
    summary:
      "Aplikasi full-stack modern yang terintegrasi AI/LLM otomatis seperti generator dokumen, wizard bertahap, validator data, serta export DOCX/PDF presisi.",
    features: [
      "Arsitektur full-stack modern dengan database terkelola",
      "Integrasi AI / LLM otomatis untuk susun dokumen & asisten",
      "Wizard input bertahap dan validator kelengkapan data",
      "Manajemen hak akses berlapis (RBAC) dan riwayat aktivitas",
      "Export otomatis ke DOCX dan PDF berlayout rapi",
      "Garansi bug 30 hari + dokumentasi dan pendampingan tim",
    ],
  },
  {
    id: "enterprise",
    number: "04",
    name: "Paket Enterprise",
    subtitle: "Skala Yayasan & Korporasi",
    startPrice: "Rp 12.000.000+",
    startPriceNum: 12_000_000,
    maxPriceNum: 25_000_000,
    rangeText: "Menyesuaikan ruang lingkup",
    timeline: "1 – 2 bulan",
    platformSupport: "Ekosistem Web + Native/Hybrid APK",
    suitableFor: "Yayasan multi-unit, perusahaan multi-cabang, ekosistem terpadu",
    summary:
      "Sistem terpusat multi-cabang dengan payment gateway, notifikasi WhatsApp otomatis, server dedicated, dan pelatihan staf langsung hingga siap produksi.",
    features: [
      "Arsitektur multi-cabang / multi-unit dalam satu dashboard",
      "Integrasi Payment Gateway otomatis (QRIS, VA, E-Wallet)",
      "Notifikasi WhatsApp otomatis untuk tagihan & persetujuan",
      "Infrastruktur server dedicated serta backup terjadwal",
      "Portal eksekutif web dan aplikasi Android khusus pengguna",
      "Pelatihan staf langsung, garansi bug 30 hari & SLA prioritas",
    ],
  },
];

export interface OperationalCost {
  id: string;
  item: string;
  category: string;
  price: string;
  period: string;
  note: string;
}

export const OPERATIONAL_COSTS: OperationalCost[] = [
  {
    id: "domain",
    item: "Domain & Hosting / Cloud Database",
    category: "Infrastruktur",
    price: "Rp 300.000 – Rp 1.500.000",
    period: "/ tahun",
    note: "Opsional hemat: Google Sheets & Apps Script gratis, cukup biaya custom domain bila diperlukan.",
  },
  {
    id: "ai-api",
    item: "Kuota API AI (Integrasi LLM)",
    category: "Otomasi AI",
    price: "Rp 150.000 – Rp 600.000",
    period: "/ bulan",
    note: "Khusus paket yang memakai fitur AI. Bisa top-up langsung atas nama akun klien.",
  },
  {
    id: "maintenance",
    item: "Maintenance & Penyesuaian Fitur",
    category: "Dukungan",
    price: "Rp 350.000 – Rp 1.000.000",
    period: "/ bulan",
    note: "Setelah masa garansi 30 hari selesai. Tersedia opsi per-request mulai Rp 250.000.",
  },
];

export type SolutionCategory = "all" | "web" | "apk" | "ai";

export interface SolutionItem {
  id: string;
  number: string;
  category: Exclude<SolutionCategory, "all">;
  categoryLabel: string;
  title: string;
  tierMatch: string;
  outcome: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "koperasi",
    number: "01",
    category: "web",
    categoryLabel: "Web App & Operasional",
    title: "Sistem Simpan Pinjam & Koperasi Modern",
    tierMatch: "Paket Reguler",
    outcome: "Rekap saldo & angsuran selesai otomatis dalam hitungan detik.",
    description:
      "Kelola data anggota, simpanan pokok/wajib/sukarela, kalkulasi pinjaman otomatis, hingga cetak bukti transaksi dan laporan PDF siap print.",
    highlights: ["Multi-role admin & kasir", "Saldo otomatis", "Cetak PDF siap print"],
    featured: true,
  },
  {
    id: "ai-generator",
    number: "02",
    category: "ai",
    categoryLabel: "Otomasi AI",
    title: "Generator Perangkat Ajar & Dokumen Otomatis",
    tierMatch: "Paket Pro AI",
    outcome: "Pangkas waktu penyusunan dokumen administrasi hingga 85%.",
    description:
      "Platform berbasis wizard bertahap yang memadukan AI terstruktur dengan validator data untuk menghasilkan dokumen rapi siap ekspor DOCX & PDF.",
    highlights: ["Wizard bertahap", "Validator otomatis", "Export DOCX & PDF"],
  },
  {
    id: "apk-operasional",
    number: "03",
    category: "apk",
    categoryLabel: "Android APK",
    title: "Aplikasi Android Absensi, Kas & Lapangan",
    tierMatch: "Paket Starter / Reguler",
    outcome: "Tim operasional input data langsung dari HP tanpa instalasi rumit.",
    description:
      "File .APK ringan dengan antarmuka cepat untuk absensi lokasi, input transaksi lapangan, kasir mobile, dan monitoring supervisor real-time.",
    highlights: ["Siap install (.APK)", "Sinkron real-time", "Logo instansi sendiri"],
  },
  {
    id: "sekolah-instansi",
    number: "04",
    category: "web",
    categoryLabel: "Web App & Operasional",
    title: "Portal Administrasi Sekolah & Instansi",
    tierMatch: "Paket Reguler",
    outcome: "Data terpusat, minim salah hitung, laporan pimpinan selalu tersedia.",
    description:
      "Digitalisasi manajemen surat, inventaris, keuangan SPP/komite, hingga absensi harian dengan hak akses terpisah untuk pimpinan dan tata usaha.",
    highlights: ["Dashboard pimpinan", "Export Excel & PDF", "Hak akses berlapis"],
  },
  {
    id: "apk-portal",
    number: "05",
    category: "apk",
    categoryLabel: "Android APK",
    title: "Portal Anggota Mobile & Notifikasi WhatsApp",
    tierMatch: "Paket Reguler / Enterprise",
    outcome: "Informasi tagihan dan pengumuman sampai ke pengguna lebih cepat.",
    description:
      "Hadirkan layanan anggota, riwayat pembayaran, dan status pengajuan langsung di genggaman dengan pengingat WhatsApp otomatis.",
    highlights: ["Terhubung cloud DB", "Notifikasi WA otomatis", "UI mobile responsif"],
  },
  {
    id: "yayasan-enterprise",
    number: "06",
    category: "ai",
    categoryLabel: "Ekosistem Enterprise",
    title: "Sistem Multi-Cabang Yayasan & Payment Gateway",
    tierMatch: "Paket Enterprise",
    outcome: "Pantau seluruh unit cabang dan arus kas dari satu komando terpusat.",
    description:
      "Ekosistem terpadu untuk yayasan atau bisnis multi-unit dengan integrasi QRIS/VA otomatis, server dedicated, serta sesi pelatihan staf langsung.",
    highlights: ["Multi-unit terpusat", "QRIS & Virtual Account", "Pelatihan tim"],
    featured: true,
  },
];

export interface ProcessStep {
  num: string;
  title: string;
  phase: string;
  description: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Konsultasi Alur Kerja",
    phase: "Gratis via WhatsApp",
    description:
      "Ceritakan proses kerja atau kendala administrasi yang ingin dirapikan. Kami bantu petakan fitur inti dan paket yang paling efisien.",
    deliverable: "Rangkuman ruang lingkup fitur & estimasi waktu",
  },
  {
    num: "02",
    title: "Kesepakatan & DP 50%",
    phase: "Mulai Kustomisasi",
    description:
      "Setelah daftar fitur, identitas logo, dan jadwal disepakati bersama, pengerjaan dimulai dengan termin DP 50% yang transparan.",
    deliverable: "Invoice DP & struktur modul yang disepakati",
  },
  {
    num: "03",
    title: "Pengembangan & Uji Coba",
    phase: "Demo Langsung",
    description:
      "Sistem Web atau APK dibangun sesuai identitas brand Anda. Anda dapat mencoba langsung alur input, kalkulasi, sampai cetak dokumen.",
    deliverable: "Tautan preview / file APK uji coba & sesi revisi",
  },
  {
    num: "04",
    title: "Pelunasan & Serah Terima",
    phase: "Garansi 30 Hari",
    description:
      "Pelunasan 50% dilakukan setelah uji coba disetujui. Anda menerima akses penuh, panduan penggunaan, serta garansi perbaikan bug 1 bulan.",
    deliverable: "Akses admin penuh, source/file APK & panduan PDF",
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  city: string;
  packageName: string;
  rating: number;
  dateLabel: string;
  beforeText: string;
  comment: string;
  helpfulCount: number;
  isUserSubmitted?: boolean;
}

export const FEATURED_REVIEWS: ReviewItem[] = [
  {
    id: "feat-1",
    name: "Hendra Wijaya",
    role: "Ketua Koperasi Karya Mandiri",
    city: "Cianjur",
    packageName: "Paket Reguler",
    rating: 5,
    dateLabel: "Maret 2026",
    beforeText: "Rekap simpan pinjam butuh 2 hari di Excel",
    comment:
      "Pelayanan ANVARALABS sangat cepat dan rapi. Saldo anggota serta perhitungan angsuran sekarang otomatis dalam hitungan detik, bukti PDF juga langsung siap print dengan logo koperasi kami.",
    helpfulCount: 19,
  },
  {
    id: "feat-2",
    name: "Siti Rahmawati, S.Pd.",
    role: "Waka Kurikulum SMA Nusantara",
    city: "Bandung",
    packageName: "Paket Pro AI",
    rating: 5,
    dateLabel: "Februari 2026",
    beforeText: "Penyusunan perangkat ajar memakan satu pekan",
    comment:
      "Alur wizard otomatisnya gampang dipakai semua guru. Dokumen langsung tervalidasi rapi dan bisa diekspor ke DOCX maupun PDF tanpa harus merapikan tabel ulang.",
    helpfulCount: 16,
  },
  {
    id: "feat-3",
    name: "Rina Oktaviani",
    role: "Owner Toko Grosir Berkah",
    city: "Sukabumi",
    packageName: "Paket Reguler",
    rating: 5,
    dateLabel: "Februari 2026",
    beforeText: "Harga eceran & grosir sering salah hitung saat ramai",
    comment:
      "Sistem kasir dan stok dari ANVARALABS bikin transaksi harian jauh lebih cepat. Logo toko tampil rapi di setiap nota PDF, omzet dan stok langsung terpantau dari HP.",
    helpfulCount: 15,
  },
  {
    id: "feat-4",
    name: "Bima Pratama",
    role: "Koordinator Operasional Sinar Logistik",
    city: "Bogor",
    packageName: "Android APK",
    rating: 5,
    dateLabel: "Januari 2026",
    beforeText: "Laporan kurir tercecer di grup WhatsApp",
    comment:
      "Aplikasi Android APK-nya ringan dan responsif di HP tim lapangan. Absensi lokasi dan bukti kirim barang langsung masuk rapi ke dashboard kantor tanpa rekap ulang.",
    helpfulCount: 12,
  },
  {
    id: "feat-5",
    name: "Nadia Kusuma",
    role: "Admin Keuangan Klinik Harapan",
    city: "Jakarta",
    packageName: "Paket Starter",
    rating: 5,
    dateLabel: "Desember 2025",
    beforeText: "Pencatatan kas harian masih buku tulis",
    comment:
      "Sangat cocok untuk digitalisasi awal dengan harga yang ramah. Pengerjaan tepat waktu, tampilan bersih, dan biaya operasional tetap hemat. Komunikasi konsultasinya juga ramah dan jelas.",
    helpfulCount: 11,
  },
  {
    id: "feat-6",
    name: "Fajar Nugroho",
    role: "Direktur Yayasan Bina Insan",
    city: "Bandung",
    packageName: "Paket Enterprise",
    rating: 5,
    dateLabel: "November 2025",
    beforeText: "Laporan 5 unit cabang terpisah-pisah",
    comment:
      "Sekarang seluruh unit terhubung dalam satu dashboard pimpinan lengkap dengan notifikasi WhatsApp otomatis. Pendampingan tim juga sabar sampai seluruh staf benar-benar lancar.",
    helpfulCount: 24,
  },
  {
    id: "feat-7",
    name: "N*** Y*** & Tim",
    role: "Mahasiswi PIAUD Semester 3",
    city: "Cianjur",
    packageName: "Paket Starter",
    rating: 5,
    dateLabel: "Desember 2026",
    beforeText: "Pemesanan tugas kelompok sering bingung hitung patungan & diskon",
    comment:
      "Pesan penggabungan jasa lewat Katalog Jasa & Kasir Nota Anvara Labs sangat transparan. Mulai dari DP QRIS sampai nota lunas langsung tercatat rapi, diskon & biaya express jelas semua.",
    helpfulCount: 21,
  },
  {
    id: "feat-8",
    name: "Asep Saepudin, S.Pd.",
    role: "Pengelola Perpustakaan Sekolah",
    city: "Cipanas, Cianjur",
    packageName: "Paket Reguler",
    rating: 5,
    dateLabel: "Desember 2026",
    beforeText: "Data pinjam buku & cetak kartu anggota masih manual",
    comment:
      "LibraryOS sangat memudahkan administrasi perpustakaan sekolah kami. Statistik koleksi, sirkulasi pinjam/kembali, hitung denda otomatis, sampai kartu ID-1 ber-barcode tampil rapi dan profesional.",
    helpfulCount: 18,
  },
  {
    id: "feat-9",
    name: "Dika Ramadhan",
    role: "Freelancer & Perencana Keuangan Pribadi",
    city: "Cianjur",
    packageName: "Paket Starter",
    rating: 5,
    dateLabel: "Desember 2026",
    beforeText: "Target tabungan modal usaha & menikah sering lupa dipantau",
    comment:
      "Aplikasi ANVARADREAM tampilannya keren banget di HP maupun desktop. Cincin progres tabungan wajib, setoran cepat, ekspor CSV, dan pengingat kalender .ics bikin keuangan lebih disiplin.",
    helpfulCount: 22,
  },
  {
    id: "feat-10",
    name: "M. Rizky Alamsyah",
    role: "Owner Kedai Kopi & Roastery",
    city: "Cianjur",
    packageName: "Paket Reguler",
    rating: 5,
    dateLabel: "November 2026",
    beforeText: "Hitung kembalian & kirim rekap struk masih manual",
    comment:
      "Simulasi hingga implementasi ANVARALABS POS sangat responsif. Bisa tambah menu, pilih bayar tunai atau QRIS dengan nominal cepat, dan ringkasan struknya langsung bisa disalin ke WhatsApp.",
    helpfulCount: 14,
  },
  {
    id: "feat-11",
    name: "Dewi Sartika, M.Pd.",
    role: "Dosen & Koordinator Modul",
    city: "Bandung",
    packageName: "Paket Pro AI",
    rating: 5,
    dateLabel: "Desember 2026",
    beforeText: "Penyusunan surat resmi, modul & proposal menyita banyak waktu",
    comment:
      "Generator Dokumen AI dari ANVARALABS benar-benar praktis. Pilihan surat, modul, hingga proposal langsung tersusun rapi dengan hitungan kata akurat dan tinggal salin atau unduh.",
    helpfulCount: 17,
  },
  {
    id: "feat-12",
    name: "Raka Permana",
    role: "Supervisor Teknisi Lapangan",
    city: "Sukabumi",
    packageName: "Android APK",
    rating: 5,
    dateLabel: "November 2026",
    beforeText: "Rekap absensi lokasi & kas jalan sering terlambat masuk",
    comment:
      "Absensi & Kas APK berjalan mulus di HP Android tim. Radar koordinat GPS akurat, input kas lapangan cepat, dan status menunggu hingga disetujui langsung terpantau real-time.",
    helpfulCount: 16,
  },
  {
    id: "feat-13",
    name: "H. Suryana",
    role: "Distributor Sembako & Grosir",
    city: "Cianjur",
    packageName: "Paket Reguler",
    rating: 5,
    dateLabel: "Oktober 2026",
    beforeText: "Selisih hitungan harga partai & catatan gudang saat ramai",
    comment:
      "ANVARALABS Grosir sangat membantu kasir menghitung potongan partai secara otomatis. Info hemat langsung terlihat, nota grosir tercatat rapi, dan log gudang selalu klop.",
    helpfulCount: 15,
  },
  {
    id: "feat-14",
    name: "Y***",
    role: "Mahasiswi PIAUD/3",
    city: "Cianjur",
    packageName: "Paket Starter",
    rating: 5,
    dateLabel: "Desember 2026",
    beforeText: "Butuh PPT 10 slide & resume rapi dengan tenggat mepet",
    comment:
      "Hasil PPT dan resume dari Katalog Jasa Akademik Anvara Labs rapi, sesuai referensi, dan pengerjaan cepat. Nota QRIS digitalnya langsung keluar bertanda LUNAS sebagai bukti resmi.",
    helpfulCount: 13,
  },
];

export interface SimulatorPlatform {
  id: "web" | "apk" | "both";
  label: string;
  desc: string;
  multiplier: number;
  extraDays: string;
}

export const SIMULATOR_PLATFORMS: SimulatorPlatform[] = [
  {
    id: "web",
    label: "Aplikasi Web",
    desc: "Akses cepat dari browser laptop & HP",
    multiplier: 1,
    extraDays: "Sesuai paket",
  },
  {
    id: "apk",
    label: "Android APK",
    desc: "File .APK siap install di HP Android",
    multiplier: 1.05,
    extraDays: "+2 hari build",
  },
  {
    id: "both",
    label: "Web + Android APK",
    desc: "Satu database tersinkron di semua perangkat",
    multiplier: 1.25,
    extraDays: "+3–5 hari",
  },
];

export interface SimulatorAddon {
  id: string;
  label: string;
  priceText: string;
  priceNum: number;
  recurringNote?: string;
}

export const SIMULATOR_ADDONS: SimulatorAddon[] = [
  {
    id: "domain-setup",
    label: "Setup Domain & Cloud DB",
    priceText: "+Rp 300.000",
    priceNum: 300_000,
    recurringNote: "tahunan",
  },
  {
    id: "wa-notif",
    label: "Notifikasi WhatsApp Otomatis",
    priceText: "+Rp 850.000",
    priceNum: 850_000,
  },
  {
    id: "qris-gateway",
    label: "Payment Gateway (QRIS / VA)",
    priceText: "+Rp 1.500.000",
    priceNum: 1_500_000,
  },
  {
    id: "ai-integration",
    label: "Integrasi AI / Generator Dokumen",
    priceText: "+Rp 1.500.000",
    priceNum: 1_500_000,
  },
  {
    id: "staff-training",
    label: "Sesi Pelatihan Tim Langsung",
    priceText: "+Rp 600.000",
    priceNum: 600_000,
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Apakah bisa dibuatkan Website sekaligus Aplikasi Android (APK)?",
    a: "Bisa. Anda dapat memilih Aplikasi Web (diakses dari browser laptop dan HP), Aplikasi Android (.APK siap install), atau keduanya sekaligus yang terhubung ke satu database secara real-time.",
  },
  {
    q: "Bagaimana skema pembayarannya? Apakah harus lunas di awal?",
    a: "Tidak perlu lunas di awal. Pembayaran menggunakan termin DP 50% sebelum pengerjaan dimulai, dan pelunasan 50% setelah sistem selesai diuji coba bersama sebelum serah terima akses penuh.",
  },
  {
    q: "Apakah logo, nama aplikasi, dan hak akses memakai identitas instansi saya?",
    a: "Ya, seluruh tampilan—mulai dari logo monogram, warna utama, nama sistem, hingga kop laporan PDF/DOCX—dibuat penuh atas identitas instansi atau brand Anda sendiri.",
  },
  {
    q: "Apakah ada garansi jika ditemukan kendala setelah serah terima?",
    a: "Semua paket sudah termasuk garansi perbaikan bug selama 30 hari penuh sejak serah terima, lengkap dengan panduan penggunaan agar tim Anda langsung siap mengoperasikan sistem.",
  },
  {
    q: "Apakah biaya domain, hosting, atau API AI sudah termasuk harga paket?",
    a: "Biaya jasa pembuatan dipisahkan secara transparan dari biaya operasional pihak ketiga (domain/cloud hosting atau kuota API AI) agar Anda hanya membayar layanan yang benar-benar dipakai tanpa biaya tersembunyi.",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
