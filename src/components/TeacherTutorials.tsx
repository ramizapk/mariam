import { 
  LogIn, 
  FolderPlus, 
  Video, 
  PlayCircle, 
  ClipboardCheck, 
  FileText, 
  MessageSquare, 
  BarChart3
} from "lucide-react";
import TutorialCard from "./TutorialCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";
const tutorialIcons = [
  LogIn,
  FolderPlus,
  Video,
  PlayCircle,
  ClipboardCheck,
  FileText,
  MessageSquare,
  BarChart3
];

const tutorialTypes: Array<"video" | "interactive" | "guide"> = [
  "guide",
  "interactive",
  "video",
  "guide",
  "interactive",
  "interactive",
  "video",
  "guide"
];

const tutorialIds = [
  "login",
  "courses", 
  "virtual-classrooms",
  "training-start",
  "tests",
  "assignments",
  "inquiries",
  "reports"
];

const TeacherTutorials = () => {
  const { language } = useLanguage();
  const tutorials = translations[language].teacherTutorials;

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
          userType="teacher"
        />
      ))}
    </div>
  );
};

export default TeacherTutorials;
