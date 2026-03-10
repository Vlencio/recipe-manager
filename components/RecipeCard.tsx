"/components/RecipeCard.tsx";

import { Recipe } from "@/types/recipe";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <div className="border flex items-center justify-between">
      <div>
        <div>photo</div>
        <div>{recipe.name}</div>
        <div>buttons</div>
      </div>
    </div>
  );
}
