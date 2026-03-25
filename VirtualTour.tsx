import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { properties } from "../data/properties";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  RotateCw,
  Move,
  Eye,
  Info,
  Compass,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

export function VirtualTour() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentRoom, setCurrentRoom] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [showInfo, setShowInfo] = useState(true);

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

  const rooms = [
    { name: "Salon", image: property.images[0] },
    { name: "Cuisine", image: property.images[1] },
    { name: "Chambre", image: property.images[2] },
  ];

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const rotateView = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  return (
    <div className={`${isFullscreen ? "fixed inset-0 z-50" : ""} bg-black`}>
      {/* Header */}
      <div className="bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate(`/property/${property.id}`)}
                className="gap-2 text-white hover:text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour
              </Button>
              <div className="hidden md:block">
                <h1 className="text-white text-lg">{property.title}</h1>
                <p className="text-white/60 text-sm">{property.city}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowInfo(!showInfo)}
                className="text-white hover:text-white hover:bg-white/10"
              >
                <Info className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFullscreen}
                className="text-white hover:text-white hover:bg-white/10"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative h-[calc(100vh-73px)] flex">
        {/* 3D Viewer */}
        <div className="flex-1 relative overflow-hidden">
          <motion.div
            key={currentRoom}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, rotate: rotation }}
            transition={{ duration: 0.5 }}
            className="h-full"
          >
            <ImageWithFallback
              src={rooms[currentRoom].image}
              alt={rooms[currentRoom].name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Overlay Info */}
          {showInfo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-4 left-4 right-4 md:right-auto"
            >
              <Card className="bg-black/60 backdrop-blur-md border-white/20 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-5 h-5 text-blue-400" />
                    <h2 className="text-xl">Visite Virtuelle 3D</h2>
                  </div>
                  <p className="text-white/80 text-sm">
                    Utilisez les contrôles pour explorer le bien en immersion
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Room Info */}
          <div className="absolute bottom-24 left-4 right-4 md:left-auto md:right-auto md:bottom-4 md:left-1/2 md:-translate-x-1/2">
            <Card className="bg-black/60 backdrop-blur-md border-white/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Compass className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-white font-medium">
                      {rooms[currentRoom].name}
                    </div>
                    <div className="text-white/60 text-sm">
                      Pièce {currentRoom + 1} sur {rooms.length}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <Button
              size="icon"
              onClick={rotateView}
              className="bg-black/60 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white"
            >
              <RotateCw className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              className="bg-black/60 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white"
            >
              <Move className="w-4 h-4" />
            </Button>
          </div>

          {/* Hotspots */}
          <div className="absolute inset-0 pointer-events-none">
            {currentRoom < rooms.length - 1 && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.2 }}
                onClick={() => setCurrentRoom(currentRoom + 1)}
                className="absolute top-1/2 right-12 -translate-y-1/2 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl pointer-events-auto hover:bg-blue-700 transition-colors"
                style={{
                  boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
                }}
              >
                <div className="text-center">
                  <div className="text-xs">Suivant</div>
                  <div className="text-2xl">→</div>
                </div>
              </motion.button>
            )}
            {currentRoom > 0 && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.2 }}
                onClick={() => setCurrentRoom(currentRoom - 1)}
                className="absolute top-1/2 left-12 -translate-y-1/2 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl pointer-events-auto hover:bg-blue-700 transition-colors"
                style={{
                  boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
                }}
              >
                <div className="text-center">
                  <div className="text-xs">Précédent</div>
                  <div className="text-2xl">←</div>
                </div>
              </motion.button>
            )}
          </div>
        </div>

        {/* Sidebar - Room Selector */}
        <div className="hidden lg:block w-80 bg-black/90 border-l border-white/10 overflow-y-auto">
          <div className="p-6">
            <h3 className="text-white text-lg mb-4">Pièces à visiter</h3>
            <div className="space-y-3">
              {rooms.map((room, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setCurrentRoom(index)}
                  className={`w-full text-left ${
                    currentRoom === index ? "ring-2 ring-blue-500" : ""
                  }`}
                >
                  <Card className="overflow-hidden bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                    <div className="h-32 overflow-hidden">
                      <ImageWithFallback
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-3">
                      <div className="text-white font-medium">{room.name}</div>
                      <div className="text-white/60 text-sm">Pièce {index + 1}</div>
                    </CardContent>
                  </Card>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              <Button
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800"
                onClick={() => navigate(`/property/${property.id}`)}
              >
                Voir les détails complets
              </Button>
              <Button
                variant="outline"
                className="w-full border-white/20 text-white hover:bg-white/10"
              >
                Demander une visite physique
              </Button>
            </div>

            <div className="mt-6 p-4 bg-blue-600/20 rounded-lg border border-blue-500/30">
              <h4 className="text-white font-medium mb-2">À propos</h4>
              <div className="text-white/80 text-sm space-y-1">
                <p>{property.area} m²</p>
                <p>{property.bedrooms} chambres</p>
                <p>{property.bathrooms} salles de bain</p>
                <p className="mt-3 pt-3 border-t border-white/10 text-xl text-blue-400">
                  {property.price.toLocaleString("fr-FR")} €
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Room Selector */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-md border-t border-white/10 p-4 overflow-x-auto">
        <div className="flex gap-3 min-w-max">
          {rooms.map((room, index) => (
            <button
              key={index}
              onClick={() => setCurrentRoom(index)}
              className={`flex-shrink-0 ${
                currentRoom === index ? "ring-2 ring-blue-500" : ""
              }`}
            >
              <Card className="w-32 overflow-hidden bg-white/5 border-white/10">
                <div className="h-20 overflow-hidden">
                  <ImageWithFallback
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-2">
                  <div className="text-white text-sm font-medium truncate">
                    {room.name}
                  </div>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
