import * as React from "react";
import { cn } from "../lib/utils";

export const Badge = ({ children, className, variant = "default" }: { children: React.ReactNode, className?: string, variant?: "default" | "outline" }) => {
  const variants = {
    default: "bg-brand-apricot/10 text-brand-apricot",
    outline: "border border-brand-terracotta/30 text-brand-terracotta",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};
