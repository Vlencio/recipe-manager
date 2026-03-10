"use client";

import { use } from "react";
import useRecipes from "@/lib/hooks/getRecipes";
import RecipeView from "@/components/RecipeView";

export default function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const recipes = useRecipes();

  const recipe = recipes.find((recipe) => recipe.id === Number(id));

  if (!recipe) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-xs text-gray-400 uppercase tracking-widest">
          Recipe not found
        </p>
      </main>
    );
  }

  return <RecipeView recipe={recipe} />;
}
