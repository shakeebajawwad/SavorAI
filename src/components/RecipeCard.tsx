import * as React from "react";
import { Recipe } from "../types";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Clock, Flame, Heart, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  onToggleFavorite: (id: string) => void;
}

export const RecipeCard = ({ recipe, onSelect, onToggleFavorite }: RecipeCardProps) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(recipe);
    }
  };

  return (
    <Card 
      role="button"
      tabIndex={0}
      aria-label={`View recipe for ${recipe.title}`}
      onKeyDown={handleKeyDown}
      className="flex flex-col gap-4 overflow-hidden p-0 group cursor-pointer" 
      onClick={() => onSelect(recipe)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={recipe.imageUrl || "https://picsum.photos/seed/food/800/600"} 
          alt="" 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(recipe.id);
          }}
          aria-label={recipe.isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="absolute top-4 right-4 z-10 p-2 rounded-full glass-morphism border-0 shadow-lg transition-transform hover:scale-110 active:scale-95"
        >
          <Heart className={cn("h-5 w-5 transition-colors", recipe.isFavorite ? "fill-brand-red text-brand-red" : "text-brand-brown")} />
        </button>

        <div className="absolute bottom-4 left-4 right-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
           <Badge className="bg-brand-apricot text-white border-0">{recipe.category}</Badge>
        </div>
      </div>

      <div className="p-5 pt-1 space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="text-2xl font-editorial font-black leading-[0.9] group-hover:text-brand-terracotta transition-colors pt-2">
            {recipe.title}
          </h3>
        </div>
        
        <p className="text-sm text-brand-brown line-clamp-2 italic font-bold">
          {recipe.description}
        </p>

        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-brand-terracotta">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{recipe.cookingTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="h-3 w-3" />
            <span>{recipe.calories} kcal</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 pt-2">
          {recipe.dietaryInfo.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-[9px] py-0 px-2 h-4 uppercase tracking-tighter">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-end pt-2 text-brand-terracotta text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
          View Recipe <ChevronRight className="h-3 w-3 ml-1" />
        </div>
      </div>
    </Card>
  );
};
