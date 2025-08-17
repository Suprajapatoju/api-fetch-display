import { Heart } from "lucide-react";
import { ProcessedPokemon, typeColors } from "@shared/schema";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PokemonCardProps {
  pokemon: ProcessedPokemon;
  onFavoriteToggle?: (pokemonId: number) => void;
  isFavorited?: boolean;
}

export function PokemonCard({ pokemon, onFavoriteToggle, isFavorited = false }: PokemonCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavoriteToggle?.(pokemon.id);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:scale-[1.02] transition-all duration-200 cursor-pointer group"
      data-testid={`card-pokemon-${pokemon.id}`}
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <span 
            className="text-xs font-medium text-slate-500"
            data-testid={`text-pokemon-id-${pokemon.id}`}
          >
            #{pokemon.id.toString().padStart(3, '0')}
          </span>
          <button 
            className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-500"
            onClick={handleFavoriteClick}
            data-testid={`button-favorite-${pokemon.id}`}
            aria-label={`${isFavorited ? 'Remove from' : 'Add to'} favorites`}
          >
            <Heart 
              className={cn("w-5 h-5", isFavorited && "fill-red-500 text-red-500")} 
            />
          </button>
        </div>

        <div className="text-center mb-4">
          <div className="w-24 h-24 mx-auto rounded-full bg-slate-50 flex items-center justify-center overflow-hidden">
            {imageLoading && !imageError && (
              <div className="w-24 h-24 bg-slate-200 rounded-full animate-pulse" />
            )}
            {!imageError ? (
              <img 
                src={pokemon.sprite}
                alt={pokemon.name}
                className={cn(
                  "w-24 h-24 object-contain transition-opacity duration-200",
                  imageLoading ? "opacity-0" : "opacity-100"
                )}
                onError={handleImageError}
                onLoad={handleImageLoad}
                data-testid={`img-pokemon-${pokemon.id}`}
              />
            ) : (
              <div className="w-16 h-16 bg-slate-300 rounded-full flex items-center justify-center">
                <span className="text-slate-500 text-xs">No Image</span>
              </div>
            )}
          </div>
        </div>

        <div className="text-center">
          <h3 
            className="font-semibold text-lg text-slate-900 mb-1"
            data-testid={`text-pokemon-name-${pokemon.id}`}
          >
            {pokemon.name}
          </h3>
          <p 
            className="text-sm text-slate-600 mb-3"
            data-testid={`text-pokemon-measurements-${pokemon.id}`}
          >
            {pokemon.height}m, {pokemon.weight}kg
          </p>

          <div className="flex justify-center gap-2 mb-4 flex-wrap">
            {pokemon.types.map((type) => {
              const colors = typeColors[type] || typeColors.unknown;
              return (
                <span 
                  key={type}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium",
                    colors.bg,
                    colors.text
                  )}
                  data-testid={`badge-type-${type}-${pokemon.id}`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </span>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div data-testid={`stat-hp-${pokemon.id}`}>
              <div className="text-xs text-slate-500">HP</div>
              <div className="font-semibold text-slate-900">{pokemon.stats.hp}</div>
            </div>
            <div data-testid={`stat-attack-${pokemon.id}`}>
              <div className="text-xs text-slate-500">ATK</div>
              <div className="font-semibold text-slate-900">{pokemon.stats.attack}</div>
            </div>
            <div data-testid={`stat-defense-${pokemon.id}`}>
              <div className="text-xs text-slate-500">DEF</div>
              <div className="font-semibold text-slate-900">{pokemon.stats.defense}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
