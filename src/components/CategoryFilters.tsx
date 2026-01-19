import { categories } from "@/data/mockProperties";
import { Button } from "@/components/ui/button";

interface CategoryFiltersProps {
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
}

export function CategoryFilters({
  selectedCategories,
  onCategoryToggle,
}: CategoryFiltersProps) {
  return (
    <div className="bg-cream border-b border-charcoal/10">
      <div className="container mx-auto px-8 py-6">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategories.includes(category) ? "default" : "outline"}
              className={`rounded-full px-6 py-3 whitespace-nowrap font-manrope font-medium transition-all hover:scale-105 ${
                selectedCategories.includes(category)
                  ? "bg-charcoal hover:bg-charcoal/90 text-cream shadow-lg"
                  : "bg-white/60 hover:bg-white border-charcoal/10 shadow-sm hover:shadow-md"
              }`}
              onClick={() => onCategoryToggle(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
