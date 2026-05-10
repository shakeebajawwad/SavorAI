import * as React from "react";
import { Plus, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, Utensils, X, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Recipe, MealPlanEntry } from "../types";
import { Button } from "./Button";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { cn } from "../lib/utils";

interface MealPlannerProps {
  mealPlan: MealPlanEntry[];
  recipes: Recipe[];
  favorites: Recipe[];
  onAddMeal: (recipe: Recipe, type: MealPlanEntry['type'], date: string) => void;
  onRemoveMeal: (id: string) => void;
}

export const MealPlanner = ({ mealPlan, recipes, favorites, onAddMeal, onRemoveMeal }: MealPlannerProps) => {
  const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [showAddModal, setShowAddModal] = React.useState(false);

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const mealsForSelectedDate = mealPlan.filter(m => m.date === selectedDate);
  const allAvailableRecipes = [...recipes, ...favorites];

  const mealTypes: MealPlanEntry['type'][] = ["Breakfast", "Lunch", "Dinner", "Snack"];

  return (
    <div className="space-y-10 min-h-screen pb-32">
      <header className="space-y-4 pt-16 px-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
             <h1 className="text-6xl editorial-title text-brand-brown">Meal Plan</h1>
             <p className="text-brand-brown italic font-black">Your high-performance weekly edit</p>
          </div>
          <div className="h-16 w-16 bg-brand-apricot/10 rounded-full flex items-center justify-center border border-brand-apricot/20">
            <CalendarIcon className="h-8 w-8 text-brand-apricot" />
          </div>
        </div>
      </header>

      {/* Week Selector */}
      <section className="px-4">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {weekDates.map((dateStr) => {
            const date = new Date(dateStr);
            const isSelected = selectedDate === dateStr;
            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDate(dateStr)}
                className={cn(
                  "flex-shrink-0 w-20 h-28 rounded-full border transition-all flex flex-col items-center justify-center gap-2",
                  isSelected 
                    ? "bg-brand-terracotta border-brand-terracotta text-white shadow-lg shadow-brand-terracotta/20 scale-105"
                    : "bg-white border-brand-beige text-brand-brown hover:bg-brand-apricot/5"
                )}
              >
                <span className="text-[10px] uppercase font-black tracking-widest opacity-60">{days[date.getDay()]}</span>
                <span className="text-2xl editorial-title">{date.getDate()}</span>
                {mealPlan.some(m => m.date === dateStr) && (
                  <div className={cn("h-1.5 w-1.5 rounded-full", isSelected ? "bg-white" : "bg-brand-terracotta")} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Meals */}
      <section className="px-4 space-y-6">
        <h2 className="text-2xl editorial-title text-brand-brown border-b border-brand-beige pb-4">
          Meals for {new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </h2>
        
        <div className="space-y-4">
          {mealTypes.map(type => {
            const meal = mealsForSelectedDate.find(m => m.type === type);
            return (
              <Card key={type} className={cn(
                "p-6 rounded-[2rem] border transition-all flex items-center justify-between group",
                meal ? "bg-white border-brand-beige shadow-md" : "bg-brand-apricot/5 border-dashed border-2 border-brand-apricot/20"
              )}>
                <div className="flex items-center gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-brand-brown/5 flex items-center justify-center text-brand-brown/40 border border-brand-brown/10">
                    <Utensils className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-black text-brand-apricot tracking-widest">{type}</span>
                    <h3 className="text-xl font-bold text-brand-brown">
                      {meal ? meal.recipeTitle : "Unplanned"}
                    </h3>
                  </div>
                </div>
                {meal ? (
                  <button 
                    onClick={() => onRemoveMeal(meal.id)}
                    className="h-10 w-10 rounded-full hover:bg-red-50 text-brand-brown/20 hover:text-red-500 transition-colors flex items-center justify-center"
                  >
                    <X className="h-5 w-5" />
                  </button>
                ) : (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowAddModal(true)}
                    className="rounded-full bg-white border border-brand-apricot/20 text-brand-apricot font-black"
                  >
                    <Plus className="h-4 w-4 mr-1" /> Add
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      </section>

      {/* Add Meal Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
              onClick={() => setShowAddModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-brand-cream rounded-[3rem] p-8 space-y-8 shadow-2xl max-h-[80vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-3xl editorial-title text-brand-brown">Choose a Recipe</h3>
                <button onClick={() => setShowAddModal(false)} className="h-10 w-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {allAvailableRecipes.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <Utensils className="h-12 w-12 text-brand-brown/20" />
                  <p className="text-brand-brown font-black italic">No recipes available to plan yet.</p>
                  <Button onClick={() => setShowAddModal(false)}>Go Generate Some</Button>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                  <div className="grid grid-cols-1 gap-3">
                    {allAvailableRecipes.map(recipe => (
                      <button 
                        key={recipe.id}
                        onClick={() => {
                          onAddMeal(recipe, "Dinner", selectedDate);
                          setShowAddModal(false);
                        }}
                        className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-white border border-brand-beige hover:border-brand-terracotta transition-all text-left"
                      >
                        <img src={recipe.imageUrl} className="h-14 w-14 rounded-xl object-cover" />
                        <div>
                          <h4 className="font-bold text-brand-brown">{recipe.title}</h4>
                          <span className="text-[10px] uppercase font-bold text-brand-brown/40">{recipe.category}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
