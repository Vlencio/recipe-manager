export type Recipe = {
  id: number;
  name: string;
  prepTime: number; // In Minutes
  stepByStep: string;
  ingredients: string[];
  image: File | null;
};

export type Ingredients = {
  id: number;
  amount: number;
  name: string;
};
