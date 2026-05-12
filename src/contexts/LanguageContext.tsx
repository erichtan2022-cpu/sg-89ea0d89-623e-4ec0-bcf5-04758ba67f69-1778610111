import { createContext, useContext, useState, useEffect, ReactNode } from "react";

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
    // Header
    "nav.home": "Beranda",
    "nav.about": "Tentang Kami",
    "nav.programs": "Program Kami",
    "nav.news": "Berita & Kegiatan",
    "nav.donate": "Cara Berdonasi",
    "nav.transparency": "Laporan Transparansi",
    "nav.contact": "Kontak",
    "btn.donate": "Donasi Sekarang",
    
    // Hero
    "hero.title1": "Berbagi Kasih, Menyebarkan Berkat",
    "hero.subtitle1": "Yayasan Sungai Berkat Indonesia hadir untuk memberikan bantuan kepada mereka yang membutuhkan",
    "hero.title2": "Pendidikan untuk Semua",
    "hero.subtitle2": "Beasiswa bagi anak-anak kurang mampu untuk meraih masa depan yang lebih cerah",
    "hero.title3": "Bantuan Kesehatan",
    "hero.subtitle3": "Dukungan medis bagi yang sakit dan memerlukan perawatan",
    "hero.title4": "Siaga Bencana",
    "hero.subtitle4": "Respons cepat untuk korban bencana alam di seluruh Indonesia",
    "hero.cta": "Mulai Berdonasi",
    
    // Stats
    "stats.donations": "Total Donasi Terkumpul",
    "stats.beneficiaries": "Penerima Manfaat",
    "stats.programs": "Program Berjalan",
    
    // Quick Donate
    "donate.title": "Donasi Cepat",
    "donate.subtitle": "Pilih program yang ingin Anda dukung",
    "donate.select": "Pilih Program",
    "donate.amount": "Jumlah Donasi",
    "donate.name": "Nama Lengkap",
    "donate.email": "Email",
    "donate.phone": "Nomor Telepon",
    "donate.message": "Pesan (Opsional)",
    "donate.submit": "Lanjutkan Donasi",
    
    // Programs
    "programs.title": "Program Kami",
    "programs.subtitle": "Bergabunglah dalam berbagai program bantuan yang kami jalankan",
    "programs.education": "Beasiswa Pendidikan",
    "programs.education.desc": "Membantu anak-anak kurang mampu mendapatkan akses pendidikan yang layak",
    "programs.poverty": "Bantuan Kaum Miskin",
    "programs.poverty.desc": "Memberikan bantuan kebutuhan pokok bagi keluarga prasejahtera",
    "programs.health": "Bantuan Medis",
    "programs.health.desc": "Dukungan biaya pengobatan untuk yang sakit dan membutuhkan",
    "programs.disaster": "Bantuan Bencana",
    "programs.disaster.desc": "Respons cepat untuk korban bencana alam di Indonesia",
    "programs.viewdetail": "Lihat Detail",
    "programs.progress": "Terkumpul",
    
    // Testimonials
    "testimonials.title": "Kisah Mereka",
    "testimonials.subtitle": "Testimoni dari penerima manfaat program kami",
    
    // Footer
    "footer.about": "Tentang Yayasan",
    "footer.about.desc": "Yayasan Sungai Berkat Indonesia adalah organisasi sosial yang berfokus pada pendidikan, kesehatan, dan bantuan kemanusiaan.",
    "footer.quicklinks": "Tautan Cepat",
    "footer.programs": "Program Kami",
    "footer.contact": "Kontak Kami",
    "footer.address": "Alamat",
    "footer.phone": "Telepon",
    "footer.email": "Email",
    "footer.follow": "Ikuti Kami",
    "footer.newsletter": "Newsletter",
    "footer.newsletter.desc": "Dapatkan update terbaru tentang program kami",
    "footer.newsletter.placeholder": "Masukkan email Anda",
    "footer.newsletter.submit": "Berlangganan",
    "footer.copyright": "© 2026 Yayasan Sungai Berkat Indonesia. Hak Cipta Dilindungi.",
    
    // About
    "about.history.title": "Sejarah Kami",
    "about.vision.title": "Visi & Misi",
    "about.legal.title": "Legalitas",
    "about.team.title": "Tim Kami",
    
    // Contact
    "contact.title": "Hubungi Kami",
    "contact.subtitle": "Kami siap melayani Anda",
    "contact.form.title": "Kirim Pesan",
    "contact.form.subject": "Subjek",
    "contact.form.message": "Pesan",
    "contact.form.send": "Kirim Pesan",
    
    // Common
    "common.readmore": "Baca Selengkapnya",
    "common.learnmore": "Pelajari Lebih Lanjut",
    "common.loading": "Memuat...",
    "common.submit": "Kirim",
  },
  en: {
    // Header
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.programs": "Our Programs",
    "nav.news": "News & Activities",
    "nav.donate": "How to Donate",
    "nav.transparency": "Transparency Report",
    "nav.contact": "Contact",
    "btn.donate": "Donate Now",
    
    // Hero
    "hero.title1": "Sharing Love, Spreading Blessings",
    "hero.subtitle1": "Sungai Berkat Indonesia Foundation is here to help those in need",
    "hero.title2": "Education for All",
    "hero.subtitle2": "Scholarships for underprivileged children to achieve a brighter future",
    "hero.title3": "Healthcare Assistance",
    "hero.subtitle3": "Medical support for the sick and those in need of care",
    "hero.title4": "Disaster Relief",
    "hero.subtitle4": "Rapid response for natural disaster victims across Indonesia",
    "hero.cta": "Start Donating",
    
    // Stats
    "stats.donations": "Total Donations Collected",
    "stats.beneficiaries": "Beneficiaries",
    "stats.programs": "Active Programs",
    
    // Quick Donate
    "donate.title": "Quick Donation",
    "donate.subtitle": "Choose the program you want to support",
    "donate.select": "Select Program",
    "donate.amount": "Donation Amount",
    "donate.name": "Full Name",
    "donate.email": "Email",
    "donate.phone": "Phone Number",
    "donate.message": "Message (Optional)",
    "donate.submit": "Continue Donation",
    
    // Programs
    "programs.title": "Our Programs",
    "programs.subtitle": "Join our various assistance programs",
    "programs.education": "Education Scholarship",
    "programs.education.desc": "Helping underprivileged children access quality education",
    "programs.poverty": "Poverty Assistance",
    "programs.poverty.desc": "Providing basic needs for low-income families",
    "programs.health": "Medical Assistance",
    "programs.health.desc": "Supporting medical costs for the sick and needy",
    "programs.disaster": "Disaster Relief",
    "programs.disaster.desc": "Rapid response for natural disaster victims in Indonesia",
    "programs.viewdetail": "View Details",
    "programs.progress": "Collected",
    
    // Testimonials
    "testimonials.title": "Their Stories",
    "testimonials.subtitle": "Testimonials from our program beneficiaries",
    
    // Footer
    "footer.about": "About Foundation",
    "footer.about.desc": "Sungai Berkat Indonesia Foundation is a social organization focused on education, health, and humanitarian aid.",
    "footer.quicklinks": "Quick Links",
    "footer.programs": "Our Programs",
    "footer.contact": "Contact Us",
    "footer.address": "Address",
    "footer.phone": "Phone",
    "footer.email": "Email",
    "footer.follow": "Follow Us",
    "footer.newsletter": "Newsletter",
    "footer.newsletter.desc": "Get the latest updates about our programs",
    "footer.newsletter.placeholder": "Enter your email",
    "footer.newsletter.submit": "Subscribe",
    "footer.copyright": "© 2026 Sungai Berkat Indonesia Foundation. All Rights Reserved.",
    
    // About
    "about.history.title": "Our History",
    "about.vision.title": "Vision & Mission",
    "about.legal.title": "Legal Status",
    "about.team.title": "Our Team",
    
    // Contact
    "contact.title": "Contact Us",
    "contact.subtitle": "We are here to serve you",
    "contact.form.title": "Send Message",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.send": "Send Message",
    
    // Common
    "common.readmore": "Read More",
    "common.learnmore": "Learn More",
    "common.loading": "Loading...",
    "common.submit": "Submit",
  },
};