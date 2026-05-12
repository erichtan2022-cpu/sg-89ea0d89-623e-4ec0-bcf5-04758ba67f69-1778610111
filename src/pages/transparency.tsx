import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, TrendingUp, PieChart, DollarSign, Users } from "lucide-react";

export default function Transparency() {
  const { t } = useLanguage();

  const reports = [
    { year: 2026, quarter: "Q1", file: "laporan-keuangan-2026-q1.pdf" },
    { year: 2025, quarter: "Q4", file: "laporan-keuangan-2025-q4.pdf" },
    { year: 2025, quarter: "Q3", file: "laporan-keuangan-2025-q3.pdf" },
    { year: 2025, quarter: "Q2", file: "laporan-keuangan-2025-q2.pdf" },
  ];

  return (
    <>
      <SEO
        title={t("transparency.seo.title")}
        description={t("transparency.seo.desc")}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-b from-primary/5 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <FileText className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t("transparency.title")}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t("transparency.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* Financial Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-12 text-center">
              {t("transparency.overview.title")}
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
              <Card className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t("transparency.overview.totalIncome")}</p>
                <p className="font-heading text-3xl font-bold text-primary">Rp 3,2 M</p>
                <p className="text-xs text-muted-foreground mt-2">2025</p>
              </Card>

              <Card className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <PieChart className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t("transparency.overview.programSpending")}</p>
                <p className="font-heading text-3xl font-bold text-accent">87%</p>
                <p className="text-xs text-muted-foreground mt-2">{t("transparency.overview.ofTotal")}</p>
              </Card>

              <Card className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t("transparency.overview.beneficiaries")}</p>
                <p className="font-heading text-3xl font-bold text-foreground">15,000+</p>
                <p className="text-xs text-muted-foreground mt-2">2025</p>
              </Card>
            </div>

            <Card className="p-8 max-w-4xl mx-auto">
              <h3 className="font-heading text-xl font-bold text-foreground mb-6">
                {t("transparency.breakdown.title")}
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{t("transparency.breakdown.programs")}</span>
                    <span className="font-semibold text-primary">87%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "87%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{t("transparency.breakdown.operational")}</span>
                    <span className="font-semibold text-accent">10%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: "10%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{t("transparency.breakdown.fundraising")}</span>
                    <span className="font-semibold text-muted-foreground">3%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-muted-foreground rounded-full" style={{ width: "3%" }} />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Financial Reports */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8 text-center">
                {t("transparency.reports.title")}
              </h2>
              <div className="space-y-4">
                {reports.map((report, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <FileText className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-foreground">
                            {t("transparency.reports.financial")} {report.year} - {report.quarter}
                          </h3>
                          <p className="text-sm text-muted-foreground">PDF, 2.4 MB</p>
                        </div>
                      </div>
                      <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" />
                        {t("transparency.reports.download")}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Audit Info */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                {t("transparency.audit.title")}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t("transparency.audit.desc")}
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-semibold text-primary">
                  {t("transparency.audit.auditor")}: KAP Surya & Partners
                </span>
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