export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  city: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  energyRating: string;
  yearBuilt: number;
  parking: number;
  availability: string;
  virtualTour?: boolean;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Appartement Moderne avec Vue Panoramique",
    price: 485000,
    location: "15 Avenue de la République",
    city: "Paris 11ème",
    type: "Appartement",
    bedrooms: 3,
    bathrooms: 2,
    area: 95,
    image: "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzQxNzMxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzQxNzMxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1714860534425-7ce04e013dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwZGVzaWdufGVufDF8fHx8MTc3NDI0NTI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1611755489400-3c53602ab783?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjaW91cyUyMHBlbnRob3VzZSUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0MjcwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Superbe appartement contemporain offrant une vue imprenable sur Paris. Entièrement rénové avec des finitions haut de gamme, parquet en chêne, cuisine équipée Bulthaup, et climatisation réversible.",
    features: [
      "Balcon 12m²",
      "Cuisine équipée",
      "Parquet chêne massif",
      "Double vitrage",
      "Climatisation",
      "Cave",
      "Ascenseur",
      "Interphone vidéo",
    ],
    coordinates: {
      lat: 48.8566,
      lng: 2.3522,
    },
    energyRating: "B",
    yearBuilt: 2020,
    parking: 1,
    availability: "Immédiate",
    virtualTour: true,
  },
  {
    id: "2",
    title: "Villa d'Architecte avec Piscine",
    price: 1250000,
    location: "Chemin des Collines",
    city: "Aix-en-Provence",
    type: "Villa",
    bedrooms: 5,
    bathrooms: 3,
    area: 220,
    image: "https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc3NDIzMzYxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc3NDIzMzYxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1757264119066-2f627c6a6f03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdmlsbGElMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzc0MjAyMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1611755489400-3c53602ab783?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjaW91cyUyMHBlbnRob3VzZSUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0MjcwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Exceptionnelle villa d'architecte au cœur de la Provence. Architecture contemporaine, grandes baies vitrées, piscine à débordement chauffée, et terrain paysager de 2000m².",
    features: [
      "Piscine chauffée",
      "Terrain 2000m²",
      "Garage 2 voitures",
      "Home cinema",
      "Domotique",
      "Panneaux solaires",
      "Portail électrique",
      "Système d'alarme",
    ],
    coordinates: {
      lat: 43.5297,
      lng: 5.4474,
    },
    energyRating: "A",
    yearBuilt: 2022,
    parking: 2,
    availability: "Juin 2026",
    virtualTour: true,
  },
  {
    id: "3",
    title: "Loft Industriel Rénové",
    price: 395000,
    location: "Rue de la Monnaie",
    city: "Lyon 2ème",
    type: "Loft",
    bedrooms: 2,
    bathrooms: 1,
    area: 110,
    image: "https://images.unsplash.com/photo-1767706508383-097054618007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbG9mdCUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NzQyNzAyNTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1767706508383-097054618007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbG9mdCUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NzQyNzAyNTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzQxNzMxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1714860534425-7ce04e013dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwZGVzaWdufGVufDF8fHx8MTc3NDI0NTI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Magnifique loft dans ancienne usine textile rénovée. Volumes exceptionnels avec hauteur sous plafond de 4m, poutres apparentes, et verrière d'artiste. Idéal pour professionnel créatif.",
    features: [
      "Hauteur 4m",
      "Poutres apparentes",
      "Verrière d'artiste",
      "Cuisine ouverte",
      "Mezzanine",
      "Sol béton ciré",
      "Fibre optique",
      "Gardien",
    ],
    coordinates: {
      lat: 45.7640,
      lng: 4.8357,
    },
    energyRating: "C",
    yearBuilt: 2019,
    parking: 1,
    availability: "Immédiate",
    virtualTour: true,
  },
  {
    id: "4",
    title: "Penthouse Vue Mer Exceptionnelle",
    price: 890000,
    location: "Promenade des Anglais",
    city: "Nice",
    type: "Penthouse",
    bedrooms: 4,
    bathrooms: 3,
    area: 180,
    image: "https://images.unsplash.com/photo-1611755489400-3c53602ab783?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjaW91cyUyMHBlbnRob3VzZSUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0MjcwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1611755489400-3c53602ab783?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjaW91cyUyMHBlbnRob3VzZSUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0MjcwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzQxNzMxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1714860534425-7ce04e013dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwZGVzaWdufGVufDF8fHx8MTc3NDI0NTI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Penthouse d'exception en dernier étage avec vue panoramique à 360° sur la Baie des Anges. Terrasse de 120m² avec jacuzzi, prestations luxueuses, et conciergerie 24h/24.",
    features: [
      "Terrasse 120m²",
      "Jacuzzi privé",
      "Vue mer panoramique",
      "Conciergerie 24h",
      "Cave à vin",
      "Dressing sur mesure",
      "2 places parking",
      "Salle de sport",
    ],
    coordinates: {
      lat: 43.6947,
      lng: 7.2658,
    },
    energyRating: "A",
    yearBuilt: 2023,
    parking: 2,
    availability: "Avril 2026",
    virtualTour: true,
  },
  {
    id: "5",
    title: "Maison de Ville Avec Jardin",
    price: 625000,
    location: "Rue des Lilas",
    city: "Bordeaux",
    type: "Maison",
    bedrooms: 4,
    bathrooms: 2,
    area: 160,
    image: "https://images.unsplash.com/photo-1757264119066-2f627c6a6f03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdmlsbGElMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzc0MjAyMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1757264119066-2f627c6a6f03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdmlsbGElMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzc0MjAyMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc3NDIzMzYxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1611755489400-3c53602ab783?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjaW91cyUyMHBlbnRob3VzZSUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0MjcwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Charmante maison de ville bordelaise avec jardin arboré. Architecture typique en pierre de taille, cheminées d'époque, et extension moderne avec baie vitrée donnant sur le jardin.",
    features: [
      "Jardin 300m²",
      "Cheminée d'époque",
      "Pierre de taille",
      "Extension moderne",
      "Bureau indépendant",
      "Cellier",
      "Garage",
      "Proche commodités",
    ],
    coordinates: {
      lat: 44.8378,
      lng: -0.5792,
    },
    energyRating: "C",
    yearBuilt: 1920,
    parking: 1,
    availability: "Immédiate",
    virtualTour: false,
  },
  {
    id: "6",
    title: "Studio Étudiant Centre-Ville",
    price: 165000,
    location: "Boulevard Saint-Michel",
    city: "Paris 5ème",
    type: "Studio",
    bedrooms: 1,
    bathrooms: 1,
    area: 28,
    image: "https://images.unsplash.com/photo-1714860534425-7ce04e013dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwZGVzaWdufGVufDF8fHx8MTc3NDI0NTI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1714860534425-7ce04e013dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwZGVzaWdufGVufDF8fHx8MTc3NDI0NTI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767706508383-097054618007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbG9mdCUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NzQyNzAyNTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Studio optimisé en plein quartier Latin. Rénové avec goût, kitchenette équipée, salle d'eau moderne. Idéal investissement locatif étudiant. Proche universités et transports.",
    features: [
      "Meublé",
      "Kitchenette équipée",
      "Proche universités",
      "Fibre optique",
      "Cave",
      "Gardien",
      "Charges réduites",
      "Bon rendement locatif",
    ],
    coordinates: {
      lat: 48.8499,
      lng: 2.3444,
    },
    energyRating: "D",
    yearBuilt: 1960,
    parking: 0,
    availability: "Immédiate",
    virtualTour: false,
  },
];
