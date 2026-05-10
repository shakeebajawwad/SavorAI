import * as React from "react";
import { X, Plus, Sparkles } from "lucide-react";
import { Button } from "./Button";
import { motion, AnimatePresence } from "motion/react";

interface IngredientSelectorProps {
  onGenerate: (ingredients: string[]) => void;
  isLoading: boolean;
}

const INGREDIENT_GROUPS = [
  { name: "Proteins", items: ["Chicken", "Beef", "Fish", "Egg", "Tofu", "Lentils", "Shrimp"] },
  { name: "Vegetables", items: ["Tomato", "Onion", "Garlic", "Spinach", "Potato", "Carrot", "Broccoli", "Bell Pepper", "Mushroom", "Lemon"] },
  { name: "Pantry", items: ["Pasta", "Rice", "Flour", "Olive Oil", "Bread", "Tortilla", "Oats", "Canned Beans"] },
  { name: "Dairy & Misc", items: ["Milk", "Cheese", "Butter", "Yogurt", "Soy Sauce", "Honey", "Nuts"] }
];

export const IngredientSelector = ({ onGenerate, isLoading }: IngredientSelectorProps) => {
  const [ingredients, setIngredients] = React.useState<string[]>([]);
  const [inputValue, setInputValue] = React.useState("");

  const addIngredient = (name: string) => {
    const trimmed = name.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
      setInputValue("");
    }
  };

  const removeIngredient = (name: string) => {
    setIngredients(ingredients.filter(i => i !== name));
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-brand-terracotta mb-4 text-center">My Pantry</h2>
        <div className="flex gap-2">
          <label htmlFor="ingredient-input" className="sr-only">Add an ingredient</label>
          <input
            id="ingredient-input"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addIngredient(inputValue)}
            placeholder="Search or add ingredient..."
            className="flex-1 rounded-2xl border-brand-beige border-2 bg-white px-5 py-3 focus:outline-none focus:border-brand-terracotta transition-colors placeholder:text-brand-brown/50 font-bold text-brand-brown"
          />
          <Button 
            onClick={() => addIngredient(inputValue)}
            aria-label="Add ingredient"
            className="rounded-2xl aspect-square p-0 w-12 h-12"
          >
            <Plus className="h-6 w-6" />
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 justify-center min-h-[3rem]">
        <AnimatePresence>
          {ingredients.map((ingredient) => (
            <motion.div
              key={ingredient}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="group flex items-center gap-2 bg-white text-brand-brown border border-brand-beige px-4 py-2 rounded-full text-sm font-bold shadow-sm transition-all hover:border-brand-terracotta/40"
            >
              <span>{ingredient}</span>
              <button 
                onClick={() => removeIngredient(ingredient)}
                aria-label={`Remove ${ingredient}`}
                className="text-brand-brown hover:text-brand-terracotta transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {ingredients.length === 0 && (
          <p className="text-brand-brown font-black italic">Add ingredients from below or type above</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {INGREDIENT_GROUPS.map((group) => (
          <div key={group.name} className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-widest text-brand-terracotta font-black px-1">{group.name}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.filter(i => !ingredients.includes(i)).map(i => (
                <button
                  key={i}
                  onClick={() => addIngredient(i)}
                  className="bg-white border border-brand-beige hover:border-brand-terracotta px-3 py-1.5 rounded-xl text-[11px] font-black text-brand-brown transition-all hover:scale-105 active:scale-95 shadow-sm"
                >
                  + {i}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 flex justify-center">
        <Button
          size="lg"
          onClick={() => onGenerate(ingredients)}
          isLoading={isLoading}
          disabled={ingredients.length === 0 || isLoading}
          className="w-full max-w-sm rounded-3xl"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Generate Recipe
        </Button>
      </div>
    </div>
  );
};
