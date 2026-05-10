import * as React from "react";
import { Recipe } from "../types";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { X, Clock, Flame, Utensils, Info, CheckCircle2, BookMarked, Sparkles, ChefHat, Timer, Users, Star, Heart, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CookingMode } from "./CookingMode";
import { cn } from "../lib/utils";

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
}

export const RecipeDetail = ({ recipe, onClose, onToggleFavorite }: RecipeDetailProps) => {
  const [isCooking, setIsCooking] = React.useState(false);

  return (
    <>
      <AnimatePresence>
        {isCooking && (
          <CookingMode recipe={recipe} onClose={() => setIsCooking(false)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-title"
          className="w-full max-w-2xl bg-brand-cream rounded-t-[2.5rem] sm:rounded-[2.5rem] overflow-hidden max-h-[95vh] flex flex-col shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Image Section */}
          <div className="relative pt-12 pb-8 flex flex-col items-center shrink-0 bg-[radial-gradient(circle_at_top_right,_#F5E6D3_0%,_transparent_70%)]">
            <div className="recipe-image-circle relative w-64 h-64 sm:w-80 sm:h-80 overflow-hidden">
              <img 
                src={recipe.imageUrl || "https://picsum.photos/seed/food/1200/800"} 
                alt=""
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <button
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-6 left-6 p-2 rounded-full glass-card border-0 shadow-lg"
            >
              <X className="h-6 w-6 text-brand-terracotta" />
            </button>
            
            <div className="mt-8 px-6 text-center space-y-3">
              <div className="flex items-center justify-center gap-2">
                <Badge className="bg-brand-apricot text-white border-0">{recipe.category}</Badge>
                <div className="flex items-center gap-1 text-sm font-black text-brand-terracotta bg-white px-3 py-1 rounded-full shadow-sm">
                  <Star className="h-3 w-3 fill-brand-terracotta" /> {recipe.rating || "4.8"}
                </div>
              </div>
              <h1 id="recipe-title" className="text-4xl sm:text-5xl editorial-title text-brand-brown">
                {recipe.title}
              </h1>
              <p className="text-sm text-brand-brown italic font-black max-w-md mx-auto">
                {recipe.description}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-10 scrollbar-hide">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl glass-card flex flex-col items-center">
                <Timer className="h-4 w-4 text-brand-terracotta mb-2" />
                <p className="text-[9px] uppercase tracking-widest text-brand-brown/50 font-bold">Prep</p>
                <p className="text-lg font-black">{recipe.prepTime || "15m"}</p>
              </div>
              <div className="p-4 rounded-2xl glass-card flex flex-col items-center">
                <Clock className="h-4 w-4 text-brand-terracotta mb-2" />
                <p className="text-[9px] uppercase tracking-widest text-brand-brown/50 font-bold">Cook</p>
                <p className="text-lg font-black">{recipe.cookingTime.split(' ')[0]}m</p>
              </div>
              <div className="p-4 rounded-2xl glass-card flex flex-col items-center">
                <Users className="h-4 w-4 text-brand-terracotta mb-2" />
                <p className="text-[9px] uppercase tracking-widest text-brand-brown/50 font-bold">Serves</p>
                <p className="text-lg font-black">{recipe.servings || 4}</p>
              </div>
              <div className="p-4 rounded-2xl glass-card flex flex-col items-center">
                <ChefHat className="h-4 w-4 text-brand-terracotta mb-2" />
                <p className="text-[9px] uppercase tracking-widest text-brand-brown/50 font-bold">Level</p>
                <p className="text-lg font-black">{recipe.difficulty || "Beginner"}</p>
              </div>
            </div>

            {/* Beginner Hacks & Pro Tips */}
            {(recipe.hacks?.length > 0 || recipe.tips?.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recipe.hacks?.length > 0 && (
                  <div className="bg-brand-apricot/5 border-2 border-dashed border-brand-apricot/20 p-6 rounded-[2rem] space-y-3">
                    <div className="flex items-center gap-2 text-brand-apricot">
                      <Sparkles className="h-5 w-5" />
                      <h3 className="text-sm font-black uppercase tracking-widest">Beginner Hack</h3>
                    </div>
                    <p className="text-sm italic font-bold text-brand-brown leading-relaxed">{recipe.hacks[0]}</p>
                  </div>
                )}
                {recipe.tips?.length > 0 && (
                  <div className="bg-brand-terracotta/5 border-2 border-dashed border-brand-terracotta/20 p-6 rounded-[2rem] space-y-3">
                    <div className="flex items-center gap-2 text-brand-terracotta">
                      <ChefHat className="h-5 w-5" />
                      <h3 className="text-sm font-black uppercase tracking-widest">Chef's Pro Tip</h3>
                    </div>
                    <p className="text-sm italic font-bold text-brand-brown leading-relaxed">{recipe.tips[0]}</p>
                  </div>
                )}
              </div>
            )}

            {/* Ingredients & Nutrition Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h2 className="text-xl editorial-title text-brand-terracotta flex items-center gap-2">
                  The Pantry List
                </h2>
                <ul className="space-y-2">
                  {recipe.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-brand-brown font-bold">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 text-brand-terracotta shrink-0" />
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl editorial-title text-brand-terracotta">
                  Nutrition Profile
                </h2>
                <div className="bg-white/50 rounded-3xl p-6 space-y-4 border-2 border-brand-beige shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-black text-brand-brown/40 mb-1">Calories</span>
                      <span className="text-3xl font-black text-brand-terracotta">{recipe.calories}</span>
                    </div>
                    <div className="h-10 w-[1px] bg-brand-beige" />
                    <div className="flex flex-col text-right">
                      <span className="text-[10px] uppercase font-black text-brand-brown/40 mb-1">Status</span>
                      <Badge className="bg-green-500/10 text-green-600 border-0 text-[9px]">Healthy</Badge>
                    </div>
                  </div>
                  <div className="space-y-3 pt-4 border-t border-brand-beige">
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-brown font-black">Protein</span>
                      <span className="font-black text-brand-terracotta">{recipe.nutritionalInfo.protein}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-brown font-black">Carbs</span>
                      <span className="font-black text-brand-terracotta">{recipe.nutritionalInfo.carbs}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-brown font-black">Fat</span>
                      <span className="font-black text-brand-terracotta">{recipe.nutritionalInfo.fat}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Substitutions */}
            {recipe.substitutions && Object.keys(recipe.substitutions).length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl editorial-title text-brand-terracotta">
                  Creative Alternatives
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(recipe.substitutions).map(([key, val]) => (
                    <div key={key} className="bg-white p-4 rounded-2xl border border-brand-beige shadow-sm flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-[9px] uppercase font-bold text-brand-brown/40">Instead of</p>
                        <p className="font-black text-brand-brown">{key}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-brand-apricot" />
                      <div className="space-y-1 text-right">
                        <p className="text-[9px] uppercase font-bold text-brand-terracotta/60">Try this</p>
                        <p className="font-black text-brand-terracotta">{val}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="space-y-4 pb-20">
              <h2 className="text-xl editorial-title text-brand-terracotta">
                Beginner-Friendly Steps
              </h2>
              <div className="space-y-6 text-base">
                {recipe.instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-4 p-5 rounded-[2rem] bg-white border border-brand-beige shadow-sm hover:border-brand-terracotta/20 transition-colors">
                    <div className="h-10 w-10 rounded-full bg-brand-terracotta text-white flex items-center justify-center font-black shrink-0 shadow-md editorial-title text-xl">
                      {idx + 1}
                    </div>
                    <p className="text-brand-brown pt-1.5 leading-relaxed font-black">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Footer Action */}
          <div className="p-4 sm:p-8 bg-white shrink-0 shadow-[0_-20px_40px_rgba(0,0,0,0.05)] flex gap-4">
            <Button 
              variant="outline" 
              className="px-6 rounded-full border-brand-beige text-brand-brown"
              onClick={() => onToggleFavorite(recipe.id)}
            >
              <Heart className={cn("h-5 w-5", recipe.isFavorite ? "fill-brand-terracotta text-brand-terracotta" : "text-brand-brown")} />
            </Button>
            <Button 
              className="flex-1 rounded-full h-14 text-lg font-black bg-brand-terracotta hover:bg-brand-terracotta/90"
              onClick={() => setIsCooking(true)}
            >
              Start Interactive Cooking
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};
