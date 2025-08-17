import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Crown, Twitter, Github, MessageCircle } from "lucide-react";
import { PokemonCard } from "@/components/pokemon-card";
import { SearchFilters } from "@/components/search-filters";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { ErrorState } from "@/components/error-state";
import { Pagination } from "@/components/pagination";
import { fetchPokemonList, fetchPokemon, processPokemonData, PokemonAPIError } from "@/services/pokemon-api";
import { ProcessedPokemon } from "@shared/schema";

const ITEMS_PER_PAGE_OPTIONS = [8, 16, 24, 48];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  
  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("pokemon-favorites");
    if (savedFavorites) {
      try {
        const favoritesArray = JSON.parse(savedFavorites);
        setFavorites(new Set(favoritesArray));
      } catch (error) {
        console.error("Error loading favorites:", error);
      }
    }
  }, []);

  // Fetch Pokemon list
  const { data: pokemonListData, isLoading: isListLoading, error: listError } = useQuery({
    queryKey: ["/api/pokemon-list", currentPage, itemsPerPage],
    queryFn: async () => {
      const offset = (currentPage - 1) * itemsPerPage;
      return fetchPokemonList(offset, itemsPerPage);
    },
  });

  // Fetch individual Pokemon details
  const { 
    data: pokemonData, 
    isLoading: isPokemonLoading, 
    error: pokemonError,
    refetch 
  } = useQuery({
    queryKey: ["/api/pokemon-details", pokemonListData?.results],
    queryFn: async () => {
      if (!pokemonListData?.results) return [];
      
      const pokemonPromises = pokemonListData.results.map(async (item) => {
        try {
          const pokemon = await fetchPokemon(item.name);
          return processPokemonData(pokemon);
        } catch (error) {
          console.error(`Error fetching ${item.name}:`, error);
          return null;
        }
      });
      
      const results = await Promise.all(pokemonPromises);
      return results.filter((pokemon): pokemon is ProcessedPokemon => pokemon !== null);
    },
    enabled: !!pokemonListData?.results,
  });

  const isLoading = isListLoading || isPokemonLoading;
  const error = listError || pokemonError;

  // Filter and search Pokemon
  const filteredPokemon = useMemo(() => {
    if (!pokemonData) return [];
    
    return pokemonData.filter(pokemon => {
      const matchesSearch = searchQuery === "" || 
        pokemon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pokemon.id.toString().includes(searchQuery);
      
      const matchesType = selectedType === "all" || 
        pokemon.types.includes(selectedType);
      
      return matchesSearch && matchesType;
    });
  }, [pokemonData, searchQuery, selectedType]);

  const handleFavoriteToggle = (pokemonId: number) => {
    const newFavorites = new Set(favorites);
    if (favorites.has(pokemonId)) {
      newFavorites.delete(pokemonId);
    } else {
      newFavorites.add(pokemonId);
    }
    setFavorites(newFavorites);
    localStorage.setItem("pokemon-favorites", JSON.stringify(Array.from(newFavorites)));
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const handleRetry = () => {
    refetch();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-lg p-2">
                <Crown className="text-white h-6 w-6" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">PokéDex</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-slate-600 hover:text-primary transition-colors font-medium">
                Home
              </Link>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors font-medium">
                Types
              </a>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors font-medium">
                About
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <SearchFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Content */}
        {isLoading && <LoadingSkeleton />}
        
        {error && (
          <ErrorState
            error={
              error instanceof PokemonAPIError 
                ? error.message 
                : "Failed to fetch Pokémon data. Please check your internet connection and try again."
            }
            onRetry={handleRetry}
          />
        )}

        {!isLoading && !error && filteredPokemon.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No Pokémon found</h3>
            <p className="text-slate-600">
              {searchQuery || selectedType !== "all" 
                ? "Try adjusting your search or filter criteria."
                : "No Pokémon data available."}
            </p>
          </div>
        )}

        {!isLoading && !error && filteredPokemon.length > 0 && (
          <>
            {/* Pokemon Grid */}
            <div className={`grid gap-6 mb-8 ${
              viewMode === "grid" 
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                : "grid-cols-1"
            }`}>
              {filteredPokemon.map((pokemon) => (
                <PokemonCard
                  key={pokemon.id}
                  pokemon={pokemon}
                  onFavoriteToggle={handleFavoriteToggle}
                  isFavorited={favorites.has(pokemon.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            {pokemonListData && (
              <Pagination
                currentPage={currentPage}
                totalItems={pokemonListData.count}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
                onItemsPerPageChange={handleItemsPerPageChange}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-primary rounded-lg p-2">
                  <Crown className="text-white h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">PokéDex</h3>
              </div>
              <p className="text-slate-600 mb-4 max-w-md">
                Explore the world of Pokémon with our comprehensive database. 
                Discover stats, types, and abilities of all your favorite Pokémon.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                  <Github className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-primary transition-colors">Search Pokémon</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Type Filters</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Stats Comparison</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Favorites</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="https://pokeapi.co" className="hover:text-primary transition-colors">API Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Type Chart</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Move Database</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 mt-8 pt-8 text-center text-sm text-slate-600">
            <p>&copy; 2024 PokéDex. Built with ❤️ using PokéAPI. Not affiliated with Nintendo or Game Freak.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
