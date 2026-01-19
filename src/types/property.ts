export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  description: string;
  host: {
    name: string;
    avatar: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Filters {
  dates: {
    from: Date | undefined;
    to: Date | undefined;
  };
  guests: number;
  priceRange: [number, number];
  propertyTypes: string[];
  categories: string[];
}
