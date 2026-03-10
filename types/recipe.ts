export type Recipe = {
  id: number;
  name: string;
  prepTime: number; // In Minutes
  steps: string;
  ingredients: Ingredients[];
  image: string | null;
};

export type Ingredients = {
  id: number;
  amount: number;
  name: string;
};
