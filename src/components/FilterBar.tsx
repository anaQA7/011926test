import { useState } from "react";
import { Calendar, Users, DollarSign, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Slider } from "@/components/ui/slider";
import { Filters } from "@/types/property";
import { format } from "date-fns";

interface FilterBarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [showPricePicker, setShowPricePicker] = useState(false);
  const [showPropertyTypes, setShowPropertyTypes] = useState(false);

  return (
    <div className="sticky top-[73px] z-40 bg-cream/80 backdrop-blur-lg border-b border-charcoal/10 shadow-sm">
      <div className="container mx-auto px-8 py-6">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Date Filter */}
          <Popover open={showDatePicker} onOpenChange={setShowDatePicker}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full px-6 py-6 bg-white/60 backdrop-blur-sm border-charcoal/10 shadow-md hover:shadow-lg transition-all hover:scale-105"
              >
                <Calendar className="h-4 w-4 mr-2" />
                <span className="font-manrope font-medium">
                  {filters.dates.from && filters.dates.to
                    ? `${format(filters.dates.from, "MMM d")} - ${format(filters.dates.to, "MMM d")}`
                    : "Add dates"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-4 bg-white rounded-3xl shadow-2xl border-charcoal/10">
              <CalendarComponent
                mode="range"
                selected={{
                  from: filters.dates.from,
                  to: filters.dates.to,
                }}
                onSelect={(range) => {
                  onFiltersChange({
                    ...filters,
                    dates: { from: range?.from, to: range?.to },
                  });
                }}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>

          {/* Guests Filter */}
          <Popover open={showGuestPicker} onOpenChange={setShowGuestPicker}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full px-6 py-6 bg-white/60 backdrop-blur-sm border-charcoal/10 shadow-md hover:shadow-lg transition-all hover:scale-105"
              >
                <Users className="h-4 w-4 mr-2" />
                <span className="font-manrope font-medium">
                  {filters.guests > 0 ? `${filters.guests} guests` : "Add guests"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6 bg-white rounded-3xl shadow-2xl border-charcoal/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-manrope font-semibold text-charcoal">Guests</p>
                    <p className="text-sm text-charcoal/60">How many travelers?</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full h-10 w-10"
                      onClick={() =>
                        onFiltersChange({
                          ...filters,
                          guests: Math.max(0, filters.guests - 1),
                        })
                      }
                      disabled={filters.guests === 0}
                    >
                      -
                    </Button>
                    <span className="font-manrope font-semibold w-8 text-center">
                      {filters.guests}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full h-10 w-10"
                      onClick={() =>
                        onFiltersChange({
                          ...filters,
                          guests: filters.guests + 1,
                        })
                      }
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Price Range Filter */}
          <Popover open={showPricePicker} onOpenChange={setShowPricePicker}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full px-6 py-6 bg-white/60 backdrop-blur-sm border-charcoal/10 shadow-md hover:shadow-lg transition-all hover:scale-105"
              >
                <DollarSign className="h-4 w-4 mr-2" />
                <span className="font-manrope font-medium">
                  ${filters.priceRange[0]} - ${filters.priceRange[1]}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6 bg-white rounded-3xl shadow-2xl border-charcoal/10">
              <div className="space-y-6">
                <div>
                  <p className="font-manrope font-semibold text-charcoal mb-2">Price Range</p>
                  <p className="text-sm text-charcoal/60 mb-4">Nightly rates</p>
                  <Slider
                    min={0}
                    max={1000}
                    step={50}
                    value={filters.priceRange}
                    onValueChange={(value) =>
                      onFiltersChange({
                        ...filters,
                        priceRange: [value[0], value[1]],
                      })
                    }
                    className="mb-4"
                  />
                  <div className="flex justify-between text-sm font-manrope font-medium">
                    <span>${filters.priceRange[0]}</span>
                    <span>${filters.priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Property Type Filter */}
          <Popover open={showPropertyTypes} onOpenChange={setShowPropertyTypes}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full px-6 py-6 bg-white/60 backdrop-blur-sm border-charcoal/10 shadow-md hover:shadow-lg transition-all hover:scale-105"
              >
                <Home className="h-4 w-4 mr-2" />
                <span className="font-manrope font-medium">
                  {filters.propertyTypes.length > 0
                    ? `${filters.propertyTypes.length} selected`
                    : "Property type"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6 bg-white rounded-3xl shadow-2xl border-charcoal/10">
              <div className="space-y-4">
                <p className="font-manrope font-semibold text-charcoal">Property Type</p>
                <div className="grid grid-cols-2 gap-3">
                  {["House", "Apartment", "Cabin", "Villa", "Loft", "Bungalow"].map((type) => (
                    <Button
                      key={type}
                      variant={filters.propertyTypes.includes(type) ? "default" : "outline"}
                      className={`rounded-2xl py-6 ${
                        filters.propertyTypes.includes(type)
                          ? "bg-terracotta hover:bg-terracotta/90 text-white"
                          : ""
                      }`}
                      onClick={() => {
                        const newTypes = filters.propertyTypes.includes(type)
                          ? filters.propertyTypes.filter((t) => t !== type)
                          : [...filters.propertyTypes, type];
                        onFiltersChange({
                          ...filters,
                          propertyTypes: newTypes,
                        });
                      }}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Clear Filters */}
          <Button
            variant="ghost"
            className="rounded-full px-6 py-6 text-terracotta hover:bg-terracotta/10 font-manrope font-medium"
            onClick={() =>
              onFiltersChange({
                dates: { from: undefined, to: undefined },
                guests: 0,
                priceRange: [0, 1000],
                propertyTypes: [],
                categories: [],
              })
            }
          >
            Clear all
          </Button>
        </div>
      </div>
    </div>
  );
}
