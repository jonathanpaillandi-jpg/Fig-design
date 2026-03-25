import { useState, useEffect } from "react";
import { Link } from "react-router";
import { 
  Star, ArrowRight, Phone, Mail, Target, Users, 
  ChevronRight, Shield, BarChart3, Home
} from "lucide-react";
import { Button } from "./ui/button";
import GlobalLayout from "./GlobalLayout";
import { motion, useScroll, useTransform } from "motion/react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1662114256620-3b10b8ed0875?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwyfHxCb3JkZWF1eCUyMEdhcm9ubmUlMjByaXZlciUyMGNpdHlzY2FwZXxlbnwwfHx8fDE3NzE1MzkzNzd8MA&ixlib=rb-4.1.0&q=85";

/**
 * Page d'accueil - Design ultra-moderne avec animations premium
 */
const HomePage = () => {
  const [trustpilotStats] = useState({
    rating: 4.9,
    review_count: 4552
  });

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const formatReviewCount = (count: number) => {
    return count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const agents = [
    {
      name: "Élodie VAVASSEUR",
      role: "Mandataire Immobilière",
      email: "elodie.vavasseur@liberkeys.com",
      phone: "07 65 30 15 33",
      image: "https://customer-assets.emergentagent.com/job_2ca4300e-6305-4b87-a300-609f6db34d54/artifacts/teggcldl_Elodie-3.jpg",
      description: "À l'écoute et réactive, je mets un point d'honneur à comprendre vos besoins pour un accompagnement sur-mesure. Chaque projet est unique."
    },
    {
      name: "Jonathan PAILLANDI",
      role: "Mandataire Immobilier",
      email: "jonathan.paillandi@liberkeys.com",
      phone: "07 65 30 15 32",
      image: "https://customer-assets.emergentagent.com/job_2ca4300e-6305-4b87-a300-609f6db34d54/artifacts/7kpkrrit_rendu-1.jpg",
      description: "Passionné par l'immobilier et le contact humain, j'accompagne mes clients avec rigueur et transparence. Mon objectif : vous aider à vendre dans les meilleures conditions."
    }
  ];

  const advantages = [
    {
      title: "Gagnez du temps",
      image: "https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/m16f8alx_iStock-1647734399.jpg",
      description: "Une technologie permettant à nos agents de délivrer une expérience optimale :",
      points: [
        "Digitalisation de la paperasse",
        "Partage d'informations en temps réel",
        "Réactivité et transparence"
      ],
      highlight: "Liberkeys vend 2x plus vite que les autres agences.",
      link: "/contact",
      linkText: "Être rappelé par votre Agent"
    },
    {
      title: "Vendez au meilleur prix",
      image: "https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/7oewm33l_iStock-1360480497.jpg",
      description: "Notre méthode combine expertise locale et outils technologiques :",
      points: [
        "Analyse DVF des transactions réelles",
        "Étude de marché personnalisée",
        "Stratégie de prix optimisée"
      ],
      highlight: "Nos vendeurs obtiennent 3% de plus que le marché.",
      link: "/vendre",
      linkText: "Estimer mon bien gratuitement"
    },
    {
      title: "Un accompagnement sur-mesure",
      image: "https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/33fypohi_iStock-1511464706.jpg",
      objectPosition: "center 25%",
      description: "Un agent dédié vous accompagne de A à Z :",
      points: [
        "Disponibilité 7j/7",
        "Conseils personnalisés à chaque étape",
        "Négociation experte pour vos intérêts"
      ],
      highlight: "Satisfaction client notée 4,9/5 sur Trustpilot.",
      link: "/a-propos",
      linkText: "Découvrir notre équipe"
    },
    {
      title: "Une équipe à votre écoute",
      image: "https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/oeueorj4_iStock-1994424006.jpg",
      objectPosition: "center 20%",
      description: "Nous répondons à toutes vos questions :",
      points: [
        "Support dédié par téléphone et email",
        "Conseils juridiques et administratifs",
        "Accompagnement jusqu'à la signature"
      ],
      highlight: "Une équipe réactive et bienveillante.",
      link: "/contact",
      linkText: "Nous contacter"
    }
  ];

  const services = [
    {
      icon: BarChart3,
      title: "Analyse stratégique",
      description: "Votre bien est en vente ? Mesurez son alignement avec le marché.",
      link: "/analyse",
      linkText: "Analyser"
    },
    {
      icon: Target,
      title: "Estimation gratuite",
      description: "Découvrez la valeur de votre bien grâce à nos données DVF.",
      link: "/vendre",
      linkText: "Estimer"
    },
    {
      icon: Home,
      title: "Rechercher un bien",
      description: "Accédez à un réseau élargi grâce à notre approche intercabinet.",
      link: "/acheter",
      linkText: "Acheter"
    },
    {
      icon: Shield,
      title: "Comprendre le marché",
      description: "Prix, taux, dynamique locale... Des clés pour décider.",
      link: "/comprendre",
      linkText: "Découvrir"
    },
    {
      icon: Users,
      title: "Recommander un vendeur",
      description: "Mettez-nous en relation et soyez récompensé.",
      link: "/apporteurs",
      linkText: "En savoir plus"
    }
  ];

  return (
    <GlobalLayout>
      {/* ========== HERO SECTION ========== */}
      <section className="bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl py-6 md:py-10">
          <div className="relative rounded-3xl overflow-hidden min-h-[80vh] flex flex-col justify-between shadow-2xl">
            {/* Background Image with Parallax */}
            <motion.div
              style={{ y: heroY, opacity: heroOpacity }}
              className="absolute inset-0"
            >
              <img 
                src={HERO_IMAGE}
                alt="Bordeaux - Pont de Pierre"
                className="w-full h-full object-cover scale-105"
              />
            </motion.div>
            
            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-transparent" style={{ height: "50%" }} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" style={{ height: "50%" }} />
            
            {/* Content */}
            <div className="relative z-10 p-6 md:p-10 flex flex-col items-center text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a2332] mb-2 leading-relaxed"
              >
                Votre vente mérite une lecture <em className="italic gradient-text">précise.</em>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-[#8799a8] text-base sm:text-lg mb-10 font-light mt-4 max-w-2xl"
              >
                Estimation, analyse de stratégie et accompagnement sur mesure à Bordeaux et sa métropole.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col items-center gap-4 w-full max-w-lg"
              >
                {/* CTA Principal */}
                <Link to="/analyse" className="w-full">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      size="lg"
                      className="w-full bg-gradient-to-r from-[#00D9A5] to-[#00B68F] hover:from-[#00B68F] hover:to-[#00967A] text-[#241C1A] border-0 rounded-2xl px-6 h-auto py-3.5 md:py-5 flex flex-col items-center gap-1 shadow-xl shadow-[#00D9A5]/30 hover:shadow-2xl hover:shadow-[#00D9A5]/40 transition-all duration-300"
                    >
                      <span className="text-lg font-bold">Analyser ma vente</span>
                      <span className="text-xs font-normal text-[#241C1A]/70">Révimo révèle ce que les autres ne mesurent pas</span>
                    </Button>
                  </motion.div>
                </Link>

                {/* CTAs Secondaires */}
                <div className="grid grid-cols-2 gap-3 w-full">
                  <Link to="/vendre" className="w-full">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        size="lg"
                        className="w-full glass text-[#00C9A7] border-white/20 rounded-2xl px-4 h-auto py-4 flex flex-col items-center gap-1 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <span className="text-sm font-bold">Estimer mon bien</span>
                        <span className="text-xs font-normal text-[#00C9A7]/70">Données DVF officielles</span>
                      </Button>
                    </motion.div>
                  </Link>
                  <Link to="/acheter" className="w-full">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        size="lg"
                        className="w-full glass text-[#00C9A7] border-white/20 rounded-2xl px-4 h-auto py-4 flex flex-col items-center gap-1 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <span className="text-sm font-bold">Rechercher un bien</span>
                        <span className="text-xs font-normal text-[#00C9A7]/70">Réseau intercabinet</span>
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Logo + Trustpilot */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="relative z-10 px-6 pb-4 md:px-10 md:pb-6 flex flex-col items-center gap-2 mt-auto"
            >
              <div className="h-14 md:h-11 overflow-hidden">
                <img 
                  src="https://customer-assets.emergentagent.com/job_ff244115-b9a8-4f83-b9df-adb3c4298a78/artifacts/o2nhg1oy_LOGO%20%2B%20CM%20ARKEA%202-2%20%282%29.png"
                  alt="Liberkeys - Crédit Mutuel Arkea"
                  className="h-[255px] w-auto -mt-[98px] sm:-mt-[106px]"
                />
              </div>
              
              <div className="flex items-center gap-2 justify-center glass-dark px-4 py-2 rounded-full">
                <span className="text-white text-sm font-bold">{trustpilotStats.rating}/5</span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-3.5 h-3.5 bg-[#00B67A] flex items-center justify-center">
                      <Star className="w-2 h-2 text-white fill-white" />
                    </div>
                  ))}
                </div>
                <span className="text-white text-xs">
                  {formatReviewCount(trustpilotStats.review_count)} avis sur Trustpilot
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== SECTION AGENTS ========== */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50" id="equipe">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#241C1A] mb-3">
              Vos conseillers
            </h2>
            <p className="text-gray-600 italic text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              À Bordeaux, chaque vente mérite une analyse précise du marché, un positionnement juste et une stratégie adaptée.
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-10 justify-center">
            {agents.map((agent, index) => (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="flex items-center gap-4 sm:gap-8 bg-white rounded-3xl p-5 sm:p-8 flex-1 max-w-xl shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-28 h-28 sm:w-48 sm:h-48 flex-shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#00D9A5]/20 to-[#ED9473]/20 p-1">
                  <img 
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-[#241C1A]">{agent.name}</h3>
                  <p className="text-[#ED9473] text-sm sm:text-base mb-3 sm:mb-4">{agent.role}</p>
                  <div className="space-y-2 sm:space-y-3">
                    <motion.a 
                      href={`tel:${agent.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 sm:gap-3 text-gray-600 hover:text-[#00D9A5] text-sm sm:text-base transition-all duration-300"
                      whileHover={{ x: 4 }}
                    >
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                      {agent.phone}
                    </motion.a>
                    <motion.a 
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-2 sm:gap-3 text-gray-600 hover:text-[#00D9A5] text-xs sm:text-base transition-all duration-300"
                      whileHover={{ x: 4 }}
                    >
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                      <span className="truncate">{agent.email}</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AVANTAGES ========== */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group"
              >
                <div className="relative rounded-2xl overflow-hidden mb-5">
                  <motion.img 
                    src={advantage.image}
                    alt={advantage.title}
                    className="w-full h-64 object-cover"
                    style={{ objectPosition: advantage.objectPosition || "center" }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold text-[#241C1A] mb-3">
                  <span className="bg-gradient-to-r from-[#00D9A5] to-[#00B68F] px-3 py-1 rounded-lg text-white">{advantage.title}</span>
                </h3>
                <p className="text-gray-700 text-sm mb-3">{advantage.description}</p>
                <ul className="space-y-2 text-gray-700 text-sm mb-4">
                  {advantage.points.map((point, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.1 }}
                      className="flex items-start gap-2"
                    >
                      <span className="text-[#00D9A5] mt-1">✓</span>
                      <span dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </motion.li>
                  ))}
                </ul>
                <p className="text-gray-700 text-sm mb-3 font-medium">{advantage.highlight}</p>
                <a href={advantage.link} className="text-[#00D9A5] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                  {advantage.linkText} <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TRUSTPILOT ========== */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-500 text-sm uppercase tracking-wider mb-4 font-semibold">
              DES CLIENTS SATISFAITS
            </p>
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.span 
                className="text-5xl font-bold gradient-text"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, type: "spring" }}
              >
                {trustpilotStats.rating}/5
              </motion.span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div 
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="w-7 h-7 bg-[#00B67A] flex items-center justify-center"
                  >
                    <Star className="w-4 h-4 text-white fill-white" />
                  </motion.div>
                ))}
              </div>
            </div>
            <p className="text-gray-700 text-lg">
              <a 
                href="https://fr.trustpilot.com/review/liberkeys.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#00B67A] font-semibold hover:underline transition-all duration-300"
              >
                Liberkeys
              </a>
              {" "}est classé numéro 1 sur Trustpilot ({formatReviewCount(trustpilotStats.review_count)} avis) dans la catégorie Immobilier en France.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========== ANCRAGE LOCAL ========== */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-500 text-sm uppercase tracking-wider mb-6 font-semibold">
              UN ANCRAGE LOCAL
            </p>
            <motion.img 
              src="https://customer-assets.emergentagent.com/job_ff244115-b9a8-4f83-b9df-adb3c4298a78/artifacts/fhe85y6a_image.png"
              alt="Liberkeys en France - Carte des agences"
              className="w-80 md:w-96 mx-auto mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
            <p className="text-gray-700 max-w-xl mx-auto">
              Liberkeys compte 230 agents opérant dans les grandes villes et en périphérie de ces dernières.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========== RÉSEAU ========== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-500 text-sm uppercase tracking-wider mb-4 font-semibold">
              UN RÉSEAU RECOMMANDÉ
            </p>
            <motion.img 
              src="https://customer-assets.emergentagent.com/job_ff244115-b9a8-4f83-b9df-adb3c4298a78/artifacts/vyz61a7h_image.png"
              alt="Médias qui recommandent Liberkeys"
              className="max-w-3xl w-full mx-auto mb-4"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            <p className="text-gray-600 text-sm max-w-xl mx-auto">
              <strong>Le Crédit Mutuel Arkéa</strong> est actionnaire majoritaire de Liberkeys, garantissant la solidité et la fiabilité de notre réseau.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid md:grid-cols-5 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link key={service.title} to={service.link} className="group h-full">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="bg-white rounded-2xl p-6 border border-gray-200 h-full hover:border-[#00D9A5] hover:shadow-xl transition-all duration-500 flex flex-col"
                  >
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00D9A5] to-[#00B68F] flex items-center justify-center mb-4 shadow-lg"
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="font-bold text-[#241C1A] mb-2 leading-tight">{service.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 flex-grow leading-relaxed">{service.description}</p>
                    <span className="text-[#00D9A5] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                      {service.linkText} <ChevronRight className="w-4 h-4" />
                    </span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== CTA FINAL ========== */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#00D9A5] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ED9473] rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#241C1A] mb-4">
              Prêt à vous lancer ?
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Nous estimons votre bien immobilier gratuitement, sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/vendre">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-[#00D9A5] to-[#00B68F] hover:from-[#00B68F] hover:to-[#00967A] text-white rounded-xl px-8 h-12 font-semibold shadow-xl shadow-[#00D9A5]/30 hover:shadow-2xl hover:shadow-[#00D9A5]/40 transition-all duration-300"
                  >
                    Estimer mon bien
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              </Link>
              <a href="tel:0765301532">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant="outline"
                    size="lg"
                    className="border-2 border-gray-300 text-[#241C1A] hover:bg-gray-50 rounded-xl px-8 h-12 font-semibold w-full shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Phone className="mr-2 w-4 h-4" />
                    Nous appeler
                  </Button>
                </motion.div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </GlobalLayout>
  );
};

export default HomePage;
