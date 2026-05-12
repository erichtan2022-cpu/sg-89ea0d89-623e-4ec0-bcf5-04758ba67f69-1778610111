import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSlider } from "@/components/HeroSlider";
import { CounterAnimation } from "@/components/CounterAnimation";
import { ProgramCard } from "@/components/ProgramCard";
import { ParallaxSection } from "@/components/ParallaxSection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Heart, Users, Target, TrendingUp, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const { t } = useLanguage();
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const testimonials = [
    { key: "testimonial1", author: "Ibu Siti Nurhaliza", role: "Penerima Bantuan Pendidikan" },
    { key: "testimonial2", author: "Pak Ahmad Wijaya", role: "Penerima Bantuan Medis" },
    { key: "testimonial3", author: "Keluarga Budi", role: "Penerima Bantuan Bencana" },
  ];

  const partners = [
    "PT Maju Bersama", "Bank Mandiri", "Tokopedia", "Gojek", "Grab", "Shopee", "BCA", "BNI"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <>
      <SEO
        title={t("home.seo.title")}
        description={t("home.seo.desc")}
      />
      <Header />
      <main>
        {/* Hero Slider */}
        <HeroSlider />

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-b from-white to-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              <div className="text-center space-y-3 animate-[fadeIn_0.8s_ease-out]">
                <div className="flex justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <CounterAnimation end={2500} suffix="+" />
                <p className="text-muted-foreground font-medium">{t("home.stats.donations")}</p>
              </div>
              <div className="text-center space-y-3 animate-[fadeIn_0.8s_ease-out_0.2s_both]">
                <div className="flex justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <Users className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <CounterAnimation end={15000} suffix="+" />
                <p className="text-muted-foreground font-medium">{t("home.stats.beneficiaries")}</p>
              </div>
              <div className="text-center space-y-3 animate-[fadeIn_0.8s_ease-out_0.4s_both]">
                <div className="flex justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <CounterAnimation end={25} suffix="+" />
                <p className="text-muted-foreground font-medium">{t("home.stats.programs")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                {t("home.about.title")}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("home.about.desc")}
              </p>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <Link href="/about">{t("home.about.cta")}</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Programs */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {t("home.programs.title")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t("home.programs.subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <ProgramCard
                slug="beasiswa-pendidikan"
                titleKey="programs.education.title"
                descKey="programs.education.desc"
                image="/generated/hero-education.png"
                progress={68}
                collected="Rp 340 Juta"
                target="Rp 500 Juta"
              />
              <ProgramCard
                slug="bantuan-medis"
                titleKey="programs.healthcare.title"
                descKey="programs.healthcare.desc"
                image="/generated/hero-healthcare.png"
                progress={45}
                collected="Rp 225 Juta"
                target="Rp 500 Juta"
              />
              <ProgramCard
                slug="bantuan-pangan"
                titleKey="programs.poverty.title"
                descKey="programs.poverty.desc"
                image="/generated/hero-poverty-relief.png"
                progress={82}
                collected="Rp 410 Juta"
                target="Rp 500 Juta"
              />
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/programs">{t("home.programs.viewall")}</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Mission Parallax */}
        <ParallaxSection backgroundImage="/generated/hero-community.png">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center text-white space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                {t("home.mission.title")}
              </h2>
              <p className="text-lg leading-relaxed text-white/95">
                {t("home.mission.desc")}
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <div className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full">
                  <Heart className="h-5 w-5" />
                  <span className="font-medium">{t("home.mission.value1")}</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full">
                  <Users className="h-5 w-5" />
                  <span className="font-medium">{t("home.mission.value2")}</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full">
                  <TrendingUp className="h-5 w-5" />
                  <span className="font-medium">{t("home.mission.value3")}</span>
                </div>
              </div>
            </div>
          </div>
        </ParallaxSection>

        {/* Testimonials */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {t("home.testimonials.title")}
              </h2>
            </div>

            <div className="max-w-4xl mx-auto relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-opacity duration-500 ${
                    index === testimonialIndex ? "opacity-100" : "opacity-0 absolute inset-0"
                  }`}
                >
                  <Card className="p-8 md:p-12 shadow-lg">
                    <Quote className="h-12 w-12 text-accent mb-6" />
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      "{t(`home.testimonials.${testimonial.key}`)}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                        {testimonial.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}

              <div className="flex justify-center gap-3 mt-8">
                <button
                  onClick={() => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-muted/70 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-muted/70 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Donate */}
        <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto">
              <Card className="p-8 shadow-xl">
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                      <Heart className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {t("home.donate.title")}
                  </h2>
                  <p className="text-muted-foreground">
                    {t("home.donate.subtitle")}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {["50000", "100000", "250000", "500000"].map((amount) => (
                      <button
                        key={amount}
                        className="px-4 py-3 border-2 border-muted rounded-lg font-semibold text-foreground hover:border-primary hover:bg-primary/5 transition-colors"
                      >
                        Rp {parseInt(amount).toLocaleString("id-ID")}
                      </button>
                    ))}
                  </div>
                  <Input
                    type="number"
                    placeholder={t("home.donate.custom")}
                    className="text-lg"
                  />
                  <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                    <Link href="/donate">{t("btn.donate")}</Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Partners Marquee */}
        <section className="py-12 bg-muted/20 overflow-hidden">
          <div className="container mx-auto px-4 mb-8">
            <h3 className="text-center font-heading text-xl font-semibold text-muted-foreground">
              {t("home.partners.title")}
            </h3>
          </div>
          <div className="relative">
            <div className="flex animate-[marquee_30s_linear_infinite] gap-12">
              {[...partners, ...partners].map((partner, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center min-w-[200px] h-20 px-8 bg-white rounded-lg shadow-sm"
                >
                  <span className="font-heading font-semibold text-muted-foreground whitespace-nowrap">
                    {partner}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Parallax */}
        <ParallaxSection backgroundImage="/generated/hero-disaster-relief.png">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center text-white space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                {t("home.cta.title")}
              </h2>
              <p className="text-lg text-white/95">
                {t("home.cta.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  <Link href="/donate">{t("home.cta.donate")}</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Link href="/contact">{t("home.cta.contact")}</Link>
                </Button>
              </div>
            </div>
          </div>
        </ParallaxSection>
      </main>
      <Footer />
      <WhatsAppButton />

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </>
  );
}