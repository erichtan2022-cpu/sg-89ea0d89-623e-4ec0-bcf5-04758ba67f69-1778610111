import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, CreditCard, Building2, Smartphone, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Donate() {
  const { t } = useLanguage();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <>
      <SEO
        title={t("donate.seo.title")}
        description={t("donate.seo.desc")}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-b from-accent/10 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
                  <Heart className="h-10 w-10 text-accent" />
                </div>
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t("donate.title")}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t("donate.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Tabs defaultValue="bank" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="bank" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    {t("donate.tabs.bank")}
                  </TabsTrigger>
                  <TabsTrigger value="ewallet" className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    {t("donate.tabs.ewallet")}
                  </TabsTrigger>
                  <TabsTrigger value="qris" className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    {t("donate.tabs.qris")}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="bank">
                  <div className="space-y-6">
                    <Card className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <Building2 className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-heading text-lg font-bold text-foreground">Bank Mandiri</h3>
                            <p className="text-sm text-muted-foreground">{t("donate.bank.atas")}: Yayasan Sungai Berkat Indonesia</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{t("donate.bank.norek")}</p>
                          <p className="font-mono text-2xl font-bold text-foreground">1320015656666</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard("1320015656666", "mandiri")}
                        >
                          {copiedField === "mandiri" ? (
                            <><Check className="h-4 w-4 mr-2" /> {t("donate.copied")}</>
                          ) : (
                            <><Copy className="h-4 w-4 mr-2" /> {t("donate.copy")}</>
                          )}
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <Building2 className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-heading text-lg font-bold text-foreground">Bank BCA</h3>
                            <p className="text-sm text-muted-foreground">{t("donate.bank.atas")}: Yayasan Sungai Berkat Indonesia</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{t("donate.bank.norek")}</p>
                          <p className="font-mono text-2xl font-bold text-foreground">7950333888</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard("7950333888", "bca")}
                        >
                          {copiedField === "bca" ? (
                            <><Check className="h-4 w-4 mr-2" /> {t("donate.copied")}</>
                          ) : (
                            <><Copy className="h-4 w-4 mr-2" /> {t("donate.copy")}</>
                          )}
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <Building2 className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-heading text-lg font-bold text-foreground">Bank BNI</h3>
                            <p className="text-sm text-muted-foreground">{t("donate.bank.atas")}: Yayasan Sungai Berkat Indonesia</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{t("donate.bank.norek")}</p>
                          <p className="font-mono text-2xl font-bold text-foreground">0451234567</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard("0451234567", "bni")}
                        >
                          {copiedField === "bni" ? (
                            <><Check className="h-4 w-4 mr-2" /> {t("donate.copied")}</>
                          ) : (
                            <><Copy className="h-4 w-4 mr-2" /> {t("donate.copy")}</>
                          )}
                        </Button>
                      </div>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="ewallet">
                  <div className="space-y-6">
                    <Card className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                          <Smartphone className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-foreground">GoPay</h3>
                          <p className="text-sm text-muted-foreground">{t("donate.ewallet.atas")}: Yayasan Sungai Berkat</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-mono text-xl font-bold text-foreground">0812-3456-7890</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard("081234567890", "gopay")}
                        >
                          {copiedField === "gopay" ? (
                            <><Check className="h-4 w-4 mr-2" /> {t("donate.copied")}</>
                          ) : (
                            <><Copy className="h-4 w-4 mr-2" /> {t("donate.copy")}</>
                          )}
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                          <Smartphone className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-foreground">OVO</h3>
                          <p className="text-sm text-muted-foreground">{t("donate.ewallet.atas")}: Yayasan Sungai Berkat</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-mono text-xl font-bold text-foreground">0812-3456-7890</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard("081234567890", "ovo")}
                        >
                          {copiedField === "ovo" ? (
                            <><Check className="h-4 w-4 mr-2" /> {t("donate.copied")}</>
                          ) : (
                            <><Copy className="h-4 w-4 mr-2" /> {t("donate.copy")}</>
                          )}
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                          <Smartphone className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-foreground">Dana</h3>
                          <p className="text-sm text-muted-foreground">{t("donate.ewallet.atas")}: Yayasan Sungai Berkat</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-mono text-xl font-bold text-foreground">0812-3456-7890</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard("081234567890", "dana")}
                        >
                          {copiedField === "dana" ? (
                            <><Check className="h-4 w-4 mr-2" /> {t("donate.copied")}</>
                          ) : (
                            <><Copy className="h-4 w-4 mr-2" /> {t("donate.copy")}</>
                          )}
                        </Button>
                      </div>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="qris">
                  <Card className="p-8 text-center">
                    <div className="flex justify-center mb-6">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <CreditCard className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                      {t("donate.qris.title")}
                    </h3>
                    <p className="text-muted-foreground mb-8">
                      {t("donate.qris.desc")}
                    </p>
                    <div className="inline-block p-8 bg-white border-4 border-muted rounded-2xl shadow-lg">
                      <div className="w-64 h-64 bg-muted/30 flex items-center justify-center rounded-lg">
                        <span className="text-muted-foreground font-semibold">QRIS Code</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-6">
                      {t("donate.qris.scan")}
                    </p>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Instructions */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl font-bold text-foreground mb-8 text-center">
                {t("donate.instructions.title")}
              </h2>
              <Card className="p-8">
                <ol className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <p className="text-muted-foreground flex-1">{t("donate.instructions.step1")}</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <p className="text-muted-foreground flex-1">{t("donate.instructions.step2")}</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <p className="text-muted-foreground flex-1">{t("donate.instructions.step3")}</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      4
                    </div>
                    <p className="text-muted-foreground flex-1">{t("donate.instructions.step4")}</p>
                  </li>
                </ol>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                {t("donate.contact.title")}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t("donate.contact.desc")}
              </p>
              <div className="space-y-2 text-muted-foreground">
                <p>WhatsApp: +62 812-3456-7890</p>
                <p>Email: info@sungaiberkat.org</p>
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