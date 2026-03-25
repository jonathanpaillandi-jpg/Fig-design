import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { 
  Star, ArrowRight, Phone, Mail, Target, Users, 
  ChevronRight, Shield, BarChart3, Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import GlobalLayout from "@/components/GlobalLayout";
import SEO, { schemas } from "@/components/SEO";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// Photo de Bordeaux - Pont de Pierre et Garonne
const HERO_IMAGE = "https://images.unsplash.com/photo-1662114256620-3b10b8ed0875?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwyfHxCb3JkZWF1eCUyMEdhcm9ubmUlMjByaXZlciUyMGNpdHlzY2FwZXxlbnwwfHx8fDE3NzE1MzkzNzd8MA&ixlib=rb-4.1.0&q=85";

/**
 * Page d'accueil - Style épuré avec avis Trustpilot dynamiques
 * Mode présentation: ajouter ?presentation=1 à l'URL pour masquer "Analyse stratégique"
 */
const HomePage = () => {
  const [reviews, setReviews] = useState([]);
  const [trustpilotStats, setTrustpilotStats] = useState({
    rating: 4.9,
    review_count: 4552
  });
  const [searchParams] = useSearchParams();
  
  // Mode présentation : masque la section Analyse stratégique
  const isPresentationMode = searchParams.get('presentation') === '1';

  // Récupérer les stats Trustpilot
  useEffect(() => {
    const fetchTrustpilotStats = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/trustpilot/stats`);
        if (response.data.success) {
          setTrustpilotStats({
            rating: response.data.rating,
            review_count: response.data.review_count
          });
        }
      } catch (error) {
        console.error("Erreur Trustpilot:", error);
      }
    };
    fetchTrustpilotStats();
  }, []);

  // Avis Liberkeys simulés (en production, ces données viendraient de l'API Trustpilot)
  // Sélection des 5 avis les plus récents sans mention de nom d'agent
  const mockReviews = [
    {
      author: "Jocelyne HUMBERT",
      date: "19 février 2025",
      rating: 5,
      title: "Très professionnel et sympathique",
      text: "Une excellente expérience. Très professionnel et sympathique. Je recommande vivement!"
    },
    {
      author: "Marie-Claire D.",
      date: "18 février 2025",
      rating: 5,
      title: "Vente rapide et efficace",
      text: "Notre maison vendue en moins d'un mois! Un accompagnement de qualité du début à la fin. Merci Liberkeys!"
    },
    {
      author: "Philippe MARTIN",
      date: "17 février 2025",
      rating: 5,
      title: "Service au top",
      text: "Réactivité, professionnalisme et transparence. L'équipe a su nous guider avec expertise tout au long de notre projet."
    },
    {
      author: "Sandrine B.",
      date: "16 février 2025",
      rating: 5,
      title: "Expérience parfaite",
      text: "De l'estimation à la signature, tout s'est passé parfaitement. Les conseils étaient pertinents et le suivi impeccable."
    },
    {
      author: "Laurent DUPONT",
      date: "15 février 2025",
      rating: 5,
      title: "Je recommande à 100%",
      text: "Liberkeys a vendu notre appartement au prix souhaité. Communication fluide et équipe disponible. Merci!"
    }
  ];

  useEffect(() => {
    setReviews(mockReviews);
  }, []);

  // Formater le nombre d'avis (4552 -> "4 552")
  const formatReviewCount = (count) => {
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

  return (
    <GlobalLayout>
      {/* SEO */}
      <SEO 
        title="Mandataires Immobiliers à Bordeaux"
        description="Élodie Vavasseur & Jonathan Paillandi, mandataires immobiliers Liberkeys à Bordeaux et Le Bouscat. Estimation gratuite, accompagnement personnalisé. Note Trustpilot 4.9/5."
        path="/"
        schema={schemas.homepage}
      />

      {/* ========== HERO SECTION ========== */}
      <section className="bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl py-6 md:py-10">
          <div className="relative rounded-2xl overflow-hidden min-h-[80vh] flex flex-col justify-between">
            {/* Background Image - Bordeaux */}
            <img 
              src={HERO_IMAGE}
              alt="Bordeaux - Pont de Pierre"
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Overlay léger pour lisibilité */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent via-transparent to-black/50" style={{ height: "100%" }} />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-white via-white/80 to-transparent" style={{ height: "50%" }} />
            
            {/* Texte + CTA - En haut */}
            <div className="relative z-10 p-6 md:p-10 flex flex-col items-center text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a2332] mb-2 leading-relaxed">
                Votre vente mérite une lecture <em className="italic text-[#00C9A7]">précise.</em>
              </h1>
              <p className="text-[#8799a8] text-base sm:text-lg mb-10 font-light mt-4">
                Estimation, analyse de stratégie et accompagnement sur mesure à Bordeaux et sa métropole.
              </p>
              
              <div className="flex flex-col items-center gap-4 w-full max-w-lg">
                {/* CTA Principal - Analyser */}
                {!isPresentationMode && (
                  <div className="w-full">
                    <Link to="/analyse" className="w-full">
                      <Button 
                        size="lg"
                        className="w-full bg-[#00D9A5] hover:bg-[#00B68F] text-[#241C1A] border-0 rounded-2xl px-6 h-auto py-3.5 md:py-5 flex flex-col items-center gap-1"
                        data-testid="hero-analyse-btn"
                      >
                        <span className="text-lg font-bold">Analyser ma vente</span>
                        <span className="text-xs font-normal text-[#241C1A]/70">Révimo révèle ce que les autres ne mesurent pas</span>
                      </Button>
                    </Link>
                  </div>
                )}
                {/* CTAs Secondaires - Côte à côte */}
                <div className="grid grid-cols-2 gap-3 w-full">
                  <Link to={isPresentationMode ? "/vendre?presentation=1" : "/vendre"} className="w-full">
                    <Button 
                      size="lg"
                      className="w-full bg-[#2c3a47] hover:bg-[#374956] text-[#00C9A7] border-0 rounded-2xl px-4 h-auto py-4 flex flex-col items-center gap-1"
                      data-testid="hero-estimate-btn"
                    >
                      <span className="text-sm font-bold">Estimer mon bien</span>
                      <span className="text-xs font-normal text-[#00C9A7]/70">Données DVF officielles</span>
                    </Button>
                  </Link>
                  <Link to="/acheter" className="w-full">
                    <Button 
                      size="lg"
                      className="w-full bg-[#2c3a47] hover:bg-[#374956] text-[#00C9A7] border-0 rounded-2xl px-4 h-auto py-4 flex flex-col items-center gap-1"
                      data-testid="hero-acheter-btn"
                    >
                      <span className="text-sm font-bold">Rechercher un bien</span>
                      <span className="text-xs font-normal text-[#00C9A7]/70">Réseau intercabinet</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Logo + Trustpilot - En bas au centre */}
            <div className="relative z-10 px-6 pb-4 md:px-10 md:pb-6 flex flex-col items-center gap-2 mt-auto">
              {/* Logo Liberkeys + Crédit Mutuel Arkea */}
              <div className="h-14 md:h-11 overflow-hidden">
                <img 
                  src="https://customer-assets.emergentagent.com/job_ff244115-b9a8-4f83-b9df-adb3c4298a78/artifacts/o2nhg1oy_LOGO%20%2B%20CM%20ARKEA%202-2%20%282%29.png"
                  alt="Liberkeys - Crédit Mutuel Arkea"
                  className="h-[255px] w-auto -mt-[98px] sm:-mt-[106px]"
                />
              </div>
              
              {/* Trustpilot */}
              <div className="flex items-center gap-2 justify-center">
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
            </div>
          </div>
        </div>
      </section>

      {/* ========== SECTION AGENTS ========== */}
      <section className="py-12 bg-white" id="equipe">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-[#241C1A] text-center mb-3">
            Vos conseillers
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-3xl mx-auto italic text-base md:text-lg leading-relaxed">
            À Bordeaux, chaque vente mérite une analyse précise du marché, un positionnement juste et une stratégie adaptée.
          </p>

          <div className="flex flex-col md:flex-row gap-10 justify-center">
            {agents.map((agent, index) => (
              <div 
                key={agent.name}
                className="flex items-center gap-4 sm:gap-8 bg-gray-50 rounded-2xl p-5 sm:p-8 flex-1 max-w-xl"
                data-testid={`agent-card-${index}`}
              >
                <div className="w-28 h-28 sm:w-48 sm:h-48 flex-shrink-0 overflow-hidden rounded-full bg-gray-100">
                  <img 
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-[#241C1A]">{agent.name}</h3>
                  <p className="text-[#ED9473] text-sm sm:text-base mb-3 sm:mb-4">{agent.role}</p>
                  <div className="space-y-2 sm:space-y-3">
                    <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 sm:gap-3 text-gray-600 hover:text-[#ED9473] text-sm sm:text-base">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                      {agent.phone}
                    </a>
                    <a href={`mailto:${agent.email}`} className="flex items-center gap-2 sm:gap-3 text-gray-600 hover:text-[#ED9473] text-xs sm:text-base">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                      <span className="truncate">{agent.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DÉTAILS AVANTAGES - GRILLE 2x2 ========== */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          
          {/* Ligne 1 */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            
            {/* Bloc 1 - Gagnez du temps */}
            <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="advantage-bloc-1">
              <img 
                src="https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/m16f8alx_iStock-1647734399.jpg"
                alt="Gagnez du temps"
                className="w-full h-64 object-cover rounded-xl mb-5"
              />
              <h3 className="text-xl font-bold text-[#241C1A] mb-3">
                <span className="bg-[#00D9A5] px-2">Gagnez du temps</span>
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Une technologie permettant à <strong>nos agents de délivrer une expérience optimale</strong> :
              </p>
              <ul className="space-y-1 text-gray-700 text-sm mb-4">
                <li>- <strong>Digitalisation</strong> de la paperasse</li>
                <li>- <strong>Partage d'informations</strong> en temps réel</li>
                <li>- <strong>Réactivité et transparence</strong></li>
              </ul>
              <p className="text-gray-700 text-sm mb-3">
                Liberkeys <strong>vend 2x plus vite</strong> que les autres agences.
              </p>
              <a href="/contact" className="text-[#00D9A5] font-medium text-sm underline hover:text-[#00B68F]">
                Être rappelé par votre Agent
              </a>
            </div>

            {/* Bloc 2 - Vendez au meilleur prix */}
            <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="advantage-bloc-2">
              <img 
                src="https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/7oewm33l_iStock-1360480497.jpg"
                alt="Vendez au meilleur prix"
                className="w-full h-64 object-cover rounded-xl mb-5"
              />
              <h3 className="text-xl font-bold text-[#241C1A] mb-3">
                <span className="bg-[#00D9A5] px-2">Vendez au meilleur prix</span>
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Notre méthode combine <strong>expertise locale et outils technologiques</strong> :
              </p>
              <ul className="space-y-1 text-gray-700 text-sm mb-4">
                <li>- <strong>Analyse DVF</strong> des transactions réelles</li>
                <li>- <strong>Étude de marché</strong> personnalisée</li>
                <li>- <strong>Stratégie de prix</strong> optimisée</li>
              </ul>
              <p className="text-gray-700 text-sm mb-3">
                Nos vendeurs obtiennent <strong>3% de plus</strong> que le marché.
              </p>
              <a href="/vendre" className="text-[#00D9A5] font-medium text-sm underline hover:text-[#00B68F]">
                Estimer mon bien gratuitement
              </a>
            </div>
          </div>

          {/* Ligne 2 */}
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Bloc 3 - Un accompagnement sur-mesure */}
            <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="advantage-bloc-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/33fypohi_iStock-1511464706.jpg"
                alt="Accompagnement sur-mesure"
                className="w-full h-64 object-cover object-[center_25%] rounded-xl mb-5"
              />
              <h3 className="text-xl font-bold text-[#241C1A] mb-3">
                <span className="bg-[#00D9A5] px-2">Un accompagnement sur-mesure</span>
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                <strong>Un agent dédié vous accompagne</strong> de A à Z :
              </p>
              <ul className="space-y-1 text-gray-700 text-sm mb-4">
                <li>- <strong>Disponibilité</strong> 7j/7</li>
                <li>- <strong>Conseils personnalisés</strong> à chaque étape</li>
                <li>- <strong>Négociation experte</strong> pour vos intérêts</li>
              </ul>
              <p className="text-gray-700 text-sm mb-3">
                Satisfaction client notée <strong>4,9/5 sur Trustpilot</strong>.
              </p>
              <a href="/a-propos" className="text-[#00D9A5] font-medium text-sm underline hover:text-[#00B68F]">
                Découvrir notre équipe
              </a>
            </div>

            {/* Bloc 4 - Une équipe à votre écoute */}
            <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="advantage-bloc-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_a34ccb7a-27ce-4818-8f90-3e26bd2289bf/artifacts/oeueorj4_iStock-1994424006.jpg"
                alt="Équipe à votre écoute"
                className="w-full h-64 object-cover object-[center_20%] rounded-xl mb-5"
              />
              <h3 className="text-xl font-bold text-[#241C1A] mb-3">
                <span className="bg-[#00D9A5] px-2">Une équipe à votre écoute</span>
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                <strong>Nous répondons à toutes vos questions</strong> :
              </p>
              <ul className="space-y-1 text-gray-700 text-sm mb-4">
                <li>- <strong>Support dédié</strong> par téléphone et email</li>
                <li>- <strong>Conseils juridiques</strong> et administratifs</li>
                <li>- <strong>Accompagnement</strong> jusqu'à la signature</li>
              </ul>
              <p className="text-gray-700 text-sm mb-3">
                Une équipe <strong>réactive et bienveillante</strong>.
              </p>
              <a href="/contact" className="text-[#00D9A5] font-medium text-sm underline hover:text-[#00B68F]">
                Nous contacter
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ========== BLOC 1 - DES CLIENTS SATISFAITS ========== */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl text-center">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-4">
            DES CLIENTS SATISFAITS
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl font-bold text-[#241C1A]">{trustpilotStats.rating}/5</span>
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-7 h-7 bg-[#00B67A] flex items-center justify-center">
                  <Star className="w-4 h-4 text-white fill-white" />
                </div>
              ))}
            </div>
          </div>
          <p className="text-gray-700 text-lg">
            <a 
              href="https://fr.trustpilot.com/review/liberkeys.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#00B67A] font-medium hover:underline"
            >
              Liberkeys
            </a>
            {" "}est classé numéro 1 sur Trustpilot ({formatReviewCount(trustpilotStats.review_count)} avis) dans la catégorie Immobilier en France.
          </p>
        </div>
      </section>

      {/* ========== BLOC 2 - UN ANCRAGE LOCAL ========== */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl text-center">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-6">
            UN ANCRAGE LOCAL
          </p>
          <img 
            src="https://customer-assets.emergentagent.com/job_ff244115-b9a8-4f83-b9df-adb3c4298a78/artifacts/fhe85y6a_image.png"
            alt="Liberkeys en France - Carte des agences"
            className="w-80 md:w-96 mx-auto mb-6"
          />
          <p className="text-gray-700 max-w-xl mx-auto">
            Liberkeys compte 230 agents opérant dans les grandes villes et en périphérie de ces dernières.
          </p>
        </div>
      </section>

      {/* ========== BLOC 3 - UN RÉSEAU RECOMMANDÉ ========== */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl text-center">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-4">
            UN RÉSEAU RECOMMANDÉ
          </p>
          <img 
            src="https://customer-assets.emergentagent.com/job_ff244115-b9a8-4f83-b9df-adb3c4298a78/artifacts/vyz61a7h_image.png"
            alt="Médias qui recommandent Liberkeys"
            className="max-w-3xl w-full mx-auto mb-4"
          />
          <p className="text-gray-600 text-sm max-w-xl mx-auto">
            <strong>Le Crédit Mutuel Arkéa</strong> est actionnaire majoritaire de Liberkeys, garantissant la solidité et la fiabilité de notre réseau.
          </p>
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className={`grid ${isPresentationMode ? 'md:grid-cols-4' : 'md:grid-cols-5'} gap-6`}>
            {!isPresentationMode && (
              <Link to="/analyse" className="group h-full" data-testid="service-analyse">
                <div className="bg-white rounded-xl p-6 border border-gray-200 h-full hover:border-[#00D9A5] transition-colors flex flex-col">
                  <BarChart3 className="w-8 h-8 text-[#ED9473] mb-4" />
                  <h3 className="font-bold text-[#241C1A] mb-2">Analyse stratégique</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">
                    Votre bien est en vente ? Mesurez son alignement avec le marché.
                  </p>
                  <span className="text-[#00D9A5] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                    Analyser <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            )}

            <Link to={isPresentationMode ? "/vendre?presentation=1" : "/vendre"} className="group h-full" data-testid="service-estimation">
              <div className="bg-white rounded-xl p-6 border border-gray-200 h-full hover:border-[#00D9A5] transition-colors flex flex-col">
                <Target className="w-8 h-8 text-[#ED9473] mb-4" />
                <h3 className="font-bold text-[#241C1A] mb-2">Estimation gratuite</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  Découvrez la valeur de votre bien grâce à nos données DVF.
                </p>
                <span className="text-[#00D9A5] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  Estimer <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link to="/acheter" className="group h-full" data-testid="service-acheter">
              <div className="bg-white rounded-xl p-6 border border-gray-200 h-full hover:border-[#00D9A5] transition-colors flex flex-col">
                <Home className="w-8 h-8 text-[#ED9473] mb-4" />
                <h3 className="font-bold text-[#241C1A] mb-2">Rechercher<br /> un bien</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  Accédez à un réseau élargi grâce à notre approche intercabinet.
                </p>
                <span className="text-[#00D9A5] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  Acheter <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
            
            <Link to={isPresentationMode ? "/comprendre?presentation=1" : "/comprendre"} className="group h-full" data-testid="service-comprendre">
              <div className="bg-white rounded-xl p-6 border border-gray-200 h-full hover:border-[#00D9A5] transition-colors flex flex-col">
                <Shield className="w-8 h-8 text-[#ED9473] mb-4" />
                <h3 className="font-bold text-[#241C1A] mb-2">Comprendre<br /> le marché</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  Prix, taux, dynamique locale... Des clés pour décider.
                </p>
                <span className="text-[#00D9A5] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  Découvrir <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
            
            <Link to={isPresentationMode ? "/apporteurs?presentation=1" : "/apporteurs"} className="group h-full" data-testid="service-apporteurs">
              <div className="bg-white rounded-xl p-6 border border-gray-200 h-full hover:border-[#00D9A5] transition-colors flex flex-col">
                <Users className="w-8 h-8 text-[#ED9473] mb-4" />
                <h3 className="font-bold text-[#241C1A] mb-2">Recommander un vendeur</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  Mettez-nous en relation et soyez récompensé.
                </p>
                <span className="text-[#00D9A5] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  En savoir plus <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== CTA FINAL ========== */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#241C1A] mb-4">
            Prêt à vous lancer ?
          </h2>
          <p className="text-gray-600 mb-8">
            Nous estimons votre bien immobilier gratuitement, sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/vendre">
              <Button 
                size="lg"
                className="bg-[#00D9A5] hover:bg-[#00B68F] text-[#241C1A] rounded-lg px-8 h-12 font-medium"
                data-testid="cta-final-btn"
              >
                Estimer mon bien
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <a href="tel:0765301532">
              <Button 
                variant="outline"
                size="lg"
                className="border-gray-300 text-[#241C1A] hover:bg-gray-50 rounded-lg px-8 h-12 font-medium w-full"
              >
                <Phone className="mr-2 w-4 h-4" />
                Nous appeler
              </Button>
            </a>
          </div>
        </div>
      </section>
    </GlobalLayout>
  );
};

export default HomePage;