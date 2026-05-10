import * as React from "react";
import { Search, Heart, User, Calendar, ShoppingCart, Utensils } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navbar = ({ activeTab, onTabChange }: NavbarProps) => {
  const tabs = [
    { id: "home", label: "Cook", icon: Utensils },
    { id: "planner", label: "Plan", icon: Calendar },
    { id: "list", label: "Shop", icon: ShoppingCart },
    { id: "favorites", label: "Saved", icon: Heart },
    { id: "profile", label: "User", icon: User },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md" aria-label="Main Navigation">
      <div className="glass-morphism rounded-full px-4 py-3 flex items-center justify-between shadow-xl border border-white/40" role="tablist">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tab.id}-panel`}
              aria-label={tab.label}
              className={cn(
                "relative flex flex-col items-center justify-center px-4 py-1 rounded-full transition-all duration-300",
                isActive ? "text-brand-terracotta" : "text-brand-brown hover:text-brand-terracotta"
              )}
            >
              <Icon className={cn("h-5 w-5 mb-0.5 transition-transform duration-300", isActive && "scale-110")} />
              <span className="text-[10px] font-black uppercase tracking-wider">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 h-1 w-1 rounded-full bg-brand-terracotta"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
