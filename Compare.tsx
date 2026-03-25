import { useState } from "react";
import { useLocation } from "react-router";
import { properties } from "../data/properties";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { GitCompare, X, Bed, Bath, Maximize, Car, Calendar, Zap, MapPin } from "lucide-react";
import { motion } from "motion/react";

export function Compare() {
  const location = useLocation();
  const initialPropertyId = location.state?.propertyId;

  const [selectedProperties, setSelectedProperties] = useState<string[]>(
    initialPropertyId ? [initialPropertyId] : []
  );

  const addProperty = (id: string) => {
    if (selectedProperties.length < 4 && !selectedProperties.includes(id)) {
      setSelectedProperties([...selectedProperties, id]);
    }
  };

  const removeProperty = (id: string) => {
    setSelectedProperties(selectedProperties.filter((p) => p !== id));
  };

  const selectedPropertiesData = selectedProperties
    .map((id) => properties.find((p) => p.id === id))
    .filter(Boolean);

  const availableProperties = properties.filter(
    (p) => !selectedProperties.includes(p.id)
  );

  const compareItems = [
    { label: "Prix", key: "price", format: (val: number) => `${val.toLocaleString("fr-FR")} €` },
    { label: "Prix / m²", key: "pricePerSqm", format: (val: number) => `${val.toLocaleString("fr-FR")} €/m²` },
    { label: "Surface", key: "area", format: (val: number) => `${val} m²` },
    { label: "Chambres", key: "bedrooms", format: (val: number) => val.toString() },
    { label: "Salles de bain", key: "bathrooms", format: (val: number) => val.toString() },
    { label: "Parking", key: "parking", format: (val: number) => val.toString() },
    { label: "Année", key: "yearBuilt", format: (val: number) => val.toString() },
    { label: "DPE", key: "energyRating", format: (val: string) => val },
    { label: "Type", key: "type", format: (val: string) => val },
    { label: "Disponibilité", key: "availability", format: (val: string) => val },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <GitCompare className="w-8 h-8" />
              <h1 className="text-3xl md:text-4xl">Comparateur de Biens</h1>
            </div>
            <p className="text-blue-100 text-lg">
              Comparez jusqu'à 4 biens côte à côte pour faire le meilleur choix
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Property Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                Sélectionnez les biens à comparer ({selectedProperties.length}/4)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select onValueChange={addProperty}>
                <SelectTrigger>
                  <SelectValue placeholder="Ajouter un bien à comparer" />
                </SelectTrigger>
                <SelectContent>
                  {availableProperties.map((property) => (
                    <SelectItem key={property.id} value={property.id}>
                      {property.title} - {property.price.toLocaleString("fr-FR")} €
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </motion.div>

        {selectedPropertiesData.length === 0 ? (
          <Card className="p-12 text-center">
            <GitCompare className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h3 className="text-xl mb-2">Aucun bien sélectionné</h3>
            <p className="text-neutral-600">
              Sélectionnez des biens pour commencer la comparaison
            </p>
          </Card>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="overflow-x-auto"
          >
            <div className="min-w-[800px]">
              {/* Images Row */}
              <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: `repeat(${selectedPropertiesData.length}, 1fr)` }}>
                {selectedPropertiesData.map((property) => (
                  <Card key={property.id} className="relative overflow-hidden">
                    <button
                      onClick={() => removeProperty(property.id)}
                      className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors"
                    >
                      <X className="w-4 h-4 text-red-600" />
                    </button>
                    <div className="h-48 overflow-hidden">
                      <ImageWithFallback
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="text-lg mb-2 line-clamp-2">{property.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-neutral-600 mb-2">
                        <MapPin className="w-4 h-4" />
                        {property.city}
                      </div>
                      <div className="text-2xl text-blue-600">
                        {property.price.toLocaleString("fr-FR")} €
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Comparison Table */}
              <Card>
                <CardContent className="p-0">
                  <table className="w-full">
                    <tbody>
                      {compareItems.map((item, index) => {
                        const values = selectedPropertiesData.map((p) => {
                          if (item.key === "pricePerSqm") {
                            return Math.round(p.price / p.area);
                          }
                          return p[item.key as keyof typeof p];
                        });

                        // Find best value for highlighting
                        let bestIndex = -1;
                        if (item.key === "price" || item.key === "pricePerSqm") {
                          bestIndex = values.indexOf(Math.min(...(values as number[])));
                        } else if (["area", "bedrooms", "bathrooms", "parking", "yearBuilt"].includes(item.key)) {
                          bestIndex = values.indexOf(Math.max(...(values as number[])));
                        } else if (item.key === "energyRating") {
                          const ratingOrder = ["A", "B", "C", "D", "E", "F", "G"];
                          const ratings = values as string[];
                          const bestRating = ratings.reduce((best, current) =>
                            ratingOrder.indexOf(current) < ratingOrder.indexOf(best) ? current : best
                          );
                          bestIndex = ratings.indexOf(bestRating);
                        }

                        return (
                          <tr
                            key={item.key}
                            className={index % 2 === 0 ? "bg-neutral-50" : "bg-white"}
                          >
                            <td className="p-4 font-medium border-r border-neutral-200 w-48">
                              {item.label}
                            </td>
                            {values.map((value, idx) => (
                              <td
                                key={idx}
                                className={`p-4 text-center ${
                                  idx === bestIndex
                                    ? "bg-green-50 font-semibold text-green-700"
                                    : ""
                                }`}
                              >
                                {item.format(value as any)}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="mt-8 grid gap-4" style={{ gridTemplateColumns: `repeat(${selectedPropertiesData.length}, 1fr)` }}>
                {selectedPropertiesData.map((property) => (
                  <Card key={property.id}>
                    <CardHeader>
                      <CardTitle className="text-sm">Caractéristiques</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Bed className="w-4 h-4 text-blue-600" />
                        <span>{property.bedrooms} chambres</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Bath className="w-4 h-4 text-blue-600" />
                        <span>{property.bathrooms} salles de bain</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Maximize className="w-4 h-4 text-blue-600" />
                        <span>{property.area} m²</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Car className="w-4 h-4 text-blue-600" />
                        <span>{property.parking} parking</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span>{property.yearBuilt}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Zap className="w-4 h-4 text-blue-600" />
                        <span>DPE {property.energyRating}</span>
                      </div>
                      <Button className="w-full mt-4" size="sm">
                        Voir les détails
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
