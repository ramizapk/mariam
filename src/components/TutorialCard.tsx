import { LucideIcon, ChevronRight, ChevronLeft, Clock, PlayCircle, FileText, Video } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";
import { Link } from "react-router-dom";

interface TutorialCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  steps: string[];
  duration: string;
  index: number;
  type?: "video" | "interactive" | "guide";
  tutorialId: string;
  userType: "teacher" | "student";
}

const TutorialCard = ({ icon: Icon, title, description, steps, duration, index, type = "guide", tutorialId, userType }: TutorialCardProps) => {
  const { language, isRTL } = useLanguage();
  const t = translations[language].card;
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;
  
  const typeIcons = {
    video: Video,
    interactive: PlayCircle,
    guide: FileText
  };
  
  const TypeIcon = typeIcons[type];

  return (
    <div 
      className="group relative bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 border border-border/50 hover:border-primary/20"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Type Badge */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        <div className="flex items-center gap-1.5 text-xs font-medium text-primary bg-secondary px-2 py-1 rounded-lg">
          <TypeIcon className="w-3 h-3" />
        </div>
      </div>

      {/* Card Header */}
      <div className="flex items-start justify-between mb-4 mt-6">
        <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-7 h-7 text-primary" />
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
          <Clock className="w-4 h-4" />
          <span>{duration}</span>
        </div>
      </div>

      {/* Title & Description */}
      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground mb-5 text-sm leading-relaxed">
        {description}
      </p>

      {/* Steps Preview */}
      <div className="space-y-2.5 mb-5">
        {steps.slice(0, 3).map((step, i) => (
          <div key={i} className="flex items-center gap-3 text-sm">
            <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-semibold text-secondary-foreground">{i + 1}</span>
            </div>
            <span className="text-foreground/80">{step}</span>
          </div>
        ))}
        {steps.length > 3 && (
          <p className="text-xs text-muted-foreground ms-9">+{steps.length - 3} {t.moreSteps}</p>
        )}
      </div>

      {/* Action Button */}
      <Link 
        to={`/tutorial/${userType}/${tutorialId}`}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 group/btn"
      >
        <span>{t.viewTutorial}</span>
        <ChevronIcon className="w-4 h-4 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

export default TutorialCard;
