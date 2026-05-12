import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ProgramCard } from "@/components/ProgramCard";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function Programs() {
  const { t } = useLanguage();

  const programs = [
    {
      slug: "beasiswa-pendidikan",
      titleKey: "programs.education.title",
      descKey: "programs.education.desc",
      image: "/generated/hero-education.png",
      progress: 68,
      collected: "Rp 340 Juta",
      target: "Rp 500 Juta",
    },
    {
      slug: "bantuan-medis",
      titleKey: "programs.healthcare.title",
      descKey: "programs.healthcare.desc",
      image: "/generated/hero-healthcare.png",
      progress: 45,
      collected: "Rp 225 Juta",
      target: "Rp 500 Juta",
    },
    {
      slug: "bantuan-pangan",
      titleKey: "programs.poverty.title",
      descKey: "programs.poverty.desc",
      image: "/generated/hero-poverty-relief.png",
      progress: 82,
      collected: "Rp 410 Juta",
      target: "Rp 500 Juta",
    },
    {
      slug: "bantuan-bencana",
      titleKey: "programs.disaster.title",
      descKey: "programs.disaster.desc",
      image: "/generated/hero-disaster-relief.png",
      progress: 55,
      collected: "Rp 275 Juta",
      target: "Rp 500 Juta",
    },
    {
      slug: "pemberdayaan-ekonomi",
      titleKey: "programs.empowerment.title",
      descKey: "programs.empowerment.desc",
      image: "/generated/hero-community.png",
      progress: 38,
      collected: "Rp 190 Juta",
      target: "Rp 500 Juta",
    },
  ];

  return (
    <>
      <SEO
        title={t("programs.seo.title")}
        description={t("programs.seo.desc")}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-b from-primary/5 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t("programs.title")}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t("programs.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program) => (
                <ProgramCard key={program.slug} {...program} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <div className="flex justify-center mb-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
                  <Heart className="h-10 w-10 text-accent" />
                </div>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                {t("programs.cta.title")}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t("programs.cta.subtitle")}
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  {t("btn.donate")}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}