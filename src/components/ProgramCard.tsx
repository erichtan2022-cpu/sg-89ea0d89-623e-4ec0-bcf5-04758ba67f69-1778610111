import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";

interface ProgramCardProps {
  slug: string;
  titleKey: string;
  descKey: string;
  image: string;
  progress: number;
  collected: string;
  target: string;
}

export function ProgramCard({ slug, titleKey, descKey, image, progress, collected, target }: ProgramCardProps) {
  const { t } = useLanguage();

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-56 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="p-6">
        <h3 className="font-heading text-2xl font-semibold mb-3 text-foreground">
          {t(titleKey)}
        </h3>
        <p className="text-muted-foreground mb-6 line-clamp-2">
          {t(descKey)}
        </p>

        {/* Progress */}
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{t("programs.progress")}</span>
            <span className="font-semibold text-primary">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{collected}</span>
            <span>{target}</span>
          </div>
        </div>

        <Button asChild className="w-full group/btn bg-primary hover:bg-primary/90">
          <Link href={`/programs/${slug}`}>
            {t("programs.viewdetail")}
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </div>
  );
}