import { useState } from "react";
import { X, Star, Users, Bed, Bath, MapPin } from "lucide-react";
import { Property } from "@/types/property";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface PropertyQuickViewProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyQuickView({
  property,
  isOpen,
  onClose,
}: PropertyQuickViewProps) {
  const [selectedDates, setSelectedDates] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({ from: undefined, to: undefined });

  if (!property) return null;

  const calculateNights = () => {
    if (!selectedDates.from || !selectedDates.to) return 0;
    const diffTime = Math.abs(selectedDates.to.getTime() - selectedDates.from.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const totalPrice = nights * property.price;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-0 bg-cream rounded-3xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Gallery */}
        <div className="grid grid-cols-2 gap-2 p-2 bg-white rounded-t-3xl">
          <div className="col-span-1 row-span-2">
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          {property.images.slice(1, 3).map((image, idx) => (
            <img
              key={idx}
              src={image}
              alt={`${property.title} ${idx + 2}`}
              className="w-full h-full object-cover rounded-2xl"
            />
          ))}
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge className="mb-3 bg-terracotta/10 text-terracotta border-terracotta/20">
                  {property.category}
                </Badge>
                <h2 className="font-fraunces font-bold text-4xl text-charcoal mb-2">
                  {property.title}
                </h2>
                <div className="flex items-center gap-2 text-charcoal/60">
                  <MapPin className="h-4 w-4" />
                  <span className="font-manrope">{property.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Star className="h-5 w-5 fill-gold text-gold" />
                <span className="font-manrope font-bold text-charcoal">
                  {property.rating}
                </span>
                <span className="font-manrope text-charcoal/60">
                  ({property.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Property Details */}
            <div className="flex items-center gap-6 text-charcoal/80 font-manrope">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>{property.guests} guests</span>
              </div>
              <div className="flex items-center gap-2">
                <Bed className="h-5 w-5" />
                <span>{property.bedrooms} bedrooms</span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="h-5 w-5" />
                <span>{property.bathrooms} bathrooms</span>
              </div>
            </div>
          </div>

          {/* Host Info */}
          <div className="flex items-center gap-4 p-6 bg-white rounded-2xl">
            <Avatar className="h-16 w-16">
              <AvatarImage src={property.host.avatar} alt={property.host.name} />
              <AvatarFallback>{property.host.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-manrope font-semibold text-charcoal">
                Hosted by {property.host.name}
              </p>
              <p className="text-sm text-charcoal/60 font-manrope">Superhost</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-fraunces font-bold text-2xl text-charcoal mb-3">
              About this space
            </h3>
            <p className="font-manrope text-charcoal/80 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="font-fraunces font-bold text-2xl text-charcoal mb-4">
              Amenities
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 p-3 bg-white rounded-xl"
                >
                  <div className="w-2 h-2 rounded-full bg-terracotta" />
                  <span className="font-manrope text-charcoal">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Section */}
          <div className="grid grid-cols-2 gap-8 p-8 bg-white rounded-3xl shadow-lg">
            {/* Calendar */}
            <div>
              <h3 className="font-fraunces font-bold text-xl text-charcoal mb-4">
                Select dates
              </h3>
              <Calendar
                mode="range"
                selected={{
                  from: selectedDates.from,
                  to: selectedDates.to,
                }}
                onSelect={(range) => {
                  setSelectedDates({
                    from: range?.from,
                    to: range?.to,
                  });
                }}
                numberOfMonths={1}
                className="rounded-2xl"
              />
            </div>

            {/* Booking Summary */}
            <div className="flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-fraunces font-bold text-4xl text-terracotta">
                      ${property.price}
                    </span>
                    <span className="text-charcoal/60 font-manrope">/ night</span>
                  </div>

                  {selectedDates.from && selectedDates.to && (
                    <div className="space-y-3 p-4 bg-cream rounded-xl">
                      <div className="flex justify-between font-manrope">
                        <span className="text-charcoal/80">
                          {format(selectedDates.from, "MMM d")} -{" "}
                          {format(selectedDates.to, "MMM d")}
                        </span>
                        <span className="font-semibold text-charcoal">
                          {nights} {nights === 1 ? "night" : "nights"}
                        </span>
                      </div>
                      <div className="flex justify-between font-manrope">
                        <span className="text-charcoal/80">
                          ${property.price} × {nights} nights
                        </span>
                        <span className="font-semibold text-charcoal">
                          ${totalPrice}
                        </span>
                      </div>
                      <div className="pt-3 border-t border-charcoal/10 flex justify-between font-manrope font-bold text-lg">
                        <span className="text-charcoal">Total</span>
                        <span className="text-terracotta">${totalPrice}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Button
                className="w-full py-6 rounded-2xl bg-terracotta hover:bg-terracotta/90 text-white font-manrope font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
                disabled={!selectedDates.from || !selectedDates.to}
              >
                Reserve
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
