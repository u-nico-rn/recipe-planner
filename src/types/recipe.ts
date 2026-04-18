export interface Ingredient {
  amount: number;
  unit: string;
  name: string;
}

export interface Recipe {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  instructions: string;
  prep_time: number | null;
  cook_time: number | null;
  servings: number;
  photo_url: string | null;
  ingredients: Ingredient[];
}

export type NewRecipe = Omit<Recipe, 'id' | 'created_at' | 'updated_at'>;
