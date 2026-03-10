"use client";

import { Recipe, Ingredients } from "@/types/recipe";
import { useState } from "react";

export default function AddPage() {
  const [ingredients, setIngredients] = useState<Ingredients[]>([]);

  return (
    <main className="px-4">
      <div className="flex items-center pt-4 pb-20 px-2 gap-10">
        <div>Photo</div>
        <div>Recipe Name</div>
      </div>
      <div className="flex justify-around border rounded-lg">
        <div>
          <div>Input Area</div>
          <div>Ingredient List</div>
        </div>
        <div className="border-l">Step By Step</div>
      </div>
    </main>
  );
}
