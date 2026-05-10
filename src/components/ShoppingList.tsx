import * as React from "react";
import { ShoppingCart, Plus, Trash2, CheckCircle2, Circle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingItem } from "../types";
import { Button } from "./Button";
import { Card } from "./Card";
import { cn } from "../lib/utils";

interface ShoppingListProps {
  items: ShoppingItem[];
  onToggleItem: (id: string) => void;
  onAddItem: (name: string, amount: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCompleted: () => void;
}

export const ShoppingList = ({ items, onToggleItem, onAddItem, onRemoveItem, onClearCompleted }: ShoppingListProps) => {
  const [newItemName, setNewItemName] = React.useState("");

  const completedCount = items.filter(i => i.completed).length;
  const progress = items.length > 0 ? (completedCount / items.length) * 100 : 0;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemName.trim()) {
      onAddItem(newItemName.trim(), "");
      setNewItemName("");
    }
  };

  return (
    <div className="space-y-10 min-h-screen pb-32">
      <header className="space-y-4 pt-16 px-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
             <h1 className="text-6xl editorial-title text-brand-brown">Shopping</h1>
             <p className="text-brand-brown italic font-black">Your curated pantry checklist</p>
          </div>
          <div className="h-16 w-16 bg-brand-terracotta/10 rounded-full flex items-center justify-center border border-brand-terracotta/20">
            <ShoppingCart className="h-8 w-8 text-brand-terracotta" />
          </div>
        </div>
      </header>

      {/* Progress Card */}
      <section className="px-4">
        <Card className="p-8 rounded-[2.5rem] bg-brand-brown text-brand-cream space-y-6 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-brand-terracotta/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
           <div className="flex items-center justify-between">
             <h3 className="text-2xl editorial-title">Editorial Status</h3>
             <span className="text-sm font-black text-brand-terracotta">{Math.round(progress)}% Crafted</span>
           </div>
           <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               className="h-full bg-brand-terracotta shadow-[0_0_15px_rgba(235,94,40,0.5)]"
             />
           </div>
           <p className="text-[10px] uppercase font-black tracking-widest opacity-60">
             {completedCount} of {items.length} ingredients collected
           </p>
        </Card>
      </section>

      {/* Input */}
      <section className="px-4">
         <form onSubmit={handleAdd} className="flex gap-2 p-2 rounded-full bg-white border border-brand-beige shadow-lg">
           <input 
             type="text" 
             value={newItemName}
             onChange={(e) => setNewItemName(e.target.value)}
             placeholder="Add missing ingredient..."
             className="flex-1 bg-transparent px-6 py-2 outline-none font-bold text-brand-brown text-sm"
           />
           <Button type="submit" size="sm" className="rounded-full w-12 h-12 p-0">
             <Plus className="h-6 w-6" />
           </Button>
         </form>
      </section>

      {/* List */}
      <section className="px-4 space-y-4">
        <div className="flex items-center justify-between border-b border-brand-beige pb-4">
          <h2 className="text-2xl editorial-title text-brand-brown">Current List</h2>
          {completedCount > 0 && (
            <button onClick={onClearCompleted} className="text-[10px] font-black uppercase tracking-widest text-brand-terracotta hover:underline">
              Clear Collected
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
            <div className="h-24 w-24 bg-brand-terracotta/5 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-brand-terracotta/20" />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl editorial-title text-brand-brown">Pantry is full</h3>
              <p className="text-brand-brown/40 italic font-medium">All ingredients are ready for your next masterpiece.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  layout
                >
                  <div className={cn(
                    "flex items-center justify-between p-5 rounded-[1.5rem] border transition-all",
                    item.completed ? "bg-white/40 border-brand-beige opacity-50 grayscale" : "bg-white border-brand-beige shadow-sm hover:shadow-md"
                  )}>
                    <button 
                      onClick={() => onToggleItem(item.id)}
                      className="flex items-center gap-4 flex-1"
                    >
                      {item.completed ? (
                        <CheckCircle2 className="h-6 w-6 text-brand-terracotta" />
                      ) : (
                        <Circle className="h-6 w-6 text-brand-brown/10" />
                      )}
                      <span className={cn(
                        "font-bold text-brand-brown",
                        item.completed && "line-through opacity-60"
                      )}>
                        {item.name}
                      </span>
                    </button>
                    <button 
                      onClick={() => onRemoveItem(item.id)} 
                      className="p-2 text-brand-brown/20 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
    </div>
  );
};
