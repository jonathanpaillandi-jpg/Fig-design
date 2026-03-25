import { useState, useMemo } from "react";
import { properties } from "../data/properties";
import { PropertyCard } from "./PropertyCard";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Search as SearchIcon, SlidersHorizontal, X, MapPin } from "lucide-react";
import { motion } from "motion/react";

export function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 2000000]);
  const [areaRange, setAreaRange] = useState([0, 500]);
  const [propertyType, setPropertyType] = useState<string>("all");
  const [bedrooms, setBedrooms] = useState<string>("all");
  const [energyRating, setEnergyRating] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState<string>("relevant");

  const filteredProperties = useMemo(() => {
    let results = properties.filter((property) => {
      const matchesSearch =
        searchTerm === "" ||
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesPrice =
        property.price >= priceRange[0] && property.price <= priceRange[1];

      const matchesArea =
        property.area >= areaRange[0] && property.area <= areaRange[1];

      const matchesType =
        propertyType === "all" || property.type === propertyType;

      const matchesBedrooms =
        bedrooms === "all" || property.bedrooms.toString() === bedrooms;

      const matchesEnergy =
        energyRating === "all" || property.energyRating === energyRating;

      return (
        matchesSearch &&
        matchesPrice &&
        matchesArea &&
        matchesType &&
        matchesBedrooms &&
        matchesEnergy
      );
    });

    // Sorting
    if (sortBy === "price-asc") {
      results.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      results.sort((a, b) => b.price - a.price);
    } else if (sortBy === "area-desc") {
      results.sort((a, b) => b.area - a.area);
    } else if (sortBy === "recent") {
      results.sort((a, b) => b.yearBuilt - a.yearBuilt);
    }

    return results;
  }, [searchTerm, priceRange, areaRange, propertyType, bedrooms, energyRating, sortBy]);

  const resetFilters = () => {
    setSearchTerm("");
    setPriceRange([0, 2000000]);
    setAreaRange([0, 500]);
    setPropertyType("all");
    setBedrooms("all");
    setEnergyRating("all");
    setSortBy("relevant");
  };

  const activeFiltersCount = [
    searchTerm !== "",
    priceRange[0] !== 0 || priceRange[1] !== 2000000,
    areaRange[0] !== 0 || areaRange[1] !== 500,
    propertyType !== "all",
    bedrooms !== "all",
    energyRating !== "all",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-4xl mb-4">Recherche Avancée</h1>
            <p className="text-blue-100 text-lg">
              Trouvez le bien parfait grâce à nos filtres intelligents
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5" />
                    Filtres
                    {activeFiltersCount > 0 && (
                      <Badge variant="default" className="bg-blue-600">
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden"
                  >
                    {showFilters ? <X className="w-4 h-4" /> : <SlidersHorizontal className="w-4 h-4" />}
                  </Button>
                </div>
              </CardHeader>
              {showFilters && (
                <CardContent className="space-y-6">
                  {/* Search */}
                  <div>
                    <label className="block text-sm mb-2">Recherche</label>
                    <div className="relative">
                      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                      <Input
                        placeholder="Ville, quartier..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Property Type */}
                  <div>
                    <label className="block text-sm mb-2">Type de bien</label>
                    <Select value={propertyType} onValueChange={setPropertyType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tous" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous</SelectItem>
                        <SelectItem value="Appartement">Appartement</SelectItem>
                        <SelectItem value="Maison">Maison</SelectItem>
                        <SelectItem value="Villa">Villa</SelectItem>
                        <SelectItem value="Loft">Loft</SelectItem>
                        <SelectItem value="Penthouse">Penthouse</SelectItem>
                        <SelectItem value="Studio">Studio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="block text-sm mb-2">
                      Prix: {priceRange[0].toLocaleString("fr-FR")} € - {priceRange[1].toLocaleString("fr-FR")} €
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      min={0}
                      max={2000000}
                      step={50000}
                      className="mt-2"
                    />
                  </div>

                  {/* Area Range */}
                  <div>
                    <label className="block text-sm mb-2">
                      Surface: {areaRange[0]} m² - {areaRange[1]} m²
                    </label>
                    <Slider
                      value={areaRange}
                      onValueChange={setAreaRange}
                      min={0}
                      max={500}
                      step={10}
                      className="mt-2"
                    />
                  </div>

                  {/* Bedrooms */}
                  <div>
                    <label className="block text-sm mb-2">Chambres</label>
                    <Select value={bedrooms} onValueChange={setBedrooms}>
                      <SelectTrigger>
                        <SelectValue placeholder="Toutes" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Toutes</SelectItem>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Energy Rating */}
                  <div>
                    <label className="block text-sm mb-2">DPE</label>
                    <Select value={energyRating} onValueChange={setEnergyRating}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tous" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous</SelectItem>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="B">B</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                        <SelectItem value="D">D</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={resetFilters}
                  >
                    Réinitialiser
                  </Button>
                </CardContent>
              )}
            </Card>
          </motion.div>

          {/* Results */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-2xl">
                    {filteredProperties.length} bien{filteredProperties.length !== 1 ? "s" : ""} trouvé{filteredProperties.length !== 1 ? "s" : ""}
                  </h2>
                  <p className="text-neutral-600 text-sm mt-1">
                    Résultats en temps réel
                  </p>
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Trier par" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevant">Plus pertinent</SelectItem>
                    <SelectItem value="price-asc">Prix croissant</SelectItem>
                    <SelectItem value="price-desc">Prix décroissant</SelectItem>
                    <SelectItem value="area-desc">Surface décroissante</SelectItem>
                    <SelectItem value="recent">Plus récent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {filteredProperties.length === 0 ? (
                <Card className="p-12 text-center">
                  <MapPin className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                  <h3 className="text-xl mb-2">Aucun bien trouvé</h3>
                  <p className="text-neutral-600 mb-6">
                    Essayez de modifier vos critères de recherche
                  </p>
                  <Button onClick={resetFilters}>Réinitialiser les filtres</Button>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
