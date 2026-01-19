import { useState } from "react";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Property } from "@/types/property";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  onQuickView: () => void;
  index: number;
}

export function PropertyCard({ property, onQuickView, index }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showCarousel, setShowCarousel] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prev) => (prev - 1 + property.images.length) % property.images.length
    );
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div
      className="group cursor-pointer animate-fade-up"
      style={{
        animationDelay: `${index * 50}ms`,
        animationFillMode: "both",
      }}
      onClick={onQuickView}
      onMouseEnter={() => setShowCarousel(true)}
      onMouseLeave={() => setShowCarousel(false)}
    >
      <div className="rounded-3xl overflow-hidden bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-1">
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* Image with vignette overlay */}
          <div className="relative w-full h-full">
            <img
              src={property.images[currentImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />
          </div>

          {/* Wishlist Heart */}
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "absolute top-4 right-4 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all",
              isWishlisted && "animate-scale-bounce"
            )}
            onClick={toggleWishlist}
          >
            <Heart
              className={cn(
                "h-5 w-5 transition-colors",
                isWishlisted ? "fill-terracotta text-terracotta" : "text-charcoal"
              )}
            />
          </Button>

          {/* Carousel Controls */}
          {showCarousel && property.images.length > 1 && (
            <div className="absolute inset-0 flex items-center justify-between px-4">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg"
                onClick={prevImage}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg"
                onClick={nextImage}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          )}

          {/* Image Dots */}
          {showCarousel && property.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    idx === currentImageIndex
                      ? "bg-white w-6"
                      : "bg-white/50"
                  )}
                />
              ))}
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-cream/90 backdrop-blur-sm">
            <span className="text-xs font-manrope font-semibold text-charcoal">
              {property.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          {/* Location & Rating */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-fraunces font-bold text-xl text-charcoal mb-1 truncate">
                {property.title}
              </h3>
              <p className="text-sm text-charcoal/60 font-manrope">
                {property.location}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="h-4 w-4 fill-gold text-gold" />
              <span className="font-manrope font-semibold text-sm text-charcoal">
                {property.rating}
              </span>
              <span className="font-manrope text-sm text-charcoal/60">
                ({property.reviewCount})
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="flex items-center gap-3 text-sm text-charcoal/60 font-manrope">
            <span>{property.guests} guests</span>
            <span>•</span>
            <span>{property.bedrooms} bedrooms</span>
            <span>•</span>
            <span>{property.bathrooms} baths</span>
          </div>

          {/* Price */}
          <div className="pt-3 border-t border-charcoal/10">
            <div className="flex items-baseline gap-1">
              <span className="font-fraunces font-bold text-2xl text-terracotta">
                ${property.price}
              </span>
              <span className="text-sm text-charcoal/60 font-manrope">/ night</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
