import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const slides = [
  {
    image: "/generated/hero-community.png",
    titleKey: "hero.title1",
    subtitleKey: "hero.subtitle1",
  },
  {
    image: "/generated/hero-education.png",
    titleKey: "hero.title2",
    subtitleKey: "hero.subtitle2",
  },
  {
    image: "/generated/hero-healthcare.png",
    titleKey: "hero.title3",
    subtitleKey: "hero.subtitle3",
  },
  {
    image: "/generated/hero-disaster-relief.png",
    titleKey: "hero.title4",
    subtitleKey: "hero.subtitle4",
  },
  {
    image: "/generated/hero-poverty-relief.png",
    titleKey: "hero.title1",
    subtitleKey: "hero.subtitle1",
  },
];

export function HeroSlider() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[600px] lg:h-[700px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Ken Burns Effect */}
          <div
            className="absolute inset-0 bg-cover bg-center animate-[kenburns_20s_ease-in-out_infinite]"
            style={{
              backgroundImage: `url(${slide.image})`,
              animation: index === currentSlide ? "kenburns 20s ease-in-out infinite" : "none",
            }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

          {/* Content */}
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl text-white">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-[fadeInUp_0.8s_ease-out]">
                {t(slide.titleKey)}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-white/90 animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
                {t(slide.subtitleKey)}
              </p>
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg animate-[fadeInUp_0.8s_ease-out_0.4s_both]"
              >
                <Link href="/donate">{t("hero.cta")}</Link>
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide
                ? "w-12 bg-accent"
                : "w-3 bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Ken Burns Animation */}
      <style jsx>{`
        @keyframes kenburns {
          0% {
            transform: scale(1) translate(0, 0);
          }
          50% {
            transform: scale(1.1) translate(-2%, -2%);
          }
          100% {
            transform: scale(1) translate(0, 0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}