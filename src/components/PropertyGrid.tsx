import { Property } from "@/types/property";
import { PropertyCard } from "./PropertyCard";
import { Skeleton } from "@/components/ui/skeleton";

interface PropertyGridProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
}

export function PropertyGrid({
  properties,
  onPropertyClick,
  isLoading = false,
  hasMore = false,
  onLoadMore,
}: PropertyGridProps) {
  if (isLoading && properties.length === 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="space-y-4">
            <Skeleton className="aspect-[16/10] rounded-3xl bg-white/60" />
            <Skeleton className="h-6 w-3/4 bg-white/60" />
            <Skeleton className="h-4 w-1/2 bg-white/60" />
            <Skeleton className="h-8 w-1/3 bg-white/60" />
          </div>
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="font-fraunces text-3xl font-bold text-charcoal mb-4">
          No properties found
        </p>
        <p className="font-manrope text-charcoal/60">
          Try adjusting your filters to see more results
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {properties.map((property, index) => (
          <PropertyCard
            key={property.id}
            property={property}
            onQuickView={() => onPropertyClick(property)}
            index={index}
          />
        ))}
      </div>
      
      {isLoading && properties.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-8">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-4">
              <Skeleton className="aspect-[16/10] rounded-3xl bg-white/60" />
              <Skeleton className="h-6 w-3/4 bg-white/60" />
              <Skeleton className="h-4 w-1/2 bg-white/60" />
              <Skeleton className="h-8 w-1/3 bg-white/60" />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
