'use client';

import { Ingredient } from '@/types/recipe';

interface IngredientRowProps {
  ingredient: Ingredient;
  index: number;
  onChange: (index: number, field: keyof Ingredient, value: string | number) => void;
  onRemove: (index: number) => void;
}

export default function IngredientRow({ ingredient, index, onChange, onRemove }: IngredientRowProps) {
  return (
    <div className="flex gap-2 items-center">
      <input
        type="number"
        min="0"
        step="any"
        placeholder="Amt"
        value={ingredient.amount || ''}
        onChange={(e) => onChange(index, 'amount', parseFloat(e.target.value) || 0)}
        className="w-20 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
      <input
        type="text"
        placeholder="Unit"
        value={ingredient.unit}
        onChange={(e) => onChange(index, 'unit', e.target.value)}
        className="w-20 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
      <input
        type="text"
        placeholder="Ingredient"
        value={ingredient.name}
        onChange={(e) => onChange(index, 'name', e.target.value)}
        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
      <button
        type="button"
        onClick={() => onRemove(index)}
        className="text-gray-400 hover:text-red-500 transition-colors text-lg leading-none px-1"
        aria-label="Remove ingredient"
      >
        ×
      </button>
    </div>
  );
}
