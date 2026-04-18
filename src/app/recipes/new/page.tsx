import RecipeForm from '@/components/RecipeForm';

export default function NewRecipePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Add Recipe</h1>
      <RecipeForm />
    </main>
  );
}
