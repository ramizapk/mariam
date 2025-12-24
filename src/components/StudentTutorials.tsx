import { 
  LogIn, 
  BookOpen, 
  PlayCircle, 
  Video, 
  MessageCircle, 
  FileUp, 
  FileCheck, 
  TrendingUp,
  ClipboardCheck
} from "lucide-react";
import TutorialCard from "./TutorialCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";
const tutorialIcons = [
  LogIn,
  ClipboardCheck,
  BookOpen,
  PlayCircle,
  Video,
  MessageCircle,
  FileUp,
  FileCheck,
  TrendingUp
];

const tutorialTypes: Array<"video" | "interactive" | "guide"> = [
  "guide",
  "guide",
  "interactive",
  "video",
  "guide",
  "interactive",
  "video",
  "guide",
  "guide"
];

const tutorialIds = [
  "login",
  "placements",
  "courses",
  "training-start",
  "virtual-classrooms",
  "interaction",
  "assignments",
  "tests",
  "progress"
];

const StudentTutorials = () => {
  const { language } = useLanguage();
  const tutorials = translations[language].studentTutorials;

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {tutorials.map((tutorial, index) => (
        <TutorialCard 
          key={index} 
          icon={tutorialIcons[index]}
          title={tutorial.title}
          description={tutorial.description}
          steps={tutorial.steps}
          duration={tutorial.duration}
          index={index}
          type={tutorialTypes[index]}
          tutorialId={tutorialIds[index]}
          userType="student"
        />
      ))}
    </div>
  );
};

export default StudentTutorials;
