import { Recipe } from "./recipe";

export type RecipeView = {
  mode: "add" | "edit" | "view";
  recipe?: Recipe;
};
