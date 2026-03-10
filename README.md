# Recipe Manager

A simple CRUD web application for managing recipes, built with Next.js and React. Recipes are persisted in the browser's `localStorage` — no backend or database required.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16 | React framework & file-based routing |
| [React](https://react.dev/) | 19 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | 4 | Accessible UI primitives |
| [Geist](https://vercel.com/font) | — | Application font |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Running the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

```bash
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

---

## Project Structure

```
recipe_manager/
├── app/
│   ├── globals.css             # Global styles + shadcn/ui theme tokens
│   ├── layout.tsx              # Root layout (Geist font, light mode)
│   ├── page.tsx                # Main page — recipe list
│   └── recipes/
│       ├── add/
│       │   └── page.tsx        # Add new recipe
│       └── [id]/
│           ├── page.tsx        # View recipe details (read-only)
│           └── edit/
│               └── page.tsx    # Edit existing recipe
├── components/
│   ├── RecipeCard.tsx          # Single row in the recipe list
│   ├── RecipeDetails.tsx       # Shared add/edit form
│   ├── RecipeView.tsx          # Read-only recipe detail view
│   └── ui/
│       ├── button.tsx          # shadcn Button
│       ├── input.tsx           # shadcn Input
│       └── textarea.tsx        # shadcn Textarea
├── lib/
│   ├── hooks/
│   │   └── getRecipes.ts       # useRecipes — reads recipes from localStorage
│   └── utils.ts                # cn() utility (clsx + tailwind-merge)
└── types/
    └── recipe.ts               # Recipe and Ingredients types
```

---

## Routes

| Route | Page | Description |
|---|---|---|
| `/` | Main | Lists all saved recipes |
| `/recipes/add` | Add | Form to create a new recipe |
| `/recipes/[id]` | Details | Read-only view of a single recipe |
| `/recipes/[id]/edit` | Edit | Form to update an existing recipe |

---

## Components

### `RecipeCard`
Displays a single recipe as a row in the main list.

**Props:**
| Prop | Type | Description |
|---|---|---|
| `recipe` | `Recipe` | The recipe to display |

Renders a photo placeholder, the recipe name, and three action buttons: **View**, **Edit**, and **Delete**. Delete removes the recipe from `localStorage` and refreshes the page.

---

### `RecipeDetails`
Shared form component used for both adding and editing recipes.

**Props:**
| Prop | Type | Description |
|---|---|---|
| `recipe` | `Recipe \| null \| undefined` | Pre-populated recipe data (omit or pass `null` for add mode) |
| `mode` | `"add" \| "edit"` | Controls save behaviour and button label |

In `"add"` mode, a new recipe is appended to `localStorage`. In `"edit"` mode, the existing record is patched in place. Includes an inline ingredient manager (add by name + amount, delete individually).

---

### `RecipeView`
Read-only display of a single recipe, matching the Details page wireframe.

**Props:**
| Prop | Type | Description |
|---|---|---|
| `recipe` | `Recipe` | The recipe to display |

Shows the photo, recipe name, prep time, a full ingredients list, and the step-by-step instructions. Includes an **Edit** link to `/recipes/[id]/edit`.

---

## Custom Hook

### `useRecipes()`
Located in `lib/hooks/getRecipes.ts`.

Reads the `"recipes"` key from `localStorage` on mount and returns the parsed array. Returns an empty array while loading or if no recipes have been saved yet.

```ts
const recipes = useRecipes(); // Recipe[]
```

---

## Types

```ts
// types/recipe.ts

type Recipe = {
  id: number;
  name: string;
  prepTime: number; // In minutes
  steps: string;
  ingredients: Ingredients[];
  image: File | null;
};

type Ingredients = {
  id: number;
  name: string;
  amount: number;
};
```

---

## Data Persistence

All data is stored in the browser's `localStorage` under the key `"recipes"` as a JSON string. There is no backend, authentication, or database. Clearing site data in the browser will erase all recipes.