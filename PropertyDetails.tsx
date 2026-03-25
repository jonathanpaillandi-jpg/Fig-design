import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { properties } from "../data/properties";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  ArrowLeft,
  Bed,
  Bath,
  Maximize,
  MapPin,
  Calendar,
  Zap,
  Car,
  Eye,
  Share2,
  Heart,
  Calculator,
  Download,
  CheckCircle2,
} from "lucide-react";
import { motion } from "motion/react";
import { FinanceCalculator } from "./FinanceCalculator";

export function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Bien non trouvé</h2>
          <Button onClick={() => navigate("/search")}>
            Retour à la recherche
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate("/search")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart
                  className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-1">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative h-[400px] md:h-[600px]"
            >
              <ImageWithFallback
                src={property.images[selectedImage]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              {property.virtualTour && (
                <Button
                  onClick={() => navigate(`/virtual-tour/${property.id}`)}
                  className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Visite Virtuelle 3D
                </Button>
              )}
            </motion.div>
            <div className="grid grid-cols-2 gap-1 h-[400px] md:h-[600px]">
              {property.images.slice(1, 5).map((img, index) => (
                <div
                  key={index}
                  className="relative cursor-pointer overflow-hidden group"
                  onClick={() => setSelectedImage(index + 1)}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${property.title} ${index + 2}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title & Price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className="bg-blue-600">{property.type}</Badge>
                    <Badge variant="outline">DPE: {property.energyRating}</Badge>
                    <Badge variant="outline">{property.availability}</Badge>
                  </div>
                  <h1 className="text-3xl md:text-4xl mb-4">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-2 text-neutral-600 mb-6">
                    <MapPin className="w-5 h-5" />
                    <span className="text-lg">{property.location}, {property.city}</span>
                  </div>
                  <div className="text-4xl text-blue-600">
                    {property.price.toLocaleString("fr-FR")} €
                  </div>
                  <div className="text-sm text-neutral-600 mt-2">
                    Soit {Math.round(property.price / property.area).toLocaleString("fr-FR")} € / m²
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Key Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Bed className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-2xl mb-1">{property.bedrooms}</div>
                      <div className="text-sm text-neutral-600">Chambres</div>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Bath className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-2xl mb-1">{property.bathrooms}</div>
                      <div className="text-sm text-neutral-600">Salles de bain</div>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Maximize className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-2xl mb-1">{property.area}</div>
                      <div className="text-sm text-neutral-600">m²</div>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Car className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-2xl mb-1">{property.parking}</div>
                      <div className="text-sm text-neutral-600">Parking</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="features">Équipements</TabsTrigger>
                  <TabsTrigger value="location">Localisation</TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>À propos de ce bien</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-neutral-600 leading-relaxed mb-6">
                        {property.description}
                      </p>
                      <div className="grid md:grid-cols-2 gap-4 pt-6 border-t border-neutral-200">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-5 h-5 text-blue-600" />
                          <div>
                            <div className="text-sm text-neutral-600">Année de construction</div>
                            <div className="font-medium">{property.yearBuilt}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Zap className="w-5 h-5 text-blue-600" />
                          <div>
                            <div className="text-sm text-neutral-600">Performance énergétique</div>
                            <div className="font-medium">Classe {property.energyRating}</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="features" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Équipements et prestations</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-4">
                        {property.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="location" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Localisation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-video bg-neutral-200 rounded-lg flex items-center justify-center mb-4">
                        <div className="text-center">
                          <MapPin className="w-12 h-12 text-neutral-400 mx-auto mb-2" />
                          <p className="text-neutral-600">
                            Carte interactive du quartier
                          </p>
                          <p className="text-sm text-neutral-500 mt-2">
                            {property.location}, {property.city}
                          </p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <div className="text-sm text-neutral-600 mb-1">Commerces</div>
                          <div className="font-medium">À 5 min</div>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <div className="text-sm text-neutral-600 mb-1">Transports</div>
                          <div className="font-medium">À 3 min</div>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <div className="text-sm text-neutral-600 mb-1">Écoles</div>
                          <div className="font-medium">À 10 min</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24 space-y-6"
            >
              {/* Contact Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Intéressé par ce bien ?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-800">
                    Demander une visite
                  </Button>
                  <Button variant="outline" className="w-full">
                    Contacter l'agent
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => navigate("/compare", { state: { propertyId: property.id } })}
                  >
                    Comparer
                  </Button>
                </CardContent>
              </Card>

              {/* Finance Calculator */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="w-5 h-5" />
                    Simulateur de prêt
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FinanceCalculator price={property.price} />
                </CardContent>
              </Card>

              {/* AI Insights */}
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">Analyse IA</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-blue-900 space-y-2">
                  <p>✓ Prix 5% en dessous du marché</p>
                  <p>✓ Quartier en forte croissance</p>
                  <p>✓ Excellent potentiel de valorisation</p>
                  <p>✓ Très bonne performance énergétique</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
