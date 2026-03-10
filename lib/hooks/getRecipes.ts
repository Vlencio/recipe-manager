"/lib/hooks/getRecipes.ts";

import { useEffect, useState } from "react";
import { Recipe } from "@/types/recipe";

export default function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const recipesString = localStorage.getItem("recipes");
    if (recipesString) {
      setRecipes(JSON.parse(recipesString));
    }
  }, []);

  return recipes;
}
