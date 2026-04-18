import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Recipe } from '@/types/recipe';

export const dynamic = 'force-dynamic';

async function getRecipe(id: string): Promise<Recipe | null> {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) return null;
  return data;
}

const formatTime = (minutes: number | null) => {
  if (!minutes) return null;
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

export default async function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) notFound();

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/recipes" className="text-sm text-orange-600 hover:text-orange-700 mb-6 inline-block">
        ← All Recipes
      </Link>

      {recipe.photo_url && (
        <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-6">
          <Image src={recipe.photo_url} alt={recipe.name} fill className="object-cover" />
        </div>
      )}

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{recipe.name}</h1>

      <div className="flex gap-4 text-sm text-gray-500 mb-8">
        {formatTime(recipe.prep_time) && <span>Prep {formatTime(recipe.prep_time)}</span>}
        {formatTime(recipe.cook_time) && <span>Cook {formatTime(recipe.cook_time)}</span>}
        <span>{recipe.servings} serving{recipe.servings !== 1 ? 's' : ''}</span>
      </div>

      {recipe.ingredients.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Ingredients</h2>
          <ul className="space-y-1.5">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="text-sm text-gray-700 flex gap-2">
                <span className="font-medium text-gray-900">
                  {ing.amount > 0 ? ing.amount : ''} {ing.unit}
                </span>
                <span>{ing.name}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Instructions</h2>
        <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{recipe.instructions}</p>
      </section>
    </main>
  );
}
