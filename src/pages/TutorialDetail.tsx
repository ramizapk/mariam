import { useParams, useNavigate, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import { teacherTutorialDetails, studentTutorialDetails, TutorialDetailData } from "@/data/tutorialDetails";
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, PlayCircle, FileText, Video, Home, ChevronLeft, ChevronRight, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const TutorialDetailContent = () => {
  const { type, id } = useParams<{ type: string; id: string }>();
  const navigate = useNavigate();
  const { language, isRTL } = useLanguage();

  const tutorials = type === "teacher" ? teacherTutorialDetails : studentTutorialDetails;
  const tutorialData = id && tutorials[id] ? tutorials[id][language] : null;

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;
  const NextIcon = isRTL ? ChevronLeft : ChevronRight;
  const PrevIcon = isRTL ? ChevronRight : ChevronLeft;

  const typeLabels = {
    video: { ar: "مقاطع مرئية", en: "Video Tutorial" },
    interactive: { ar: "دليل تفاعلي", en: "Interactive Guide" },
    guide: { ar: "دليل مصور", en: "Visual Guide" }
  };

  const typeIcons = {
    video: Video,
    interactive: PlayCircle,
    guide: FileText
  };
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
  const resolveScreenshotSrc = (src?: string) => {
    if (!src) return "";
    if (src.startsWith("http://") || src.startsWith("https://")) return src;
    if (src.startsWith("/")) return `${baseUrl}${src}`;
    return `${baseUrl}/${src}`;
  };

  if (!tutorialData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            {language === "ar" ? "الدليل غير موجود" : "Tutorial Not Found"}
          </h1>
          <Button onClick={() => navigate("/")} variant="secondary">
            <Home className="w-4 h-4 me-2" />
            {language === "ar" ? "العودة للرئيسية" : "Back to Home"}
          </Button>
        </div>
      </div>
    );
  }

  const Icon = tutorialData.icon;
  const TypeIcon = typeIcons[tutorialData.type];

  // Get tutorial IDs for navigation
  const tutorialIds = type === "teacher" 
    ? ["login", "courses", "virtual-classrooms", "training-start", "tests", "assignments", "inquiries", "reports"]
    : ["login", "courses", "training-start", "virtual-classrooms", "interaction", "assignments", "tests", "progress"];
  
  const currentIndex = tutorialIds.indexOf(id || "");
  const prevTutorial = currentIndex > 0 ? tutorialIds[currentIndex - 1] : null;
  const nextTutorial = currentIndex < tutorialIds.length - 1 ? tutorialIds[currentIndex + 1] : null;

  return (
    <div className={`min-h-screen bg-background ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <LanguageToggle />
      
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              <BackIcon className="w-5 h-5" />
              <span>{language === "ar" ? "العودة للأدلة" : "Back to Tutorials"}</span>
            </Link>
            <Badge variant="secondary" className="bg-primary-foreground/10 text-primary-foreground border-0">
              <TypeIcon className="w-3.5 h-3.5 me-1.5" />
              {typeLabels[tutorialData.type][language]}
            </Badge>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
              <Icon className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">{tutorialData.title}</h1>
              <p className="text-primary-foreground/80 mb-3 max-w-2xl">{tutorialData.description}</p>
              <div className="flex items-center gap-4 text-sm text-primary-foreground/70">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>{tutorialData.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{tutorialData.steps.length} {language === "ar" ? "خطوات" : "steps"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Steps Content */}
      <main className="container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-foreground mb-8 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary" />
            </span>
            {language === "ar" ? "الخطوات التفصيلية" : "Step-by-Step Instructions"}
          </h2>

          <div className="space-y-8">
            {tutorialData.steps.map((step, index) => (
              <div 
                key={index} 
                className="relative bg-card rounded-2xl border border-border/50 overflow-hidden shadow-soft"
              >
                {/* Step Number */}
                <div className="absolute top-6 start-6 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg z-10">
                  {index + 1}
                </div>

                <div className="p-6 ps-20">
                  <h3 className="text-lg font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">{step.description}</p>
                  
                  {/* Screenshot */}
                  {step.screenshot ? (
                    <div className="rounded-xl overflow-hidden border border-border shadow-sm">
                      <img 
                        src={resolveScreenshotSrc(step.screenshot)} 
                        alt={step.screenshotAlt}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-secondary/50 rounded-xl border-2 border-dashed border-border aspect-video flex flex-col items-center justify-center text-muted-foreground">
                      <Image className="w-12 h-12 mb-3 opacity-40" />
                      <span className="text-sm font-medium">{step.screenshotAlt}</span>
                      <span className="text-xs opacity-60 mt-1">
                        {language === "ar" ? "صورة توضيحية" : "Screenshot placeholder"}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            {prevTutorial ? (
              <Button
                variant="outline"
                onClick={() => navigate(`/tutorial/${type}/${prevTutorial}`)}
                className="flex items-center gap-2"
              >
                <PrevIcon className="w-4 h-4" />
                <span>{language === "ar" ? "الدليل السابق" : "Previous Tutorial"}</span>
              </Button>
            ) : (
              <div />
            )}

            {nextTutorial ? (
              <Button
                onClick={() => navigate(`/tutorial/${type}/${nextTutorial}`)}
                className="flex items-center gap-2"
              >
                <span>{language === "ar" ? "الدليل التالي" : "Next Tutorial"}</span>
                <NextIcon className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                variant="secondary"
                onClick={() => navigate("/")}
                className="flex items-center gap-2"
              >
                <Home className="w-4 h-4" />
                <span>{language === "ar" ? "العودة للرئيسية" : "Back to Home"}</span>
              </Button>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border py-6 mt-10">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 {language === "ar" ? "سلاسة Go" : "Salasah Go!"}. {language === "ar" ? "جميع الحقوق محفوظة" : "All rights reserved"}.</p>
        </div>
      </footer>
    </div>
  );
};

const TutorialDetail = () => {
  return (
    <LanguageProvider>
      <TutorialDetailContent />
    </LanguageProvider>
  );
};

export default TutorialDetail;
