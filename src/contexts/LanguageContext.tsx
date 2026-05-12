<![CDATA[import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "id" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id");

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language;
    if (saved === "id" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // SEO & Meta
    "home.seo.title": "Yayasan Sungai Berkat Indonesia - Platform Donasi & Bantuan Sosial",
    "home.seo.desc": "Yayasan Sungai Berkat Indonesia menyalurkan bantuan pendidikan, kesehatan, dan kemanusiaan untuk masyarakat kurang mampu di seluruh Indonesia.",
    "about.seo.title": "Tentang Kami - Yayasan Sungai Berkat Indonesia",
    "about.seo.desc": "Kenali lebih jauh sejarah, visi misi, dan tim Yayasan Sungai Berkat Indonesia yang telah melayani masyarakat sejak 2020.",
    "programs.seo.title": "Program Kami - Bantuan Pendidikan, Kesehatan & Sosial",
    "programs.seo.desc": "Lihat berbagai program bantuan yang kami jalankan untuk pendidikan, kesehatan, pangan, dan tanggap bencana.",
    "news.seo.title": "Berita & Kegiatan - Yayasan Sungai Berkat",
    "news.seo.desc": "Update terbaru tentang kegiatan, penyaluran bantuan, dan berita dari Yayasan Sungai Berkat Indonesia.",
    "donate.seo.title": "Cara Berdonasi - Yayasan Sungai Berkat Indonesia",
    "donate.seo.desc": "Salurkan donasi Anda melalui transfer bank, e-wallet, atau QRIS. Semua metode pembayaran tersedia untuk kemudahan Anda.",
    "transparency.seo.title": "Laporan Transparansi Keuangan - Yayasan Sungai Berkat",
    "transparency.seo.desc": "Akses laporan keuangan dan transparansi penggunaan dana donasi. Kami berkomitmen pada akuntabilitas penuh.",
    "contact.seo.title": "Hubungi Kami - Yayasan Sungai Berkat Indonesia",
    "contact.seo.desc": "Hubungi tim kami untuk informasi lebih lanjut, kerjasama, atau pertanyaan seputar program yayasan.",

    // Header & Navigation
    "nav.home": "Beranda",
    "nav.about": "Tentang Kami",
    "nav.programs": "Program Kami",
    "nav.news": "Berita & Kegiatan",
    "nav.donate": "Cara Berdonasi",
    "nav.transparency": "Laporan Transparansi",
    "nav.contact": "Kontak",
    "btn.donate": "Donasi Sekarang",
    
    // Hero Slider
    "hero.title1": "Berbagi Kasih, Menyebarkan Berkat",
    "hero.subtitle1": "Yayasan Sungai Berkat Indonesia hadir untuk memberikan bantuan kepada saudara-saudara kita yang membutuhkan di seluruh Indonesia",
    "hero.title2": "Pendidikan untuk Masa Depan Cerah",
    "hero.subtitle2": "Program beasiswa kami telah membantu ribuan anak kurang mampu meraih cita-cita melalui pendidikan berkualitas",
    "hero.title3": "Kesehatan adalah Hak Semua",
    "hero.subtitle3": "Bantuan medis dan biaya pengobatan untuk mereka yang sakit dan memerlukan pertolongan segera",
    "hero.title4": "Siaga Bencana 24/7",
    "hero.subtitle4": "Tim relawan kami siap merespons dengan cepat untuk membantu korban bencana alam di berbagai daerah",
    "hero.title5": "Bersama Membangun Komunitas",
    "hero.subtitle5": "Pemberdayaan masyarakat melalui pelatihan keterampilan dan bantuan modal usaha kecil",
    "hero.cta": "Mulai Berdonasi",
    
    // Homepage Stats
    "home.stats.donations": "Total Donasi Terkumpul",
    "home.stats.beneficiaries": "Penerima Manfaat",
    "home.stats.programs": "Program Aktif",
    
    // Homepage About Section
    "home.about.title": "Tentang Yayasan Sungai Berkat Indonesia",
    "home.about.desc": "Kami adalah yayasan sosial yang didirikan pada tahun 2020 dengan fokus pada pendidikan, kesehatan, dan bantuan kemanusiaan. Dengan jaringan relawan di berbagai daerah, kami berkomitmen menyalurkan bantuan dengan transparan dan tepat sasaran kepada mereka yang paling membutuhkan.",
    "home.about.cta": "Pelajari Lebih Lanjut",
    
    // Homepage Programs
    "home.programs.title": "Program Unggulan Kami",
    "home.programs.subtitle": "Bergabunglah dalam berbagai program bantuan yang kami jalankan untuk memberikan dampak nyata",
    "home.programs.viewall": "Lihat Semua Program",
    
    "programs.education.title": "Beasiswa Pendidikan",
    "programs.education.desc": "Membantu anak-anak kurang mampu mendapatkan akses pendidikan berkualitas dari SD hingga perguruan tinggi. Program ini mencakup biaya sekolah, buku, seragam, dan perlengkapan belajar.",
    "programs.healthcare.title": "Bantuan Medis & Kesehatan",
    "programs.healthcare.desc": "Memberikan bantuan biaya pengobatan, operasi, dan perawatan medis bagi pasien kurang mampu. Termasuk layanan kesehatan dasar dan rujukan rumah sakit.",
    "programs.poverty.title": "Bantuan Pangan & Kebutuhan Pokok",
    "programs.poverty.desc": "Distribusi paket sembako, bahan makanan, dan kebutuhan pokok untuk keluarga prasejahtera. Program rutin setiap bulan dan saat darurat.",
    "programs.disaster.title": "Tanggap Darurat Bencana",
    "programs.disaster.desc": "Respons cepat untuk korban bencana alam seperti banjir, gempa, longsor, dan kebakaran. Penyaluran bantuan logistik, tenda, dan kebutuhan darurat.",
    
    // Homepage Mission Parallax
    "home.mission.title": "Misi Kami: Menghadirkan Harapan & Perubahan",
    "home.mission.desc": "Kami percaya setiap orang berhak mendapatkan kehidupan yang layak. Melalui program-program kami, kami berupaya menghadirkan perubahan nyata dan memberikan harapan bagi masa depan yang lebih baik.",
    "home.mission.value1": "Kasih & Empati",
    "home.mission.value2": "Kerja Sama",
    "home.mission.value3": "Dampak Nyata",
    
    // Homepage Testimonials
    "home.testimonials.title": "Kisah Mereka yang Terbantu",
    "home.testimonials.testimonial1": "Alhamdulillah, berkat bantuan beasiswa dari Yayasan Sungai Berkat, anak saya bisa melanjutkan sekolah. Sekarang dia sudah kelas 12 dan bercita-cita menjadi guru. Terima kasih atas dukungan yang luar biasa ini.",
    "home.testimonials.testimonial2": "Saya mengalami sakit jantung dan harus operasi segera. Keluarga kami tidak mampu membayar biaya rumah sakit. Tim yayasan datang dan membantu semua biaya operasi. Saya sangat bersyukur dan sekarang sudah pulih.",
    "home.testimonials.testimonial3": "Ketika banjir besar melanda kampung kami, Yayasan Sungai Berkat adalah yang pertama datang membawa bantuan. Mereka membawa makanan, pakaian, dan selimut. Kami sangat berterima kasih atas kepedulian mereka.",
    
    // Homepage Quick Donate
    "home.donate.title": "Donasi Hari Ini",
    "home.donate.subtitle": "Setiap kontribusi Anda, sekecil apapun, memberikan dampak besar",
    "home.donate.custom": "Jumlah lain",
    
    // Homepage Partners
    "home.partners.title": "Mitra & Pendukung Kami",
    
    // Homepage CTA
    "home.cta.title": "Mari Bersama Menyebarkan Kebaikan",
    "home.cta.subtitle": "Bergabunglah dengan ribuan donatur yang telah mempercayakan bantuan mereka melalui yayasan kami",
    "home.cta.donate": "Donasi Sekarang",
    "home.cta.contact": "Hubungi Kami",
    
    // About Page
    "about.title": "Tentang Yayasan Sungai Berkat Indonesia",
    "about.subtitle": "Mengenal lebih dekat perjalanan, visi, dan tim kami",
    
    "about.history.title": "Sejarah Yayasan",
    "about.history.p1": "Yayasan Sungai Berkat Indonesia didirikan pada tanggal 25 Februari 2020 oleh sekelompok aktivis sosial dan tokoh masyarakat yang memiliki visi yang sama: menciptakan Indonesia yang lebih adil dan sejahtera. Berawal dari keprihatinan melihat banyaknya anak-anak putus sekolah dan keluarga yang kesulitan mengakses layanan kesehatan dasar, kami memulai gerakan kecil untuk membantu komunitas di sekitar kami.",
    "about.history.p2": "Dalam perjalanannya, yayasan kami berkembang pesat berkat dukungan donatur dan relawan yang terus bertambah. Dari hanya melayani satu kelurahan di Tangerang Selatan, kini kami telah menjangkau 15 provinsi di Indonesia dengan lebih dari 25 program bantuan aktif. Kami telah menyalurkan bantuan kepada lebih dari 15.000 penerima manfaat dan terus berkomitmen untuk memperluas jangkauan kami.",
    "about.history.p3": "Yayasan Sungai Berkat Indonesia terdaftar secara resmi di Kementerian Hukum dan HAM RI dengan fokus pada pendidikan, kesehatan, bantuan kemanusiaan, dan pemberdayaan ekonomi masyarakat. Kami beroperasi dengan prinsip transparansi penuh dan akuntabilitas, dengan laporan keuangan yang dapat diakses publik setiap triwulan.",
    
    "about.vision.title": "Visi",
    "about.vision.content": "Menjadi yayasan sosial terdepan di Indonesia yang menghadirkan perubahan nyata dan berkelanjutan bagi masyarakat kurang mampu melalui program-program pendidikan, kesehatan, dan pemberdayaan ekonomi yang berdampak luas.",
    
    "about.mission.title": "Misi",
    "about.mission.m1": "Memberikan akses pendidikan berkualitas bagi anak-anak kurang mampu melalui program beasiswa dan bantuan perlengkapan sekolah",
    "about.mission.m2": "Menyediakan layanan kesehatan dan bantuan medis bagi masyarakat yang membutuhkan, termasuk bantuan biaya operasi dan perawatan",
    "about.mission.m3": "Menyalurkan bantuan pangan, sandang, dan kebutuhan pokok kepada keluarga prasejahtera secara rutin dan tepat sasaran",
    "about.mission.m4": "Memberikan respons cepat dan terkoordinasi untuk korban bencana alam di seluruh Indonesia",
    
    "about.values.title": "Nilai-Nilai Kami",
    "about.values.v1.title": "Kasih & Empati",
    "about.values.v1.desc": "Kami melayani dengan hati dan berempati pada setiap situasi yang dihadapi penerima manfaat",
    "about.values.v2.title": "Integritas & Transparansi",
    "about.values.v2.desc": "Setiap dana yang masuk dikelola dengan jujur dan dilaporkan secara terbuka kepada publik",
    "about.values.v3.title": "Profesionalisme",
    "about.values.v3.desc": "Kami bekerja dengan standar tinggi dan bertanggung jawab dalam setiap program yang dijalankan",
    
    "about.legal.title": "Status Legalitas",
    "about.legal.nopendiri": "No. SK Pendirian",
    "about.legal.npwp": "NPWP",
    "about.legal.notaris": "Akta Notaris",
    "about.legal.akta": "No. Akta",
    
    "about.team.title": "Struktur Kepengurusan",
    "about.team.chairman": "Ketua Yayasan",
    "about.team.treasurer": "Bendahara",
    "about.team.secretary": "Sekretaris",
    
    // Programs Page
    "programs.title": "Program Kami",
    "programs.subtitle": "Berbagai program bantuan yang kami jalankan untuk memberikan dampak nyata",
    "programs.active": "Program Aktif",
    "programs.beneficiaries": "Penerima Manfaat",
    "programs.donated": "Dana Tersalur",
    
    // News Page
    "news.title": "Berita & Kegiatan",
    "news.subtitle": "Update terbaru tentang kegiatan penyaluran bantuan dan program yayasan",
    "news.item1.title": "Penyaluran Beasiswa untuk 100 Siswa Berprestasi",
    "news.item1.desc": "Yayasan Sungai Berkat Indonesia menyalurkan beasiswa kepada 100 siswa berprestasi dari keluarga kurang mampu di Jakarta, Tangerang, dan Bekasi. Beasiswa mencakup biaya sekolah selama 1 tahun penuh.",
    "news.item2.title": "Bantuan Operasi Jantung untuk Pasien Kurang Mampu",
    "news.item2.desc": "Tim medis kami berhasil memfasilitasi operasi jantung untuk Pak Ahmad yang membutuhkan tindakan segera. Alhamdulillah operasi berjalan lancar dan pasien dalam masa pemulihan.",
    "news.item3.title": "Distribusi 500 Paket Sembako untuk Warga Prasejahtera",
    "news.item3.desc": "Dalam rangka bulan Ramadan, yayasan kami menyalurkan 500 paket sembako kepada keluarga prasejahtera di wilayah Tangerang Selatan dan Jakarta Selatan.",
    "news.item4.title": "Tanggap Darurat Banjir Bandang Lebak Banten",
    "news.item4.desc": "Tim relawan kami langsung terjun ke lokasi banjir bandang di Lebak, Banten. Kami menyalurkan bantuan logistik, makanan siap saji, air bersih, dan tenda darurat untuk para korban.",
    "news.item5.title": "Pelatihan Keterampilan untuk 50 Ibu Rumah Tangga",
    "news.item5.desc": "Program pemberdayaan ekonomi melalui pelatihan membuat kue dan kerajinan tangan untuk 50 ibu rumah tangga. Program ini disertai dengan bantuan modal usaha kecil.",
    "news.newsletter.title": "Berlangganan Newsletter Kami",
    "news.newsletter.subtitle": "Dapatkan update kegiatan dan berita terbaru langsung ke email Anda",
    "news.newsletter.placeholder": "Masukkan email Anda",
    "news.newsletter.subscribe": "Berlangganan",
    
    // Donate Page
    "donate.title": "Cara Berdonasi",
    "donate.subtitle": "Salurkan bantuan Anda melalui berbagai metode pembayaran yang tersedia",
    "donate.tabs.bank": "Transfer Bank",
    "donate.tabs.ewallet": "E-Wallet",
    "donate.tabs.qris": "QRIS",
    "donate.bank.atas": "Atas Nama",
    "donate.bank.norek": "Nomor Rekening",
    "donate.copy": "Salin",
    "donate.copied": "Tersalin!",
    "donate.ewallet.atas": "Atas Nama",
    "donate.qris.title": "Scan QRIS untuk Donasi",
    "donate.qris.desc": "Gunakan aplikasi mobile banking atau e-wallet favorit Anda untuk scan kode QRIS di bawah ini",
    "donate.qris.scan": "Scan kode QRIS dengan aplikasi pembayaran Anda",
    "donate.instructions.title": "Cara Berdonasi",
    "donate.instructions.step1": "Pilih metode pembayaran yang Anda inginkan (Transfer Bank, E-Wallet, atau QRIS)",
    "donate.instructions.step2": "Transfer sesuai jumlah yang ingin Anda donasikan ke rekening/nomor yang tertera",
    "donate.instructions.step3": "Kirimkan bukti transfer ke WhatsApp kami di +62 812-3456-7890 atau email ke donasi@sungaiberkat.org",
    "donate.instructions.step4": "Tim kami akan mengkonfirmasi penerimaan donasi Anda dan mengirimkan tanda terima resmi",
    "donate.contact.title": "Butuh Bantuan?",
    "donate.contact.desc": "Jika ada pertanyaan atau memerlukan bantuan dalam proses donasi, jangan ragu untuk menghubungi kami:",
    
    // Transparency Page
    "transparency.title": "Laporan Transparansi Keuangan",
    "transparency.subtitle": "Kami berkomitmen pada transparansi penuh dalam pengelolaan dana donasi",
    "transparency.overview.title": "Ringkasan Keuangan 2025",
    "transparency.overview.totalIncome": "Total Penerimaan Donasi",
    "transparency.overview.programSpending": "Alokasi untuk Program",
    "transparency.overview.ofTotal": "dari total dana",
    "transparency.overview.beneficiaries": "Penerima Manfaat",
    "transparency.breakdown.title": "Rincian Penggunaan Dana",
    "transparency.breakdown.programs": "Program Bantuan",
    "transparency.breakdown.operational": "Operasional",
    "transparency.breakdown.fundraising": "Penggalangan Dana",
    "transparency.reports.title": "Unduh Laporan Keuangan",
    "transparency.reports.financial": "Laporan Keuangan",
    "transparency.reports.download": "Unduh PDF",
    "transparency.audit.title": "Audit Independen",
    "transparency.audit.desc": "Laporan keuangan kami diaudit oleh akuntan publik independen dan telah sesuai dengan standar akuntansi Indonesia.",
    "transparency.audit.auditor": "Auditor",
    
    // Contact Page
    "contact.title": "Hubungi Kami",
    "contact.subtitle": "Kami siap menjawab pertanyaan dan melayani Anda",
    "contact.info.address": "Alamat Kantor",
    "contact.info.phone": "Telepon",
    "contact.info.email": "Email",
    "contact.info.hours": "Jam Operasional",
    "contact.info.weekdays": "Senin - Jumat",
    "contact.info.weekend": "Sabtu - Minggu",
    "contact.info.closed": "Tutup",
    "contact.form.title": "Kirim Pesan Kepada Kami",
    "contact.form.name": "Nama Lengkap",
    "contact.form.namePlaceholder": "Masukkan nama lengkap Anda",
    "contact.form.email": "Email",
    "contact.form.emailPlaceholder": "nama@email.com",
    "contact.form.subject": "Subjek",
    "contact.form.subjectPlaceholder": "Topik pesan Anda",
    "contact.form.message": "Pesan",
    "contact.form.messagePlaceholder": "Tuliskan pesan Anda di sini...",
    "contact.form.send": "Kirim Pesan",
    "contact.map.title": "Lokasi Kantor Kami",
    
    // Common
    "common.readmore": "Baca Selengkapnya",
    "common.learnmore": "Pelajari Lebih Lanjut",
    "common.loading": "Memuat...",
    "common.submit": "Kirim",
    "common.readMore": "Baca Selengkapnya",
    "common.learnMore": "Pelajari Lebih Lanjut",
  },
  en: {
    // SEO & Meta
    "home.seo.title": "Sungai Berkat Indonesia Foundation - Donation & Social Aid Platform",
    "home.seo.desc": "Sungai Berkat Indonesia Foundation provides education, health, and humanitarian aid for underprivileged communities across Indonesia.",
    "about.seo.title": "About Us - Sungai Berkat Indonesia Foundation",
    "about.seo.desc": "Learn about the history, vision, mission, and team of Sungai Berkat Indonesia Foundation serving communities since 2020.",
    "programs.seo.title": "Our Programs - Education, Health & Social Assistance",
    "programs.seo.desc": "Explore our various assistance programs for education, health, food aid, and disaster relief.",
    "news.seo.title": "News & Activities - Sungai Berkat Foundation",
    "news.seo.desc": "Latest updates on activities, aid distribution, and news from Sungai Berkat Indonesia Foundation.",
    "donate.seo.title": "How to Donate - Sungai Berkat Indonesia Foundation",
    "donate.seo.desc": "Donate through bank transfer, e-wallet, or QRIS. All payment methods available for your convenience.",
    "transparency.seo.title": "Financial Transparency Report - Sungai Berkat Foundation",
    "transparency.seo.desc": "Access financial reports and transparency of donation fund usage. We are committed to full accountability.",
    "contact.seo.title": "Contact Us - Sungai Berkat Indonesia Foundation",
    "contact.seo.desc": "Contact our team for more information, partnerships, or questions about foundation programs.",

    // Header & Navigation
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.programs": "Our Programs",
    "nav.news": "News & Activities",
    "nav.donate": "How to Donate",
    "nav.transparency": "Transparency Report",
    "nav.contact": "Contact",
    "btn.donate": "Donate Now",
    
    // Hero Slider
    "hero.title1": "Sharing Love, Spreading Blessings",
    "hero.subtitle1": "Sungai Berkat Indonesia Foundation is here to help our brothers and sisters in need across Indonesia",
    "hero.title2": "Education for a Brighter Future",
    "hero.subtitle2": "Our scholarship program has helped thousands of underprivileged children achieve their dreams through quality education",
    "hero.title3": "Healthcare is Everyone's Right",
    "hero.subtitle3": "Medical assistance and treatment costs for those who are sick and need immediate help",
    "hero.title4": "24/7 Disaster Response",
    "hero.subtitle4": "Our volunteer team is ready to respond quickly to help natural disaster victims in various regions",
    "hero.title5": "Building Community Together",
    "hero.subtitle5": "Community empowerment through skills training and small business capital assistance",
    "hero.cta": "Start Donating",
    
    // Homepage Stats
    "home.stats.donations": "Total Donations Collected",
    "home.stats.beneficiaries": "Beneficiaries",
    "home.stats.programs": "Active Programs",
    
    // Homepage About Section
    "home.about.title": "About Sungai Berkat Indonesia Foundation",
    "home.about.desc": "We are a social foundation established in 2020 focusing on education, health, and humanitarian aid. With a volunteer network across various regions, we are committed to distributing aid transparently and on target to those most in need.",
    "home.about.cta": "Learn More",
    
    // Homepage Programs
    "home.programs.title": "Our Featured Programs",
    "home.programs.subtitle": "Join our various assistance programs to make a real impact",
    "home.programs.viewall": "View All Programs",
    
    "programs.education.title": "Education Scholarship",
    "programs.education.desc": "Helping underprivileged children access quality education from elementary to university. This program includes tuition fees, books, uniforms, and learning supplies.",
    "programs.healthcare.title": "Medical & Health Assistance",
    "programs.healthcare.desc": "Providing medical treatment, surgery, and healthcare costs for underprivileged patients. Including basic health services and hospital referrals.",
    "programs.poverty.title": "Food & Basic Needs Aid",
    "programs.poverty.desc": "Distribution of grocery packages, food items, and basic needs for low-income families. Monthly routine programs and emergency aid.",
    "programs.disaster.title": "Emergency Disaster Relief",
    "programs.disaster.desc": "Rapid response for natural disaster victims such as floods, earthquakes, landslides, and fires. Distribution of logistical aid, tents, and emergency needs.",
    
    // Homepage Mission Parallax
    "home.mission.title": "Our Mission: Bringing Hope & Change",
    "home.mission.desc": "We believe everyone deserves a decent life. Through our programs, we strive to bring real change and provide hope for a better future.",
    "home.mission.value1": "Love & Empathy",
    "home.mission.value2": "Collaboration",
    "home.mission.value3": "Real Impact",
    
    // Homepage Testimonials
    "home.testimonials.title": "Stories of Those We've Helped",
    "home.testimonials.testimonial1": "Thank God, with the scholarship assistance from Sungai Berkat Foundation, my child could continue school. Now she's in grade 12 and dreams of becoming a teacher. Thank you for this extraordinary support.",
    "home.testimonials.testimonial2": "I suffered from heart disease and needed immediate surgery. My family couldn't afford the hospital costs. The foundation team came and helped with all surgery expenses. I'm very grateful and have now recovered.",
    "home.testimonials.testimonial3": "When major floods hit our village, Sungai Berkat Foundation was the first to arrive with aid. They brought food, clothes, and blankets. We are very grateful for their care.",
    
    // Homepage Quick Donate
    "home.donate.title": "Donate Today",
    "home.donate.subtitle": "Every contribution, no matter how small, makes a big impact",
    "home.donate.custom": "Other amount",
    
    // Homepage Partners
    "home.partners.title": "Our Partners & Supporters",
    
    // Homepage CTA
    "home.cta.title": "Let's Spread Goodness Together",
    "home.cta.subtitle": "Join thousands of donors who have entrusted their assistance through our foundation",
    "home.cta.donate": "Donate Now",
    "home.cta.contact": "Contact Us",
    
    // About Page
    "about.title": "About Sungai Berkat Indonesia Foundation",
    "about.subtitle": "Get to know our journey, vision, and team",
    
    "about.history.title": "Our History",
    "about.history.p1": "Sungai Berkat Indonesia Foundation was established on February 25, 2020, by a group of social activists and community leaders who shared the same vision: creating a more just and prosperous Indonesia. Starting from concerns about many children dropping out of school and families struggling to access basic health services, we began a small movement to help communities around us.",
    "about.history.p2": "Over time, our foundation has grown rapidly thanks to the support of donors and volunteers who continue to increase. From serving just one sub-district in South Tangerang, we have now reached 15 provinces in Indonesia with more than 25 active assistance programs. We have provided aid to more than 15,000 beneficiaries and continue to commit to expanding our reach.",
    "about.history.p3": "Sungai Berkat Indonesia Foundation is officially registered with the Ministry of Law and Human Rights of the Republic of Indonesia, focusing on education, health, humanitarian aid, and community economic empowerment. We operate with principles of full transparency and accountability, with publicly accessible financial reports every quarter.",
    
    "about.vision.title": "Vision",
    "about.vision.content": "To become the leading social foundation in Indonesia that brings real and sustainable change to underprivileged communities through education, health, and economic empowerment programs with wide-reaching impact.",
    
    "about.mission.title": "Mission",
    "about.mission.m1": "Provide quality education access for underprivileged children through scholarship programs and school supply assistance",
    "about.mission.m2": "Provide healthcare services and medical assistance for those in need, including surgical and treatment cost assistance",
    "about.mission.m3": "Distribute food, clothing, and basic needs to low-income families regularly and on target",
    "about.mission.m4": "Provide rapid and coordinated response for natural disaster victims across Indonesia",
    
    "about.values.title": "Our Values",
    "about.values.v1.title": "Love & Empathy",
    "about.values.v1.desc": "We serve with heart and empathy in every situation faced by beneficiaries",
    "about.values.v2.title": "Integrity & Transparency",
    "about.values.v2.desc": "Every incoming fund is managed honestly and reported openly to the public",
    "about.values.v3.title": "Professionalism",
    "about.values.v3.desc": "We work with high standards and responsibility in every program implemented",
    
    "about.legal.title": "Legal Status",
    "about.legal.nopendiri": "Establishment Decree No.",
    "about.legal.npwp": "Tax ID (NPWP)",
    "about.legal.notaris": "Notary Deed",
    "about.legal.akta": "Deed No.",
    
    "about.team.title": "Management Structure",
    "about.team.chairman": "Foundation Chairman",
    "about.team.treasurer": "Treasurer",
    "about.team.secretary": "Secretary",
    
    // Programs Page
    "programs.title": "Our Programs",
    "programs.subtitle": "Various assistance programs we run to make a real impact",
    "programs.active": "Active Programs",
    "programs.beneficiaries": "Beneficiaries",
    "programs.donated": "Funds Distributed",
    
    // News Page
    "news.title": "News & Activities",
    "news.subtitle": "Latest updates on aid distribution activities and foundation programs",
    "news.item1.title": "Scholarship Distribution for 100 Outstanding Students",
    "news.item1.desc": "Sungai Berkat Indonesia Foundation distributed scholarships to 100 outstanding students from underprivileged families in Jakarta, Tangerang, and Bekasi. Scholarships cover full school fees for 1 year.",
    "news.item2.title": "Heart Surgery Assistance for Underprivileged Patient",
    "news.item2.desc": "Our medical team successfully facilitated heart surgery for Mr. Ahmad who needed immediate action. Thank God the surgery went smoothly and the patient is in recovery.",
    "news.item3.title": "Distribution of 500 Food Packages for Low-Income Residents",
    "news.item3.desc": "During Ramadan, our foundation distributed 500 food packages to low-income families in South Tangerang and South Jakarta areas.",
    "news.item4.title": "Flash Flood Emergency Response in Lebak Banten",
    "news.item4.desc": "Our volunteer team immediately went to the flash flood location in Lebak, Banten. We distributed logistical aid, ready-to-eat meals, clean water, and emergency tents for victims.",
    "news.item5.title": "Skills Training for 50 Housewives",
    "news.item5.desc": "Economic empowerment program through cake making and handicraft training for 50 housewives. This program is accompanied by small business capital assistance.",
    "news.newsletter.title": "Subscribe to Our Newsletter",
    "news.newsletter.subtitle": "Get activity updates and latest news directly to your email",
    "news.newsletter.placeholder": "Enter your email",
    "news.newsletter.subscribe": "Subscribe",
    
    // Donate Page
    "donate.title": "How to Donate",
    "donate.subtitle": "Donate through various available payment methods",
    "donate.tabs.bank": "Bank Transfer",
    "donate.tabs.ewallet": "E-Wallet",
    "donate.tabs.qris": "QRIS",
    "donate.bank.atas": "Account Name",
    "donate.bank.norek": "Account Number",
    "donate.copy": "Copy",
    "donate.copied": "Copied!",
    "donate.ewallet.atas": "Account Name",
    "donate.qris.title": "Scan QRIS to Donate",
    "donate.qris.desc": "Use your favorite mobile banking or e-wallet app to scan the QRIS code below",
    "donate.qris.scan": "Scan QRIS code with your payment app",
    "donate.instructions.title": "How to Donate",
    "donate.instructions.step1": "Choose your preferred payment method (Bank Transfer, E-Wallet, or QRIS)",
    "donate.instructions.step2": "Transfer according to the amount you want to donate to the listed account/number",
    "donate.instructions.step3": "Send proof of transfer to our WhatsApp at +62 812-3456-7890 or email to donasi@sungaiberkat.org",
    "donate.instructions.step4": "Our team will confirm receipt of your donation and send an official receipt",
    "donate.contact.title": "Need Help?",
    "donate.contact.desc": "If you have questions or need assistance with the donation process, don't hesitate to contact us:",
    
    // Transparency Page
    "transparency.title": "Financial Transparency Report",
    "transparency.subtitle": "We are committed to full transparency in managing donation funds",
    "transparency.overview.title": "2025 Financial Summary",
    "transparency.overview.totalIncome": "Total Donation Revenue",
    "transparency.overview.programSpending": "Allocation for Programs",
    "transparency.overview.ofTotal": "of total funds",
    "transparency.overview.beneficiaries": "Beneficiaries",
    "transparency.breakdown.title": "Fund Usage Details",
    "transparency.breakdown.programs": "Assistance Programs",
    "transparency.breakdown.operational": "Operational",
    "transparency.breakdown.fundraising": "Fundraising",
    "transparency.reports.title": "Download Financial Reports",
    "transparency.reports.financial": "Financial Report",
    "transparency.reports.download": "Download PDF",
    "transparency.audit.title": "Independent Audit",
    "transparency.audit.desc": "Our financial reports are audited by independent public accountants and comply with Indonesian accounting standards.",
    "transparency.audit.auditor": "Auditor",
    
    // Contact Page
    "contact.title": "Contact Us",
    "contact.subtitle": "We are here to answer questions and serve you",
    "contact.info.address": "Office Address",
    "contact.info.phone": "Phone",
    "contact.info.email": "Email",
    "contact.info.hours": "Operating Hours",
    "contact.info.weekdays": "Monday - Friday",
    "contact.info.weekend": "Saturday - Sunday",
    "contact.info.closed": "Closed",
    "contact.form.title": "Send Us a Message",
    "contact.form.name": "Full Name",
    "contact.form.namePlaceholder": "Enter your full name",
    "contact.form.email": "Email",
    "contact.form.emailPlaceholder": "name@email.com",
    "contact.form.subject": "Subject",
    "contact.form.subjectPlaceholder": "Your message topic",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Write your message here...",
    "contact.form.send": "Send Message",
    "contact.map.title": "Our Office Location",
    
    // Common
    "common.readmore": "Read More",
    "common.learnmore": "Learn More",
    "common.loading": "Loading...",
    "common.submit": "Submit",
    "common.readMore": "Read More",
    "common.learnMore": "Learn More",
  },
};
</file_contents>
