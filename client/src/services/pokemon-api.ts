import { Pokemon, PokemonListResponse, ProcessedPokemon } from "@shared/schema";

const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2";

export class PokemonAPIError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "PokemonAPIError";
  }
}

export async function fetchPokemonList(
  offset: number = 0,
  limit: number = 20
): Promise<PokemonListResponse> {
  try {
    const response = await fetch(
      `${POKEAPI_BASE_URL}/pokemon?offset=${offset}&limit=${limit}`
    );
    
    if (!response.ok) {
      throw new PokemonAPIError(
        `Failed to fetch Pokemon list: ${response.statusText}`,
        response.status
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof PokemonAPIError) {
      throw error;
    }
    throw new PokemonAPIError(
      `Network error while fetching Pokemon list: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

export async function fetchPokemon(idOrName: string | number): Promise<Pokemon> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon/${idOrName}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new PokemonAPIError(`Pokemon "${idOrName}" not found`, 404);
      }
      throw new PokemonAPIError(
        `Failed to fetch Pokemon data: ${response.statusText}`,
        response.status
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof PokemonAPIError) {
      throw error;
    }
    throw new PokemonAPIError(
      `Network error while fetching Pokemon "${idOrName}": ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

export function processPokemonData(pokemon: Pokemon): ProcessedPokemon {
  const getStatValue = (statName: string): number => {
    const stat = pokemon.stats.find(s => s.stat.name === statName);
    return stat?.base_stat || 0;
  };

  return {
    id: pokemon.id,
    name: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
    sprite: pokemon.sprites.other?.["official-artwork"]?.front_default || 
            pokemon.sprites.front_default || 
            "/placeholder-pokemon.svg",
    types: pokemon.types.map(t => t.type.name),
    height: pokemon.height / 10, // Convert from decimeters to meters
    weight: pokemon.weight / 10, // Convert from hectograms to kg
    stats: {
      hp: getStatValue("hp"),
      attack: getStatValue("attack"),
      defense: getStatValue("defense"),
      specialAttack: getStatValue("special-attack"),
      specialDefense: getStatValue("special-defense"),
      speed: getStatValue("speed"),
    },
  };
}

export async function searchPokemon(query: string): Promise<ProcessedPokemon[]> {
  if (!query.trim()) {
    return [];
  }

  try {
    // Try to fetch by exact name/id first
    const pokemon = await fetchPokemon(query.toLowerCase());
    return [processPokemonData(pokemon)];
  } catch (error) {
    // If exact match fails, return empty array
    // In a real app, you might implement fuzzy search or use a different endpoint
    return [];
  }
}
