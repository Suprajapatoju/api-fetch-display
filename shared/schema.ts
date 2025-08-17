import { z } from "zod";

// PokéAPI response schemas
export const pokemonStatSchema = z.object({
  base_stat: z.number(),
  effort: z.number(),
  stat: z.object({
    name: z.string(),
    url: z.string(),
  }),
});

export const pokemonTypeSchema = z.object({
  slot: z.number(),
  type: z.object({
    name: z.string(),
    url: z.string(),
  }),
});

export const pokemonSpriteSchema = z.object({
  front_default: z.string().nullable(),
  front_shiny: z.string().nullable(),
  front_female: z.string().nullable(),
  front_shiny_female: z.string().nullable(),
  back_default: z.string().nullable(),
  back_shiny: z.string().nullable(),
  back_female: z.string().nullable(),
  back_shiny_female: z.string().nullable(),
  other: z.object({
    dream_world: z.object({
      front_default: z.string().nullable(),
      front_female: z.string().nullable(),
    }),
    home: z.object({
      front_default: z.string().nullable(),
      front_female: z.string().nullable(),
      front_shiny: z.string().nullable(),
      front_shiny_female: z.string().nullable(),
    }),
    "official-artwork": z.object({
      front_default: z.string().nullable(),
      front_shiny: z.string().nullable(),
    }),
  }).optional(),
});

export const pokemonSchema = z.object({
  id: z.number(),
  name: z.string(),
  base_experience: z.number().nullable(),
  height: z.number(),
  weight: z.number(),
  is_default: z.boolean(),
  order: z.number(),
  stats: z.array(pokemonStatSchema),
  types: z.array(pokemonTypeSchema),
  sprites: pokemonSpriteSchema,
  species: z.object({
    name: z.string(),
    url: z.string(),
  }),
});

export const pokemonListItemSchema = z.object({
  name: z.string(),
  url: z.string(),
});

export const pokemonListResponseSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(pokemonListItemSchema),
});

// Processed Pokemon data for display
export const processedPokemonSchema = z.object({
  id: z.number(),
  name: z.string(),
  sprite: z.string(),
  types: z.array(z.string()),
  height: z.number(),
  weight: z.number(),
  stats: z.object({
    hp: z.number(),
    attack: z.number(),
    defense: z.number(),
    specialAttack: z.number(),
    specialDefense: z.number(),
    speed: z.number(),
  }),
});

export type Pokemon = z.infer<typeof pokemonSchema>;
export type PokemonListItem = z.infer<typeof pokemonListItemSchema>;
export type PokemonListResponse = z.infer<typeof pokemonListResponseSchema>;
export type ProcessedPokemon = z.infer<typeof processedPokemonSchema>;

// Type color mappings
export const typeColors: Record<string, { bg: string; text: string }> = {
  normal: { bg: "bg-gray-100", text: "text-gray-700" },
  fighting: { bg: "bg-red-100", text: "text-red-700" },
  flying: { bg: "bg-blue-100", text: "text-blue-700" },
  poison: { bg: "bg-purple-100", text: "text-purple-700" },
  ground: { bg: "bg-yellow-100", text: "text-yellow-700" },
  rock: { bg: "bg-stone-100", text: "text-stone-700" },
  bug: { bg: "bg-green-100", text: "text-green-700" },
  ghost: { bg: "bg-purple-100", text: "text-purple-700" },
  steel: { bg: "bg-slate-100", text: "text-slate-700" },
  fire: { bg: "bg-red-100", text: "text-red-700" },
  water: { bg: "bg-blue-100", text: "text-blue-700" },
  grass: { bg: "bg-green-100", text: "text-green-700" },
  electric: { bg: "bg-yellow-100", text: "text-yellow-700" },
  psychic: { bg: "bg-pink-100", text: "text-pink-700" },
  ice: { bg: "bg-cyan-100", text: "text-cyan-700" },
  dragon: { bg: "bg-indigo-100", text: "text-indigo-700" },
  dark: { bg: "bg-slate-100", text: "text-slate-700" },
  fairy: { bg: "bg-pink-100", text: "text-pink-700" },
  stellar: { bg: "bg-amber-100", text: "text-amber-700" },
  unknown: { bg: "bg-gray-100", text: "text-gray-700" },
};
