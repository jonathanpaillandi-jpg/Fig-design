import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Menu, X, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Header Global - Layout épuré
 * Mode présentation: ajouter ?presentation=1 à l'URL pour masquer "Analyse stratégique"
 */
const GlobalHeader = ({ variant }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const [searchParams] = useSearchParams();
  
  // Mode présentation : masque la section Analyse stratégique
  const isPresentationMode = searchParams.get('presentation') === '1';

  const allNavLinks = [
    { label: "Accueil", href: "/" },
    { label: "Analyser", href: "/analyse", hideInPresentation: true },
    { label: "Vendre", href: "/vendre" },
    { label: "Acheter", href: "/acheter" },
    { label: "Apporteurs", href: "/apporteurs" },
    { label: "Comprendre", href: "/comprendre" },
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
  ];

  // Filtrer les liens selon le mode
  const navLinks = isPresentationMode 
    ? allNavLinks.filter(link => !link.hideInPresentation)
    : allNavLinks;

  const isActive = (href) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo / Noms */}
          {variant === "revimo" ? (
            <Link to="/" className="flex items-center" data-testid="logo">
              <img 
                src="/revimo-logo.png" 
                alt="Révimo" 
                className="h-[270px] md:h-[300px] w-auto"
              />
            </Link>
          ) : (
            <Link to={isPresentationMode ? "/?presentation=1" : "/"} className="flex items-center min-w-0 flex-shrink" data-testid="logo">
              <div className="min-w-0">
                <div className="text-[#241C1A] font-bold text-base md:text-lg leading-tight">
                  Élodie VAVASSEUR & Jonathan PAILLANDI
                </div>
                <div className="text-gray-500 text-[10px] md:text-[11px] truncate mt-0.5">
                  Mandataires immobiliers indépendants du réseau Liberkeys
                </div>
              </div>
            </Link>
          )}

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={isPresentationMode ? `${link.href}?presentation=1` : link.href}
                className={`px-2.5 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap ${
                  isActive(link.href)
                    ? "text-[#ED9473] bg-[#ED9473]/5"
                    : "text-gray-600 hover:text-[#241C1A] hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA + Admin */}
          <div className="hidden lg:flex items-center gap-2">
            <Link 
              to={isPresentationMode ? "/admin?presentation=1" : "/admin"}
              className="p-2 text-gray-400 hover:text-[#ED9473] transition-colors"
              title="Administration"
            >
              <Settings className="w-4 h-4" />
            </Link>
            {!isPresentationMode && (
              <Link to="/analyse">
                <Button 
                  className="bg-[#00D9A5] hover:bg-[#00B68F] text-[#241C1A] rounded-full px-4 h-9 text-sm font-medium transition-all whitespace-nowrap"
                  data-testid="header-cta-btn"
                >
                  Analyser
                </Button>
              </Link>
            )}
            {isPresentationMode && (
              <Link to="/vendre?presentation=1">
                <Button 
                  className="bg-[#00D9A5] hover:bg-[#00B68F] text-[#241C1A] rounded-full px-4 h-9 text-sm font-medium transition-all whitespace-nowrap"
                  data-testid="header-cta-btn"
                >
                  Estimer
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:text-[#241C1A]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100 animate-in slide-in-from-top-2">
            <nav className="flex flex-col gap-1 mb-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={isPresentationMode ? `${link.href}?presentation=1` : link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-sm font-medium rounded-lg ${
                    isActive(link.href)
                      ? "text-[#ED9473] bg-[#ED9473]/5"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            
            <div className="px-4 pt-4 border-t border-gray-100 space-y-3">
              {!isPresentationMode && (
                <Link to="/analyse" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-[#00D9A5] hover:bg-[#00B68F] text-[#241C1A] rounded-full font-medium">
                    Analyser ma vente
                  </Button>
                </Link>
              )}
              {isPresentationMode && (
                <Link to="/vendre?presentation=1" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-[#00D9A5] hover:bg-[#00B68F] text-[#241C1A] rounded-full font-medium">
                    Estimer mon bien
                  </Button>
                </Link>
              )}
              <Link 
                to={isPresentationMode ? "/admin?presentation=1" : "/admin"}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-[#ED9473] transition-colors"
                data-testid="mobile-admin-link"
              >
                <Settings className="w-4 h-4" />
                <span>Administration</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default GlobalHeader;