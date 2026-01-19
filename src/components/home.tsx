import { useState, useEffect } from "react";
import { Header } from "./Header";
import { FilterBar } from "./FilterBar";
import { CategoryFilters } from "./CategoryFilters";
import { PropertyGrid } from "./PropertyGrid";
import { PropertyQuickView } from "./PropertyQuickView";
import { MapToggle } from "./MapToggle";
import { Property, Filters } from "@/types/property";
import { mockProperties } from "@/data/mockProperties";

function Home() {
  const [filters, setFilters] = useState<Filters>({
    dates: { from: undefined, to: undefined },
    guests: 0,
    priceRange: [0, 1000],
    propertyTypes: [],
    categories: [],
  });
  
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMapView, setIsMapView] = useState(false);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [isLoading, setIsLoading] = useState(false);

  // Filter properties based on current filters
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading delay for smoother UX
    const timer = setTimeout(() => {
      let filtered = [...mockProperties];

      // Filter by price range
      filtered = filtered.filter(
        (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      );

      // Filter by guests
      if (filters.guests > 0) {
        filtered = filtered.filter((p) => p.guests >= filters.guests);
      }

      // Filter by categories
      if (filters.categories.length > 0) {
        filtered = filtered.filter((p) =>
          filters.categories.includes(p.category)
        );
      }

      setFilteredProperties(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [filters]);

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleCategoryToggle = (category: string) => {
    setFilters((prev) => {
      const newCategories = prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories: newCategories };
    });
  };

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <FilterBar filters={filters} onFiltersChange={setFilters} />
      <CategoryFilters
        selectedCategories={filters.categories}
        onCategoryToggle={handleCategoryToggle}
      />

      {/* Main Content */}
      <main className="container mx-auto px-8 py-16">
        {isMapView ? (
          <div className="h-[600px] bg-white rounded-3xl shadow-lg flex items-center justify-center">
            <div className="text-center">
              <p className="font-fraunces text-2xl font-bold text-charcoal mb-2">
                Map View Coming Soon
              </p>
              <p className="font-manrope text-charcoal/60">
                Interactive map with property pins
              </p>
            </div>
          </div>
        ) : (
          <PropertyGrid
            properties={filteredProperties}
            onPropertyClick={handlePropertyClick}
            isLoading={isLoading}
          />
        )}
      </main>

      {/* Map Toggle Button */}
      <MapToggle isMapView={isMapView} onToggle={() => setIsMapView(!isMapView)} />

      {/* Quick View Modal */}
      <PropertyQuickView
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProperty(null);
        }}
      />
    </div>
  );
}

export default Home;

