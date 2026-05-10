import * as React from "react";
import { motion, HTMLMotionProps } from "motion/react";
import { cn } from "../lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, ...props }, ref) => {
    const variants = {
      primary: "bg-brand-terracotta text-white hover:bg-red-700 pill-shadow",
      secondary: "bg-brand-apricot text-white hover:bg-orange-600",
      outline: "border-2 border-brand-beige text-brand-brown hover:bg-brand-beige/20",
      ghost: "text-brand-brown hover:bg-brand-beige/50",
      danger: "bg-brand-terracotta text-white hover:opacity-90",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-6 py-2.5",
      lg: "px-8 py-3.5 text-lg",
    };

    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        ref={ref}
        disabled={isLoading}
        className={cn(
          "relative inline-flex items-center justify-center rounded-2xl font-semibold transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span>Generating...</span>
          </div>
        ) : (
          props.children
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
