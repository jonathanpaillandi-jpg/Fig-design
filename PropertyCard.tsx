import { useNavigate } from "react-router";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Property } from "../data/properties";
import { Bed, Bath, Maximize, MapPin, Eye } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card
        className="overflow-hidden cursor-pointer hover:shadow-2xl transition-shadow border-neutral-200 group"
        onClick={() => navigate(`/property/${property.id}`)}
      >
        <div className="relative h-64 overflow-hidden">
          <ImageWithFallback
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className="bg-white text-blue-600 hover:bg-white">
              {property.type}
            </Badge>
            {property.virtualTour && (
              <Badge className="bg-blue-600 text-white">
                <Eye className="w-3 h-3 mr-1" />
                Visite 3D
              </Badge>
            )}
          </div>
          <div className="absolute top-4 right-4">
            <Badge className="bg-gradient-to-r from-blue-600 to-blue-800 text-white text-lg px-3 py-1">
              {property.price.toLocaleString("fr-FR")} €
            </Badge>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <div className="text-white text-sm flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {property.city}
            </div>
          </div>
        </div>

        <CardContent className="p-6">
          <h3 className="text-xl mb-2 line-clamp-1">{property.title}</h3>
          <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
            {property.description}
          </p>

          <div className="flex items-center gap-4 text-sm text-neutral-600">
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Maximize className="w-4 h-4" />
              <span>{property.area} m²</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center justify-between">
            <div className="text-sm text-neutral-600">
              DPE: <span className="font-semibold">{property.energyRating}</span>
            </div>
            <div className="text-sm text-blue-600 font-medium group-hover:text-blue-800">
              Voir les détails →
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
