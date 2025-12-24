import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-4 left-4 z-50 flex items-center gap-2 bg-card/90 backdrop-blur-md rounded-xl p-1.5 shadow-card border border-border/50">
      <Globe className="w-4 h-4 text-muted-foreground mx-2" />
      <button
        onClick={() => setLanguage("ar")}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
          language === "ar"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        }`}
      >
        العربية
      </button>
      <button
        onClick={() => setLanguage("en")}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
          language === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        }`}
      >
        English
      </button>
    </div>
  );
};

export default LanguageToggle;
