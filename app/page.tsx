"/app/page.tsx";
"use client";

import { Recipe } from "@/types/recipe";
import RecipeCard from "@/components/RecipeCard";
import useRecipes from "@/lib/hooks/getRecipes";

export default function Main() {
  const recipes = useRecipes();

  return (
    <main>
      <div className="flex justify-between items-center p-3 shadow">
        <div>Recipe Manager 2000 Ultra Pro Max</div>

        <div className="rounded-lg p-2 bg-green-300 text-white border hover:border-black transition-all cursor-pointer">
          add button
        </div>
      </div>
      <div className="px-3 py-4">
        {recipes.length === 0
          ? "Nenhuma receita adicionada"
          : recipes.map((recipe) => {
              return <RecipeCard key={recipe.id} recipe={recipe} />;
            })}
      </div>
    </main>
  );
}
