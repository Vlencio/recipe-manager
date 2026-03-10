"use client";

import { Recipe, Ingredients } from "@/types/recipe";
import useRecipes from "@/lib/hooks/getRecipes";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AddPage() {
  const recipes = useRecipes();
  const [recipeName, setRecipeName] = useState("");
  const [prepTime, setPrepTime] = useState(0);
  const [recipeSteps, setRecipeSteps] = useState("");

  const [ingredients, setIngredients] = useState<Ingredients[]>([]);
  const [ingredientName, setIngredientName] = useState("");
  const [ingredientAmount, setIngredientAmount] = useState(0);

  function addRecipe() {
    const newRecipe = {
      id: recipes.length + 1,
      name: recipeName,
      prepTime: prepTime,
      ingredients: ingredients,
      image: null,
    };

    const updatedRecipes = [...recipes, newRecipe];
    localStorage.setItem("recipes", JSON.stringify(updatedRecipes));
  }

  function addIngredient() {
    if (!ingredientName || !ingredientAmount) {
      return;
    }

    const newIngredient = {
      id: ingredients.length + 1,
      amount: ingredientAmount,
      name: ingredientName,
    };

    setIngredients([...ingredients, newIngredient]);
    setIngredientName("");
    setIngredientAmount(0);
  }

  function deleteIngredient(id: number) {
    const filteredArray = ingredients.filter(
      (ingredient) => ingredient.id !== id,
    );

    setIngredients(filteredArray);
  }

  return (
    <main className="px-4">
      <div className="flex items-center pt-4 pb-20 px-2 gap-10">
        <div>Photo</div>
        <Input
          placeholder="Title"
          value={recipeName}
          onChange={(e) => setRecipeName(e.target.value)}
        ></Input>
        <Input
          placeholder="Prep Time"
          value={prepTime}
          onChange={(e) => setPrepTime(Number(e.target.value))}
        ></Input>
        <Button onClick={() => addRecipe()}>Save</Button>
      </div>
      <div className="flex justify-around border rounded-lg py-4 px-3">
        <div>
          <div>
            <div className="flex justify-between px-4">
              <Input
                placeholder="Ingredient"
                onChange={(e) => setIngredientName(e.target.value)}
                value={ingredientName}
                required
              ></Input>
              <Input
                placeholder="Amount"
                onChange={(e) => setIngredientAmount(Number(e.target.value))}
                value={ingredientAmount}
                required
              ></Input>
              <Button onClick={addIngredient}>+</Button>
            </div>
          </div>
          <div>
            {ingredients.map((ingredient) => {
              return (
                <p key={ingredient.id} className="flex justify-between">
                  - {ingredient.name} | {ingredient.amount}{" "}
                  <Button
                    className="bg-red-400 hover:bg-red-600 transition-all"
                    onClick={() => deleteIngredient(Number(ingredient.id))}
                  >
                    Delete
                  </Button>
                </p>
              );
            })}
          </div>
        </div>
        <div>
          <p>Steps</p>
          <Textarea
            value={recipeSteps}
            onChange={(e) => setRecipeSteps(e.target.value)}
            placeholder="Describe the steps"
          ></Textarea>
        </div>
      </div>
    </main>
  );
}
