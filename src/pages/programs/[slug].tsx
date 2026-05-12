import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, Users, Target, Calendar } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function ProgramDetail() {
  const { t } = useLanguage();
  const router = useRouter();
  const { slug } = router.query;

  const programData: Record<string, any> = {
    "beasiswa-pendidikan": {
      titleKey: "programs.education.title",
      image: "/generated/hero-education.png",
      progress: 68,
      collected: "Rp 340 Juta",
      target: "Rp 500 Juta",
      beneficiaries: "2,500+",
      descKey: "programs.education.fulldesc",
      impact: ["programs.education.impact1", "programs.education.impact2", "programs.education.impact3"],
    },
    "bantuan-medis": {
      titleKey: "programs.healthcare.title",
      image: "/generated/hero-healthcare.png",
      progress: 45,
      collected: "Rp 225 Juta",
      target: "Rp 500 Juta",
      beneficiaries: "1,800+",
      descKey: "programs.healthcare.fulldesc",
      impact: ["programs.healthcare.impact1", "programs.healthcare.impact2", "programs.healthcare.impact3"],
    },
    "bantuan-pangan": {
      titleKey: "programs.poverty.title",
      image: "/generated/hero-poverty-relief.png",
      progress: 82,
      collected: "Rp 410 Juta",
      target: "Rp 500 Juta",
      beneficiaries: "5,000+",
      descKey: "programs.poverty.fulldesc",
      impact: ["programs.poverty.impact1", "programs.poverty.impact2", "programs.poverty.impact3"],
    },
    "bantuan-bencana": {
      titleKey: "programs.disaster.title",
      image: "/generated/hero-disaster-relief.png",
      progress: 55,
      collected: "Rp 275 Juta",
      target: "Rp 500 Juta",
      beneficiaries: "3,200+",
      descKey: "programs.disaster.fulldesc",
      impact: ["programs.disaster.impact1", "programs.disaster.impact2", "programs.disaster.impact3"],
    },
    "pemberdayaan-ekonomi": {
      titleKey: "programs.empowerment.title",
      image: "/generated/hero-community.png",
      progress: 38,
      collected: "Rp 190 Juta",
      target: "Rp 500 Juta",
      beneficiaries: "1,200+",
      descKey: "programs.empowerment.fulldesc",
      impact: ["programs.empowerment.impact1", "programs.empowerment.impact2", "programs.empowerment.impact3"],
    },
  };

  const program = slug && typeof slug === "string" ? programData[slug] : null;

  if (!program) {
    return null;
  }

  return (
    <>
      <SEO
        title={`${t(program.titleKey)} - ${t("site.name")}`}
        description={t(program.descKey)}
      />
      <Header />
      <main>
        {/* Hero Image */}
        <section className="relative h-96">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${program.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
          <div className="relative h-full container mx-auto px-4 flex items-end pb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
              {t(program.titleKey)}
            </h1>
          </div>
        </section>

        {/* Progress Card */}
        <section className="py-12 bg-white -mt-12 relative z-10">
          <div className="container mx-auto px-4">
            <Card className="p-8 shadow-xl max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{t("programs.detail.target")}</p>
                  <p className="font-heading text-2xl font-bold text-foreground">{program.target}</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                      <Heart className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{t("programs.detail.collected")}</p>
                  <p className="font-heading text-2xl font-bold text-accent">{program.collected}</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{t("programs.detail.beneficiaries")}</p>
                  <p className="font-heading text-2xl font-bold text-foreground">{program.beneficiaries}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("programs.progress")}</span>
                  <span className="font-semibold text-primary">{program.progress}%</span>
                </div>
                <Progress value={program.progress} className="h-3" />
              </div>

              <Button asChild size="lg" className="w-full mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  {t("btn.donate")}
                </Link>
              </Button>
            </Card>
          </div>
        </section>

        {/* Description */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">
                {t("programs.detail.about")}
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>{t(program.descKey)}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8">
                {t("programs.detail.impact")}
              </h2>
              <div className="space-y-4">
                {program.impact.map((impactKey: string, index: number) => (
                  <Card key={index} className="p-6 flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-muted-foreground flex-1">{t(impactKey)}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}