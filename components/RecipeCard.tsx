import { Recipe } from "@/types/recipe";
import Link from "next/link";
import { Button } from "./ui/button";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  function deleteRecipe() {
    const stored = localStorage.getItem("recipes");
    if (!stored) return;
    const recipes: Recipe[] = JSON.parse(stored);
    const updated = recipes.filter((r) => r.id !== recipe.id);
    localStorage.setItem("recipes", JSON.stringify(updated));
    window.location.reload();
  }

  return (
    <div className="border border-gray-200 rounded-lg px-4 py-3 flex items-center gap-4 hover:border-gray-400 transition-colors duration-150">
      {/* Photo */}
      {recipe.image ? (
        <img src={recipe.image} className="w-12 h-12 border rounded"></img>
      ) : (
        <div className="w-12 h-12 border border-gray-200 rounded flex items-center justify-center bg-gray-50 shrink-0">
          <span className="text-xs text-gray-400 uppercase font-semibold tracking-tight">
            Photo
          </span>
        </div>
      )}

      {/* Name */}
      <p className="flex-1 text-sm font-medium truncate">{recipe.name}</p>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <Link href={`/recipes/${recipe.id}`}>
          <Button
            variant="outline"
            size="sm"
            className="text-xs uppercase tracking-widest"
          >
            View
          </Button>
        </Link>
        <Link href={`/recipes/${recipe.id}/edit`}>
          <Button
            variant="outline"
            size="sm"
            className="text-xs uppercase tracking-widest"
          >
            Edit
          </Button>
        </Link>
        <Button
          variant="outline"
          size="sm"
          onClick={deleteRecipe}
          className="text-xs uppercase tracking-widest border-red-200 text-red-500 hover:bg-red-50 hover:border-red-400 hover:text-red-600"
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
