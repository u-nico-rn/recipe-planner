import Link from 'next/link';
import Image from 'next/image';
import { Recipe } from '@/types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const formatTime = (minutes: number | null) => {
    if (!minutes) return null;
    if (minutes < 60) return `${minutes}m`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  };

  const prepLabel = formatTime(recipe.prep_time);
  const cookLabel = formatTime(recipe.cook_time);

  return (
    <Link href={`/recipes/${recipe.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="relative h-44 bg-gray-100">
          {recipe.photo_url ? (
            <Image
              src={recipe.photo_url}
              alt={recipe.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-300 text-5xl">
              🍽️
            </div>
          )}
        </div>
        <div className="p-4">
          <h2 className="font-semibold text-gray-900 text-base leading-snug group-hover:text-orange-600 transition-colors">
            {recipe.name}
          </h2>
          {(prepLabel || cookLabel) && (
            <p className="mt-1 text-sm text-gray-500 flex gap-3">
              {prepLabel && <span>Prep {prepLabel}</span>}
              {cookLabel && <span>Cook {cookLabel}</span>}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-400">
            {recipe.servings} serving{recipe.servings !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </Link>
  );
}
