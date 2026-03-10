"use client";

import RecipeCard from "@/components/RecipeCard";
import useRecipes from "@/lib/hooks/getRecipes";
import Link from "next/link";

export default function Main() {
  const recipes = useRecipes();

  return (
    <main className="min-h-screen bg-white">
      <header className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
        <div className="border border-gray-300 rounded px-5 py-2 font-bold text-sm uppercase tracking-widest">
          Logo
        </div>
        <Link href="/recipes/add">
          <button className="border border-gray-300 rounded px-4 py-2 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-150">
            + Add Recipe
          </button>
        </Link>
      </header>

      <div className="px-6 py-6 space-y-3">
        {recipes.length === 0 ? (
          <p className="text-gray-400 text-sm uppercase tracking-widest text-center py-16">
            No recipes added yet
          </p>
        ) : (
          recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        )}
      </div>
    </main>
  );
}
