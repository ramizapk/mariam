import { useState } from "react";
import { GraduationCap, Users } from "lucide-react";
import TeacherTutorials from "./TeacherTutorials";
import StudentTutorials from "./StudentTutorials";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

const TutorialTabs = () => {
  const [activeTab, setActiveTab] = useState<"teachers" | "students">("teachers");
  const { language } = useLanguage();
  const t = translations[language].tabs;

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-muted shadow-soft">
            <button
              onClick={() => setActiveTab("teachers")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "teachers"
                  ? "bg-card shadow-card text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="w-5 h-5" />
              <span>{t.teachers}</span>
            </button>
            <button
              onClick={() => setActiveTab("students")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "students"
                  ? "bg-card shadow-card text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Users className="w-5 h-5" />
              <span>{t.students}</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="relative">
          {activeTab === "teachers" ? <TeacherTutorials /> : <StudentTutorials />}
        </div>
      </div>
    </section>
  );
};

export default TutorialTabs;
