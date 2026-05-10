import * as React from "react";
import { motion, HTMLMotionProps } from "motion/react";
import { cn } from "../lib/utils";

interface CardProps extends HTMLMotionProps<"div"> {
  hoverEffect?: boolean;
}

export const Card = ({ children, className, hoverEffect = true, ...props }: CardProps) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" } : {}}
      className={cn(
        "rounded-[2rem] bg-white border border-brand-beige p-6 shadow-sm transition-all duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
