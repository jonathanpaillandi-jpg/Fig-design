import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

/**
 * Footer Global - Identique sur toutes les pages
 */
const GlobalFooter = () => {
  return (
    <footer className="bg-[#241C1A] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 max-w-7xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Col 1 - Identité */}
          <div>
            <div className="mb-6">
              <span className="font-bold text-lg block">Élodie VAVASSEUR</span>
              <span className="font-bold text-lg block">& Jonathan PAILLANDI</span>
              <span className="text-white/60 text-sm mt-2 block">
                Mandataires immobiliers indépendants du réseau Liberkeys
              </span>
            </div>
          </div>

          {/* Col 2 - Navigation */}
          <div>
            <h4 className="font-semibold mb-6 text-white/90">Navigation</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-white/70 hover:text-white text-sm transition-colors">
                Accueil
              </Link>
              <Link to="/vendre" className="text-white/70 hover:text-white text-sm transition-colors">
                Vendre
              </Link>
              <Link to="/analyse" className="text-white/70 hover:text-white text-sm transition-colors">
                Analyse stratégique
              </Link>
              <Link to="/comprendre" className="text-white/70 hover:text-white text-sm transition-colors">
                Comprendre
              </Link>
              <Link to="/apporteurs" className="text-white/70 hover:text-white text-sm transition-colors">
                Apporteurs
              </Link>
            </nav>
          </div>

          {/* Col 3 - Vendre un bien */}
          <div>
            <h4 className="font-semibold mb-6 text-white/90">Vendre un bien</h4>
            <nav className="flex flex-col gap-3">
              <a 
                href="https://customer-assets.emergentagent.com/job_0ef3fe09-1280-414d-b33f-aee7f8523bc2/artifacts/am2srqd2_Bare%CC%80me%20Honoraires%20Liberkeys.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white text-sm transition-colors"
              >
                Barème des honoraires
              </a>
            </nav>
          </div>

          {/* Col 4 - Contact */}
          <div>
            <h4 className="font-semibold mb-6 text-white/90">Contact</h4>
            <div className="space-y-4">
              <a 
                href="tel:0765301532" 
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#ED9473]" />
                07 65 30 15 32 (Jonathan)
              </a>
              <a 
                href="tel:0765301533" 
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#ED9473]" />
                07 65 30 15 33 (Élodie)
              </a>
              <a 
                href="mailto:jonathan.paillandi@liberkeys.com" 
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-[#ED9473]" />
                Nous écrire
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin className="w-4 h-4 text-[#ED9473] flex-shrink-0 mt-0.5" />
                <span>Bordeaux & Gironde</span>
              </div>
            </div>
          </div>

          {/* Col 5 - Réseau */}
          <div>
            <h4 className="font-semibold mb-6 text-white/90">Réseau</h4>
            <div className="space-y-3 text-white/70 text-sm">
              <a href="https://www.liberkeys.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors block">
                Liberkeys
              </a>
              <p>Groupe Crédit Mutuel Arkéa</p>
              <div className="mt-4">
                <span className="text-xs leading-tight block mb-3">
                  Fiers membres de la <strong className="text-white">FNAIM</strong>, la fédération nationale de l'immobilier
                </span>
                <img 
                  src="https://customer-assets.emergentagent.com/job_0ef3fe09-1280-414d-b33f-aee7f8523bc2/artifacts/o6mk3lpt_Copie%20de%20Mod%C3%A8le%20de%20marque%20sans%20titre%20%282%29.png"
                  alt="FNAIM - Fédération Nationale de l'Immobilier"
                  className="h-36 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <p>© 2025 Jonathan Paillandi & Élodie Vavasseur. Tous droits réservés.</p>
            <div className="flex gap-6">
              <Link to="/mentions-legales" className="hover:text-white/80 transition-colors">
                Mentions légales
              </Link>
              <Link to="/confidentialite" className="hover:text-white/80 transition-colors">
                Confidentialité
              </Link>
              <Link to="/cookies" className="hover:text-white/80 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default GlobalFooter;