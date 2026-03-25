import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Settings } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";

interface GlobalHeaderProps {
  variant?: string;
}

/**
 * Header Global - Design moderne avec glassmorphism
 */
const GlobalHeader = ({ variant }: GlobalHeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Détection du scroll pour effet glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Accueil", href: "/" },
    { label: "Analyser", href: "/analyse" },
    { label: "Vendre", href: "/vendre" },
    { label: "Acheter", href: "/acheter" },
    { label: "Apporteurs", href: "/apporteurs" },
    { label: "Comprendre", href: "/comprendre" },
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-lg"
          : "bg-white/95 border-b border-gray-100"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo / Noms */}
          <Link to="/" className="flex items-center min-w-0 flex-shrink group" data-testid="logo">
            <motion.div 
              className="min-w-0"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-[#241C1A] font-bold text-base md:text-lg leading-tight group-hover:text-[#00D9A5] transition-colors duration-300">
                Élodie VAVASSEUR & Jonathan PAILLANDI
              </div>
              <div className="text-gray-500 text-[10px] md:text-[11px] truncate mt-0.5">
                Mandataires immobiliers indépendants du réseau Liberkeys
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <Link
                  to={link.href}
                  className={`px-3 py-2 text-[13px] font-medium rounded-lg transition-all duration-300 whitespace-nowrap relative overflow-hidden group ${
                    isActive(link.href)
                      ? "text-[#ED9473] bg-[#ED9473]/5"
                      : "text-gray-600 hover:text-[#241C1A]"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <motion.div
                    className="absolute inset-0 bg-gray-50 -z-0"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Desktop CTA + Admin */}
          <div className="hidden lg:flex items-center gap-2">
            <Link 
              to="/admin"
              className="p-2 text-gray-400 hover:text-[#ED9473] transition-all duration-300 rounded-lg hover:bg-gray-50"
              title="Administration"
            >
              <Settings className="w-4 h-4" />
            </Link>
            <Link to="/analyse">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  className="bg-gradient-to-r from-[#00D9A5] to-[#00B68F] hover:from-[#00B68F] hover:to-[#00967A] text-[#241C1A] rounded-full px-5 h-9 text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#00D9A5]/20"
                  data-testid="header-cta-btn"
                >
                  Analyser
                </Button>
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="lg:hidden p-2 text-gray-600 hover:text-[#241C1A] rounded-lg hover:bg-gray-50 transition-all duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 border-t border-gray-100">
                <nav className="flex flex-col gap-1 mb-6">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 block ${
                          isActive(link.href)
                            ? "text-[#ED9473] bg-[#ED9473]/5"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                
                <div className="px-4 pt-4 border-t border-gray-100 space-y-3">
                  <Link to="/analyse" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-[#00D9A5] to-[#00B68F] hover:from-[#00B68F] hover:to-[#00967A] text-[#241C1A] rounded-full font-semibold shadow-md">
                      Analyser ma vente
                    </Button>
                  </Link>
                  <Link 
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-[#ED9473] transition-colors rounded-lg hover:bg-gray-50"
                    data-testid="mobile-admin-link"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Administration</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default GlobalHeader;
