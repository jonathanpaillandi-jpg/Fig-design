import { Link } from "react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { motion } from "motion/react";

/**
 * Footer Global - Design moderne avec animations
 */
const GlobalFooter = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="bg-gradient-to-br from-[#241C1A] via-[#2c2422] to-[#241C1A] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#00D9A5] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ED9473] rounded-full blur-3xl" />
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 max-w-7xl py-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12"
        >
          {/* Col 1 - Identité */}
          <motion.div variants={itemVariants}>
            <div className="mb-6">
              <span className="font-bold text-lg block">Élodie VAVASSEUR</span>
              <span className="font-bold text-lg block">& Jonathan PAILLANDI</span>
              <span className="text-white/60 text-sm mt-2 block leading-relaxed">
                Mandataires immobiliers indépendants du réseau Liberkeys
              </span>
            </div>
          </motion.div>

          {/* Col 2 - Navigation */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-6 text-white/90">Navigation</h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Accueil", href: "/" },
                { label: "Vendre", href: "/vendre" },
                { label: "Analyse stratégique", href: "/analyse" },
                { label: "Comprendre", href: "/comprendre" },
                { label: "Apporteurs", href: "/apporteurs" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-white/70 hover:text-[#00D9A5] text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Col 3 - Vendre un bien */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-6 text-white/90">Vendre un bien</h4>
            <nav className="flex flex-col gap-3">
              <a 
                href="https://customer-assets.emergentagent.com/job_0ef3fe09-1280-414d-b33f-aee7f8523bc2/artifacts/am2srqd2_Bare%CC%80me%20Honoraires%20Liberkeys.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#00D9A5] text-sm transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Barème des honoraires
              </a>
            </nav>
          </motion.div>

          {/* Col 4 - Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-6 text-white/90">Contact</h4>
            <div className="space-y-4">
              <a 
                href="tel:0765301532" 
                className="flex items-center gap-3 text-white/70 hover:text-[#00D9A5] text-sm transition-all duration-300 group"
              >
                <Phone className="w-4 h-4 text-[#ED9473] group-hover:scale-110 transition-transform duration-300" />
                07 65 30 15 32 (Jonathan)
              </a>
              <a 
                href="tel:0765301533" 
                className="flex items-center gap-3 text-white/70 hover:text-[#00D9A5] text-sm transition-all duration-300 group"
              >
                <Phone className="w-4 h-4 text-[#ED9473] group-hover:scale-110 transition-transform duration-300" />
                07 65 30 15 33 (Élodie)
              </a>
              <a 
                href="mailto:jonathan.paillandi@liberkeys.com" 
                className="flex items-center gap-3 text-white/70 hover:text-[#00D9A5] text-sm transition-all duration-300 group"
              >
                <Mail className="w-4 h-4 text-[#ED9473] group-hover:scale-110 transition-transform duration-300" />
                Nous écrire
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin className="w-4 h-4 text-[#ED9473] flex-shrink-0 mt-0.5" />
                <span>Bordeaux & Gironde</span>
              </div>
            </div>
          </motion.div>

          {/* Col 5 - Réseau */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-6 text-white/90">Réseau</h4>
            <div className="space-y-3 text-white/70 text-sm">
              <a 
                href="https://www.liberkeys.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#00D9A5] transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Liberkeys
              </a>
              <p>Groupe Crédit Mutuel Arkéa</p>
              <div className="mt-4">
                <span className="text-xs leading-tight block mb-3">
                  Fiers membres de la <strong className="text-white">FNAIM</strong>, la fédération nationale de l'immobilier
                </span>
                <motion.img 
                  src="https://customer-assets.emergentagent.com/job_0ef3fe09-1280-414d-b33f-aee7f8523bc2/artifacts/o6mk3lpt_Copie%20de%20Mod%C3%A8le%20de%20marque%20sans%20titre%20%282%29.png"
                  alt="FNAIM - Fédération Nationale de l'Immobilier"
                  className="h-36 w-auto object-contain"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl py-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50"
          >
            <p>© 2025 Jonathan Paillandi & Élodie Vavasseur. Tous droits réservés.</p>
            <div className="flex gap-6">
              {[
                { label: "Mentions légales", href: "/mentions-legales" },
                { label: "Confidentialité", href: "/confidentialite" },
                { label: "Cookies", href: "/cookies" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="hover:text-white/80 transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default GlobalFooter;
