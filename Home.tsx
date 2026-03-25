import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Search, TrendingUp, MapPin, Eye, Calculator, GitCompare } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { properties } from "../data/properties";
import { PropertyCard } from "./PropertyCard";

export function Home() {
  const navigate = useNavigate();
  const featuredProperties = properties.slice(0, 3);

  const features = [
    {
      icon: Eye,
      title: "Visite Virtuelle 3D",
      description: "Explorez les biens immobiliers en immersion totale depuis chez vous",
    },
    {
      icon: Calculator,
      title: "Simulateur de Financement",
      description: "Calculez votre capacité d'emprunt et vos mensualités en temps réel",
    },
    {
      icon: GitCompare,
      title: "Comparateur Intelligent",
      description: "Comparez jusqu'à 4 biens côte à côte avec analyse détaillée",
    },
    {
      icon: MapPin,
      title: "Carte Interactive",
      description: "Découvrez les quartiers, commerces et transports à proximité",
    },
    {
      icon: TrendingUp,
      title: "Analyse de Marché IA",
      description: "Prédictions des prix et conseils personnalisés par intelligence artificielle",
    },
    {
      icon: Search,
      title: "Recherche Avancée",
      description: "Filtres intelligents et alertes personnalisées pour trouver le bien idéal",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl mb-6">
              L'Immobilier Réinventé par l'IA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Trouvez votre bien idéal grâce à la technologie de demain
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={() => navigate("/search")}
                className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6"
              >
                <Search className="w-5 h-5 mr-2" />
                Commencer ma recherche
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/virtual-tour/1")}
                className="border-white text-white hover:bg-white/10 text-lg px-8 py-6"
              >
                <Eye className="w-5 h-5 mr-2" />
                Découvrir une visite 3D
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          >
            {[
              { value: "15 000+", label: "Biens disponibles" },
              { value: "98%", label: "Clients satisfaits" },
              { value: "24h", label: "Réponse garantie" },
              { value: "100%", label: "Visites virtuelles" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl mb-2">{stat.value}</div>
                <div className="text-blue-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl mb-4">
              Une Expérience Immobilière Révolutionnaire
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Des technologies de pointe pour vous accompagner dans votre projet
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow border-neutral-200">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl mb-2">{feature.title}</h3>
                    <p className="text-neutral-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-between items-center mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl mb-2">
                Biens d'Exception
              </h2>
              <p className="text-xl text-neutral-600">
                Découvrez notre sélection premium
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/search")}
              className="hidden md:inline-flex"
            >
              Voir tous les biens
            </Button>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Button onClick={() => navigate("/search")}>
              Voir tous les biens
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">
              Prêt à Trouver Votre Futur Chez-Vous ?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Laissez notre IA vous guider vers le bien parfait
            </p>
            <Button
              size="lg"
              onClick={() => navigate("/search")}
              className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6"
            >
              Démarrer ma recherche
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
