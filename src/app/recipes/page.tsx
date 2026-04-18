import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Recipe } from '@/types/recipe';
import RecipeCard from '@/components/RecipeCard';

export const dynamic = 'force-dynamic';

async function getRecipes(): Promise<Recipe[]> {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching recipes:', error);
    return [];
  }
  return data ?? [];
}

export default async function RecipesPage() {
  const recipes = await getRecipes();

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">All Recipes</h1>
        <Link
          href="/recipes/new"
          className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          + Add Recipe
        </Link>
      </div>

      {recipes.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">🍳</p>
          <p className="text-xl font-medium text-gray-600 mb-2">No recipes yet</p>
          <p className="text-sm mb-6">Add your first recipe to get started.</p>
          <Link
            href="/recipes/new"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
          >
            Add your first recipe
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </main>
  );
}
