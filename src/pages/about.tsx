import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Heart, Users, Target, Award, FileText, Building2 } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title={t("about.seo.title")}
        description={t("about.seo.desc")}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-b from-primary/5 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t("about.title")}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t("about.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8 text-center">
                {t("about.history.title")}
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
                <p>{t("about.history.p1")}</p>
                <p>{t("about.history.p2")}</p>
                <p>{t("about.history.p3")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    {t("about.vision.title")}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {t("about.vision.content")}
                </p>
              </Card>

              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    {t("about.mission.title")}
                  </h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold flex-shrink-0 mt-0.5">1</span>
                    <span>{t("about.mission.m1")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold flex-shrink-0 mt-0.5">2</span>
                    <span>{t("about.mission.m2")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold flex-shrink-0 mt-0.5">3</span>
                    <span>{t("about.mission.m3")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold flex-shrink-0 mt-0.5">4</span>
                    <span>{t("about.mission.m4")}</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-12 text-center">
              {t("about.values.title")}
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold">{t("about.values.v1.title")}</h3>
                <p className="text-muted-foreground">{t("about.values.v1.desc")}</p>
              </div>
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <Users className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold">{t("about.values.v2.title")}</h3>
                <p className="text-muted-foreground">{t("about.values.v2.desc")}</p>
              </div>
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold">{t("about.values.v3.title")}</h3>
                <p className="text-muted-foreground">{t("about.values.v3.desc")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Status */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8 text-center">
                {t("about.legal.title")}
              </h2>
              <Card className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">{t("about.legal.nopendiri")}</p>
                      <p className="text-sm text-muted-foreground">AHU-0002956.AH.01.04.Tahun 2020</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">{t("about.legal.npwp")}</p>
                      <p className="text-sm text-muted-foreground">32.173.609.6-018.000</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">{t("about.legal.notaris")}</p>
                      <p className="text-sm text-muted-foreground">Notaris Asep Mulyana, S.H., M.Kn</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">{t("about.legal.akta")}</p>
                      <p className="text-sm text-muted-foreground">No. 07 tanggal 25 Februari 2020</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Team Structure */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-12 text-center">
              {t("about.team.title")}
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white font-heading text-2xl font-bold">
                    P
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">Pdt. Edi Sumarno</h3>
                    <p className="text-muted-foreground">{t("about.team.chairman")}</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground font-heading text-2xl font-bold">
                    D
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">Dra. Lily Suryani</h3>
                    <p className="text-muted-foreground">{t("about.team.treasurer")}</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary font-heading text-2xl font-bold">
                    A
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">Agus Santoso, S.E.</h3>
                    <p className="text-muted-foreground">{t("about.team.secretary")}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}