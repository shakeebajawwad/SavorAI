export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  cookingTime: string;
  prepTime: string;
  servings: number;
  calories: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Pro';
  rating: number;
  reviews: number;
  nutritionalInfo: {
    protein: string;
    carbs: string;
    fat: string;
  };
  substitutions: { [key: string]: string };
  tips: string[];
  hacks: string[];
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert' | 'Snack' | 'Healthy' | 'Drinks';
  dietaryInfo: string[];
  imageUrl?: string;
  isFavorite?: boolean;
}

export interface MealPlanEntry {
  id: string;
  date: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  recipeId: string;
  recipeTitle: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  amount: string;
  completed: boolean;
}

export interface UserProfile {
  name: string;
  dietaryPreferences: string[];
  savedRecipes: string[];
  mealPlan: MealPlanEntry[];
  shoppingList: ShoppingItem[];
}

export type Category = Recipe['category'];
