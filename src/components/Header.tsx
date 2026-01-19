import { Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-lg border-b border-charcoal/10">
      <div className="container mx-auto px-8 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl font-fraunces font-bold text-terracotta">
              wanderspace
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-charcoal/40" />
              <Input
                type="text"
                placeholder="Search destinations..."
                className="w-full pl-12 pr-4 py-6 rounded-full bg-white/60 backdrop-blur-sm border border-charcoal/10 shadow-sm hover:shadow-md transition-shadow focus:ring-2 focus:ring-terracotta/20"
              />
            </div>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center gap-4">
            <Button
              variant={"destructive"}
              className="text-charcoal hover:bg-terracotta/10 font-manrope font-medium"
            >
              Become a Host
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-terracotta/10"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-terracotta/10"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
