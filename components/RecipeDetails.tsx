"use client";

import { Recipe, Ingredients } from "@/types/recipe";
import useRecipes from "@/lib/hooks/getRecipes";
import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type RecipeForm = {
  name: string;
  prepTime: number;
  steps: string;
};

type IngredientForm = {
  name: string;
  amount: number;
};

export default function RecipeDetails({
  recipe,
  mode,
}: {
  recipe?: Recipe | null;
  mode: "add" | "edit";
}) {
  const recipes = useRecipes();
  const router = useRouter();

  const [recipeForm, setRecipeForm] = useState<RecipeForm>({
    name: recipe?.name ?? "",
    prepTime: recipe?.prepTime ?? 0,
    steps: recipe?.steps ?? "",
  });

  const [fileString, setFileString] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [ingredients, setIngredients] = useState<Ingredients[]>(
    recipe?.ingredients ?? [],
  );

  const [ingredientForm, setIngredientForm] = useState<IngredientForm>({
    name: "",
    amount: 0,
  });

  function handlePhotoUpload() {
    fileInputRef.current?.click();
  }

  function saveRecipe() {
    if (mode === "add") {
      const newRecipe: Recipe = {
        id: recipes.length + 1,
        name: recipeForm.name,
        prepTime: recipeForm.prepTime,
        ingredients,
        steps: recipeForm.steps,
        image: fileString || null,
      };
      localStorage.setItem("recipes", JSON.stringify([...recipes, newRecipe]));
      router.push("/recipes/" + (Number(recipes.length) + 1));
    } else {
      const updatedRecipes = recipes.map((r) =>
        r.id === recipe?.id ? { ...r, ...recipeForm, ingredients } : r,
      );
      localStorage.setItem("recipes", JSON.stringify(updatedRecipes));
      router.push("/recipes/" + recipe?.id);
    }
  }

  function addIngredient() {
    if (!ingredientForm.name || !ingredientForm.amount) return;

    const newIngredient: Ingredients = {
      id: ingredients.length + 1,
      amount: ingredientForm.amount,
      name: ingredientForm.name,
    };

    setIngredients([...ingredients, newIngredient]);
    setIngredientForm({ name: "", amount: 0 });
  }

  function deleteIngredient(id: number) {
    setIngredients(ingredients.filter((ingredient) => ingredient.id !== id));
  }

  return (
    <main className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="text-xs text-gray-400 uppercase tracking-widest mb-8 inline-block hover:text-black transition-colors duration-150"
        >
          ← Back
        </Link>

        {/* Header: Photo + Title inputs + Save */}
        <div className="flex items-start gap-6 mb-8">
          {/* Photo upload box */}
          {fileString || recipe?.image ? (
            <img
              src={fileString ? fileString : recipe?.image}
              className="w-32 h-32 border-2 rounded-lg"
            ></img>
          ) : (
            <div
              className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-gray-50 shrink-0 cursor-pointer hover:bg-gray-100 transition-colors duration-150 select-none"
              onClick={(e) => handlePhotoUpload()}
            >
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    setFileString(event.target?.result as string);
                  };
                  reader.readAsDataURL(file);
                }}
              ></input>
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Add Photo
              </span>
            </div>
          )}

          {/* Name + Prep Time inputs */}
          <div className="flex-1 flex flex-col justify-center gap-1 pt-1">
            <Input
              placeholder="Add Recipe Name"
              value={recipeForm.name}
              onChange={(e) =>
                setRecipeForm({ ...recipeForm, name: e.target.value })
              }
              className="text-3xl font-black uppercase tracking-wide border-none shadow-none px-0 h-auto py-1 focus-visible:ring-0 placeholder:text-gray-200"
            />
            <Input
              placeholder="Add Prep Time (minutes)"
              type="number"
              value={recipeForm.prepTime || ""}
              onChange={(e) =>
                setRecipeForm({
                  ...recipeForm,
                  prepTime: Number(e.target.value),
                })
              }
              className="text-sm text-gray-500 border-none shadow-none px-0 h-auto py-1 focus-visible:ring-0 placeholder:text-gray-300"
            />
          </div>

          {/* Save / Update button */}
          <Button
            onClick={saveRecipe}
            className="uppercase tracking-widest text-xs mt-1 shrink-0"
          >
            {mode === "edit" ? "Update" : "Save"}
          </Button>
        </div>

        {/* Content: two panels */}
        <div className="border border-gray-200 rounded-lg flex divide-x divide-gray-200 min-h-80">
          {/* Ingredients panel */}
          <div className="flex-1 p-5 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              Ingredients
            </p>

            {/* Add ingredient row */}
            <div className="flex gap-2">
              <Input
                placeholder="Ingredient"
                value={ingredientForm.name}
                onChange={(e) =>
                  setIngredientForm({ ...ingredientForm, name: e.target.value })
                }
                className="text-sm"
              />
              <Input
                placeholder="Amount"
                type="number"
                value={ingredientForm.amount || ""}
                onChange={(e) =>
                  setIngredientForm({
                    ...ingredientForm,
                    amount: Number(e.target.value),
                  })
                }
                className="text-sm w-24"
              />
              <Button
                onClick={addIngredient}
                size="sm"
                variant="outline"
                className="px-3 text-base leading-none"
              >
                +
              </Button>
            </div>

            {/* Ingredients list */}
            <div className="border border-gray-200 rounded p-3 flex-1">
              {ingredients.length === 0 ? (
                <p className="text-xs text-gray-300 uppercase tracking-widest text-center py-6">
                  Ingredients List
                </p>
              ) : (
                <ul className="space-y-2">
                  {ingredients.map((ingredient) => (
                    <li
                      key={ingredient.id}
                      className="flex justify-between items-center text-sm"
                    >
                      <span>
                        {ingredient.name}{" "}
                        <span className="text-gray-400">
                          — {ingredient.amount}
                        </span>
                      </span>
                      <button
                        onClick={() => deleteIngredient(ingredient.id)}
                        className="text-red-400 hover:text-red-600 text-xs uppercase tracking-wider transition-colors duration-150 ml-4"
                      >
                        ✕
                      </button>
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
            <Textarea
              value={recipeForm.steps}
              onChange={(e) =>
                setRecipeForm({ ...recipeForm, steps: e.target.value })
              }
              placeholder="Describe the steps..."
              className="flex-1 resize-none min-h-64 text-sm"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
