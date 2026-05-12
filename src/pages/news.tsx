import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function News() {
  const { t } = useLanguage();

  const newsItems = [
    {
      id: 1,
      titleKey: "news.item1.title",
      descKey: "news.item1.desc",
      date: "15 April 2026",
      author: "Tim Yayasan",
      image: "/generated/hero-education.png",
      category: "Pendidikan",
    },
    {
      id: 2,
      titleKey: "news.item2.title",
      descKey: "news.item2.desc",
      date: "28 Maret 2026",
      author: "Tim Yayasan",
      image: "/generated/hero-healthcare.png",
      category: "Kesehatan",
    },
    {
      id: 3,
      titleKey: "news.item3.title",
      descKey: "news.item3.desc",
      date: "10 Maret 2026",
      author: "Tim Yayasan",
      image: "/generated/hero-poverty-relief.png",
      category: "Bantuan Pangan",
    },
    {
      id: 4,
      titleKey: "news.item4.title",
      descKey: "news.item4.desc",
      date: "22 Februari 2026",
      author: "Tim Yayasan",
      image: "/generated/hero-disaster-relief.png",
      category: "Bencana",
    },
    {
      id: 5,
      titleKey: "news.item5.title",
      descKey: "news.item5.desc",
      date: "5 Februari 2026",
      author: "Tim Yayasan",
      image: "/generated/hero-community.png",
      category: "Pemberdayaan",
    },
  ];

  return (
    <>
      <SEO
        title={t("news.seo.title")}
        description={t("news.seo.desc")}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-b from-primary/5 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t("news.title")}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t("news.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsItems.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 hover:scale-105"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{item.author}</span>
                      </div>
                    </div>
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      {item.category}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {t(item.titleKey)}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3">
                      {t(item.descKey)}
                    </p>
                    <Button variant="ghost" className="p-0 h-auto font-semibold text-primary hover:text-primary/80">
                      {t("common.readMore")}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
          <div className="container mx-auto px-4">
            <Card className="p-8 md:p-12 max-w-3xl mx-auto text-center">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                {t("news.newsletter.title")}
              </h2>
              <p className="text-muted-foreground mb-8">
                {t("news.newsletter.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder={t("news.newsletter.placeholder")}
                  className="flex-1 px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button className="bg-primary hover:bg-primary/90">
                  {t("news.newsletter.subscribe")}
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}