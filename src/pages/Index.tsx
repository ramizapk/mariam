import { LanguageProvider } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import TutorialHero from "@/components/TutorialHero";
import TutorialTabs from "@/components/TutorialTabs";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <LanguageToggle />
        <TutorialHero />
        <TutorialTabs />
        <FAQSection />
        <Footer />
      </main>
    </LanguageProvider>
  );
};

export default Index;
