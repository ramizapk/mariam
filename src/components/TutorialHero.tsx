import { BookOpen, GraduationCap, Users, Unlock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

const TutorialHero = () => {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const accessibility = translations[language].accessibility;

  return (
    <section className="relative overflow-hidden gradient-hero py-20 lg:py-28">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary-foreground/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary-foreground/5 blur-3xl" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 pt-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Accessibility Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 backdrop-blur-sm mb-4 animate-fade-up">
            <Unlock className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-primary-foreground">{accessibility.text}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm mb-6 animate-fade-up">
            <BookOpen className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">{t.badge}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-6 animate-fade-up-delay-1">
            {t.title}{" "}
            <span className="relative">
              {t.titleHighlight}
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 10C50 2 150 2 198 10" stroke="hsl(35 90% 55%)" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 animate-fade-up-delay-2 max-w-3xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up-delay-3">
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className={`text-${language === 'ar' ? 'right' : 'left'}`}>
                <p className="text-sm font-semibold text-primary-foreground">{t.teachersLabel}</p>
                <p className="text-xs text-primary-foreground/70">{t.teachersCount}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className={`text-${language === 'ar' ? 'right' : 'left'}`}>
                <p className="text-sm font-semibold text-primary-foreground">{t.studentsLabel}</p>
                <p className="text-xs text-primary-foreground/70">{t.studentsCount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TutorialHero;
