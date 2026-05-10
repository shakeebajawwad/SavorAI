import * as React from "react";
import { Plus, Search, BookMarked, User, Utensils, Flame, Clock, Sparkles, Filter, ChevronRight, Heart, Calendar, ShoppingCart, Info, Lightbulb, Zap, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Recipe, Category, UserProfile, MealPlanEntry, ShoppingItem } from "./types";
import { Navbar } from "./components/Navbar";
import { cn } from "./lib/utils";
import { IngredientSelector } from "./components/IngredientSelector";
import { RecipeCard } from "./components/RecipeCard";
import { RecipeDetail } from "./components/RecipeDetail";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Badge } from "./components/Badge";
import { MealPlanner } from "./components/MealPlanner";
import { ShoppingList } from "./components/ShoppingList";
import { generateRecipe, generateRecipeImage } from "./services/geminiService";

export default function App() {
  const [activeTab, setActiveTab] = React.useState("home");
  const [currentCategory, setCurrentCategory] = React.useState("All");
  const [recipes, setRecipes] = React.useState<Recipe[]>([]);
  const [favorites, setFavorites] = React.useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = React.useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  
  const [profile, setProfile] = React.useState<UserProfile>({
    name: "Chef",
    dietaryPreferences: ["Vegetarian", "Healthy", "Keto"],
    savedRecipes: [],
    mealPlan: [],
    shoppingList: []
  });

  // Load state from local storage
  React.useEffect(() => {
    const savedFavs = localStorage.getItem("culina-favorites");
    const savedProfile = localStorage.getItem("culina-profile");
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile(prev => ({ ...prev, ...parsed }));
    }
  }, []);

  // Save to local storage
  React.useEffect(() => {
    localStorage.setItem("culina-favorites", JSON.stringify(favorites));
    localStorage.setItem("culina-profile", JSON.stringify(profile));
  }, [favorites, profile]);

  const handleGenerate = async (ingredients: string[]) => {
    setIsLoading(true);
    try {
      const categoryHint = currentCategory !== "All" ? (currentCategory as Category) : undefined;
      const newRecipe = await generateRecipe(ingredients, profile.dietaryPreferences, categoryHint);
      const imageUrl = await generateRecipeImage(newRecipe.title);
      newRecipe.imageUrl = imageUrl;
      
      setRecipes([newRecipe, ...recipes]);
      setSelectedRecipe(newRecipe);
    } catch (error) {
      console.error("Failed to generate recipe:", error);
      alert("Oops! Our chef is taking a break. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSurpriseMe = async () => {
    const commonIngredients = ["flour", "eggs", "milk", "sugar", "butter", "chicken", "garlic", "onions", "tomatoes"];
    const randomSubset = commonIngredients.sort(() => 0.5 - Math.random()).slice(0, 3);
    await handleGenerate(randomSubset);
  };

  const toggleFavorite = (id: string) => {
    const recipeToToggle = [...recipes, ...favorites].find(r => r.id === id);
    if (!recipeToToggle) return;
    const isFav = favorites.some(f => f.id === id);
    if (isFav) {
      setFavorites(favorites.filter(f => f.id !== id));
    } else {
      setFavorites([{ ...recipeToToggle, isFavorite: true }, ...favorites]);
    }
  };

  const addMealToPlan = (recipe: Recipe, type: MealPlanEntry['type'], date: string) => {
    const newEntry: MealPlanEntry = {
      id: Math.random().toString(36).substring(7),
      date,
      type,
      recipeId: recipe.id,
      recipeTitle: recipe.title
    };
    setProfile(prev => ({ ...prev, mealPlan: [...prev.mealPlan, newEntry] }));
    
    // Auto-add ingredients to shopping list if they are unique
    const newItems: ShoppingItem[] = recipe.ingredients.map(ing => ({
      id: Math.random().toString(36).substring(7),
      name: ing,
      amount: "",
      completed: false
    }));
    setProfile(prev => ({ ...prev, shoppingList: [...prev.shoppingList, ...newItems] }));
  };

  const removeMealFromPlan = (id: string) => {
    setProfile(prev => ({ ...prev, mealPlan: prev.mealPlan.filter(m => m.id !== id) }));
  };

  const toggleShoppingItem = (id: string) => {
    setProfile(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.map(i => i.id === id ? { ...i, completed: !i.completed } : i)
    }));
  };

  const addShoppingItem = (name: string, amount: string) => {
    const newItem: ShoppingItem = {
      id: Math.random().toString(36).substring(7),
      name,
      amount,
      completed: false
    };
    setProfile(prev => ({ ...prev, shoppingList: [newItem, ...prev.shoppingList] }));
  };

  const removeShoppingItem = (id: string) => {
    setProfile(prev => ({ ...prev, shoppingList: prev.shoppingList.filter(i => i.id !== id) }));
  };

  const renderHome = () => (
    <div className="space-y-12 pb-32">
      <header className="space-y-6 text-center pt-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 editorial-title text-[180px] text-brand-brown/[0.03] pointer-events-none select-none -translate-y-1/2 translate-x-1/4">MASTERPIECE</div>
        <div className="flex justify-center mb-4">
           <button 
             onClick={() => setIsDarkMode(!isDarkMode)}
             className="p-3 bg-white rounded-full shadow-lg border border-brand-beige text-brand-brown hover:text-brand-terracotta transition-colors"
           >
             {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
           </button>
        </div>
        <motion.div 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="inline-flex items-center gap-2 bg-brand-apricot/10 px-4 py-1.5 rounded-full text-brand-apricot font-bold text-[10px] uppercase tracking-widest"
        >
          <Sparkles className="h-4 w-4" /> AI Connoisseur Choice
        </motion.div>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-6xl sm:text-8xl editorial-title tracking-tighter text-brand-brown"
        >
          Savor<span className="text-brand-apricot">AI</span>
        </motion.h1>
        <motion.div 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-4"
        >
          <p className="text-brand-brown max-w-xl mx-auto text-lg sm:text-xl italic font-black px-6">
            Crafting professional culinary experiences from your pantry.
          </p>
          <Button 
            onClick={handleSurpriseMe} 
            variant="outline" 
            className="rounded-full border-brand-apricot text-brand-apricot font-black px-8 py-6 text-base shadow-xl shadow-brand-apricot/10"
          >
            <Zap className="h-5 w-5 mr-2" /> Surprise Me
          </Button>
        </motion.div>
      </header>

      {/* Categories */}
      <section className="container mx-auto px-4 max-w-4xl">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2 justify-center">
          {["All", "Breakfast", "Lunch", "Dinner", "Snack", "Healthy", "Drinks"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCurrentCategory(cat)}
              className={cn(
                "whitespace-nowrap px-8 py-3 rounded-full border transition-all text-[10px] font-black uppercase tracking-widest shadow-sm",
                currentCategory === cat
                  ? "bg-brand-brown border-brand-brown text-white"
                  : "bg-white border-brand-beige text-brand-brown hover:border-brand-apricot hover:bg-brand-apricot/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Selector */}
      <section className="container mx-auto px-4 max-w-2xl">
        <div className={cn(
          "rounded-[3.5rem] p-8 shadow-2xl transition-colors",
          isDarkMode ? "bg-brand-brown text-brand-cream" : "bg-white text-brand-brown"
        )}>
          <IngredientSelector onGenerate={handleGenerate} isLoading={isLoading} />
        </div>
      </section>

      {/* Beginner Hacks Section */}
      <section className="container mx-auto px-4">
        <div className="bg-brand-terracotta/[0.03] border-4 border-dashed border-brand-terracotta/10 rounded-[3rem] p-10 space-y-6">
           <div className="flex items-center gap-3">
             <Lightbulb className="h-8 w-8 text-brand-terracotta" />
             <h2 className="text-3xl editorial-title text-brand-brown">Beginner Hacks</h2>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
             {[
               { title: "Mise en Place", desc: "Prep all ingredients before heating the pan for total control." },
               { title: "Salt Early", desc: "Season layers as you go to build depth, not just at the end." },
               { title: "Knife Safety", desc: "Keep your fingers tucked in a 'claw' shape while chopping." }
             ].map(hack => (
               <div key={hack.title} className="p-6 bg-white rounded-[2rem] shadow-sm border border-brand-beige space-y-2">
                 <h4 className="font-black text-brand-terracotta uppercase text-[10px] tracking-widest">{hack.title}</h4>
                 <p className="text-brand-brown text-sm font-bold italic">"{hack.desc}"</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Recent Recipes */}
      {recipes.length > 0 && (
        <section className="container mx-auto px-4 space-y-8">
          <div className="flex items-center justify-between border-b border-brand-beige pb-6">
            <h2 className="text-3xl editorial-title text-brand-brown">Recent Creations</h2>
            <Button variant="ghost" size="sm" onClick={() => setRecipes([])} className="text-brand-brown/40 font-bold">Clear All</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {recipes.filter(r => currentCategory === "All" || r.category === currentCategory).map((recipe) => (
                <motion.div key={recipe.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} layout>
                  <RecipeCard recipe={recipe} onSelect={setSelectedRecipe} onToggleFavorite={toggleFavorite} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}
    </div>
  );

  return (
    <div className={cn(
      "min-h-screen relative overflow-x-hidden font-sans transition-colors duration-500",
      isDarkMode ? "bg-[#1A1817]" : "bg-brand-cream"
    )}>
      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className={cn("absolute top-[-5%] right-[-5%] w-[60%] h-[60%] blur-[150px] rounded-full", isDarkMode ? "bg-brand-apricot/2" : "bg-brand-apricot/5")} />
        <div className={cn("absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] blur-[150px] rounded-full", isDarkMode ? "bg-brand-terracotta/2" : "bg-brand-terracotta/5")} />
      </div>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {renderHome()}
            </motion.div>
          )}
          {activeTab === "planner" && (
            <motion.div key="planner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <MealPlanner 
                mealPlan={profile.mealPlan} 
                recipes={recipes} 
                favorites={favorites} 
                onAddMeal={addMealToPlan} 
                onRemoveMeal={removeMealFromPlan} 
              />
            </motion.div>
          )}
          {activeTab === "list" && (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ShoppingList 
                items={profile.shoppingList} 
                onToggleItem={toggleShoppingItem} 
                onAddItem={addShoppingItem} 
                onRemoveItem={removeShoppingItem} 
                onClearCompleted={() => setProfile(prev => ({ ...prev, shoppingList: prev.shoppingList.filter(i => !i.completed) }))}
              />
            </motion.div>
          )}
          {activeTab === "favorites" && (
            <motion.div key="favorites" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Similar to existing favorites render but integrated with state */}
              <div className="container mx-auto px-4 pt-16 pb-32 space-y-10 min-h-screen">
                <header className="flex items-end justify-between border-b border-brand-beige pb-8">
                  <div className="space-y-1">
                    <h1 className="text-6xl editorial-title text-brand-brown">Collections</h1>
                    <p className="text-brand-brown italic font-black">Your verified culinary archive</p>
                  </div>
                </header>
                {favorites.length === 0 ? (
                   <div className="py-20 flex flex-col items-center gap-6">
                      <Heart className="h-20 w-20 text-brand-terracotta/10" />
                      <p className="text-brand-brown font-black italic">Save your masterpieces to see them here.</p>
                      <Button onClick={() => setActiveTab("home")} className="rounded-full px-10">Explore Kitchen</Button>
                   </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {favorites.map(recipe => (
                      <RecipeCard key={recipe.id} recipe={recipe} onSelect={setSelectedRecipe} onToggleFavorite={toggleFavorite} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
          {activeTab === "profile" && (
            <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Using the renderProfile logic but ensuring state persistence */}
              <div className="container mx-auto px-4 pt-16 pb-32 space-y-12 min-h-screen">
                 <div className="flex items-center gap-8 border-b border-brand-beige pb-10">
                   <div className="h-32 w-32 rounded-full border-[6px] border-white bg-brand-terracotta flex items-center justify-center text-white shadow-xl overflow-hidden relative">
                     <User size={64} className="relative z-10" />
                   </div>
                   <div className="space-y-2">
                     <h1 className="text-5xl editorial-title text-brand-brown">{profile.name}</h1>
                     <Badge className="bg-brand-apricot text-white border-0 uppercase tracking-widest text-[9px] font-black">Kitchen Master</Badge>
                   </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="p-8 space-y-6">
                       <h3 className="text-2xl editorial-title text-brand-terracotta">Dietary Profile</h3>
                       <div className="flex flex-wrap gap-2">
                          {profile.dietaryPreferences.map(pref => <Badge key={pref} variant="outline" className="rounded-full px-4 border-brand-beige text-brand-brown font-black">{pref}</Badge>)}
                       </div>
                    </Card>
                    <Card className="p-8 space-y-6">
                       <h3 className="text-2xl editorial-title text-brand-terracotta">App Settings</h3>
                       <div className="space-y-4">
                          <button onClick={() => setIsDarkMode(!isDarkMode)} className="w-full flex items-center justify-between p-4 bg-brand-apricot/5 rounded-2xl hover:bg-brand-apricot/10 transition-colors">
                             <div className="flex items-center gap-3">
                                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                                <span className="font-black text-brand-brown">Dark Appearance</span>
                             </div>
                             <div className={cn("w-12 h-6 rounded-full relative transition-colors", isDarkMode ? "bg-brand-apricot" : "bg-brand-beige")}>
                                <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", isDarkMode ? "left-7" : "left-1")} />
                             </div>
                          </button>
                       </div>
                    </Card>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <AnimatePresence>
        {selectedRecipe && <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} onToggleFavorite={toggleFavorite} />}
      </AnimatePresence>

      <AnimatePresence>
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center bg-brand-cream/80 backdrop-blur-md">
            <div className="flex flex-col items-center gap-8">
              <div className="h-24 w-24 rounded-full border-[6px] border-brand-terracotta/20 border-t-brand-terracotta animate-spin" />
              <div className="text-center space-y-2">
                <h2 className="text-3xl editorial-title text-brand-terracotta">Creating Art...</h2>
                <p className="text-brand-brown font-black italic">Consulting with your AI Sous-Chef</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
