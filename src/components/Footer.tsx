import { Mail, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language].footer;

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              {language === 'ar' ? 'سلاسة Go' : 'Salasah Go!'}
            </h3>
            <p className="text-background/70 text-sm leading-relaxed">
              {t.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t.links}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://salasahgo.com" className="text-background/70 hover:text-background transition-colors">
                  {t.goToSite}
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">
                  {t.terms}
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">
                  {t.privacy}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t.contact}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-background/70">
                <Mail className="w-4 h-4" />
                <span>soporte@salasahgo.com</span>
              </li>
              <li className="flex items-center gap-3 text-background/70">
                <Phone className="w-4 h-4" />
                <span>+1 (800) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} {language === 'ar' ? 'سلاسة Go' : 'Salasah Go!'}. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
