import { Recipe } from "@/types/recipe";
import Link from "next/link";

export default function RecipeView({ recipe }: { recipe: Recipe }) {
  return (
    <main className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="text-xs text-gray-400 uppercase tracking-widest mb-8 inline-block hover:text-black transition-colors duration-150"
        >
          ← Back
        </Link>

        {/* Header: Photo + Name + Prep Time */}
        <div className="flex items-start gap-6 mb-8">
          {/* Photo */}
          <div className="w-32 h-32 border-2 border-gray-200 rounded-lg flex items-center justify-center bg-gray-50 shrink-0">
            {recipe.image ? (
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-300">
                Photo
              </span>
            )}
          </div>

          {/* Name + Prep Time */}
          <div className="flex-1 pt-1">
            <h1 className="text-4xl font-black uppercase tracking-wide leading-tight">
              {recipe.name}
            </h1>
            <p className="text-xs uppercase tracking-widest text-gray-400 mt-2">
              Prep Time: {recipe.prepTime} min
            </p>
          </div>

          {/* Edit link */}
          <Link
            href={`/recipes/${recipe.id}/edit`}
            className="mt-1 shrink-0 border border-gray-300 rounded px-4 py-2 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-150"
          >
            Edit
          </Link>
        </div>

        {/* Content: two panels */}
        <div className="border border-gray-200 rounded-lg flex divide-x divide-gray-200 min-h-80">
          {/* Ingredients panel */}
          <div className="flex-1 p-5 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              Ingredients
            </p>
            <div className="border border-gray-200 rounded p-3 flex-1">
              {recipe.ingredients.length === 0 ? (
                <p className="text-xs text-gray-300 uppercase tracking-widest text-center py-6">
                  No ingredients
                </p>
              ) : (
                <ul className="space-y-2">
                  {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient.id} className="text-sm">
                      {ingredient.name}{" "}
                      <span className="text-gray-400">
                        — {ingredient.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Steps panel */}
          <div className="flex-1 p-5 flex flex-col gap-3">
            <h2 className="text-2xl font-black uppercase tracking-wide">
              Step by Step
            </h2>
            <div className="border border-gray-200 rounded p-3 flex-1">
              {recipe.steps ? (
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {recipe.steps}
                </p>
              ) : (
                <p className="text-xs text-gray-300 uppercase tracking-widest text-center py-6">
                  No steps added
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
