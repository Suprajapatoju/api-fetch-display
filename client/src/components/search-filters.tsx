import { Search, Grid3X3, List } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { typeColors } from "@shared/schema";

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedType: string;
  onTypeChange: (type: string) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

export function SearchFilters({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  viewMode,
  onViewModeChange,
}: SearchFiltersProps) {
  const pokemonTypes = Object.keys(typeColors).filter(type => type !== 'unknown');

  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search Pokémon..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 py-3 border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary"
              data-testid="input-search-pokemon"
              aria-label="Search Pokémon"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Select value={selectedType} onValueChange={onTypeChange}>
            <SelectTrigger 
              className="w-[140px] py-3 border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary"
              data-testid="select-pokemon-type"
            >
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {pokemonTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="icon"
            onClick={() => onViewModeChange(viewMode === "grid" ? "list" : "grid")}
            className="py-3 px-4 border border-slate-300 hover:bg-slate-100"
            data-testid="button-toggle-view"
            aria-label={`Switch to ${viewMode === "grid" ? "list" : "grid"} view`}
          >
            {viewMode === "grid" ? (
              <List className="h-4 w-4" />
            ) : (
              <Grid3X3 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
