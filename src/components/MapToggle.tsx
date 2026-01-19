import { Map, Grid3X3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapToggleProps {
  isMapView: boolean;
  onToggle: () => void;
}

export function MapToggle({ isMapView, onToggle }: MapToggleProps) {
  return (
    <Button
      onClick={onToggle}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 px-6 py-6 rounded-full bg-charcoal hover:bg-charcoal/90 text-cream shadow-2xl hover:shadow-3xl transition-all hover:scale-105"
    >
      {isMapView ? (
        <>
          <Grid3X3 className="h-5 w-5 mr-2" />
          <span className="font-manrope font-semibold">Show Grid</span>
        </>
      ) : (
        <>
          <Map className="h-5 w-5 mr-2" />
          <span className="font-manrope font-semibold">Show Map</span>
        </>
      )}
    </Button>
  );
}
