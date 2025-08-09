import React from "react";
import { cn } from "../../lib/utils";

export const Button = ({
  children,
  className,
  variant = "default",
  size = "default",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantStyles = {
    default:
      "bg-green-600 text-white shadow-sm hover:bg-green-700 focus:ring-green-600",

    destructive:
      "bg-destructive text-destructive-foreground shadow-sm hover:shadow-md hover:bg-destructive/90 focus:ring-destructive",
    outline:
      "border border-input bg-background hover:bg-accent hover:text-accent-foreground focus:ring-accent",
    secondary:
      "bg-secondary text-secondary-foreground shadow-sm hover:shadow-md hover:bg-secondary/80 focus:ring-secondary",
    ghost: "hover:bg-accent hover:text-accent-foreground focus:ring-accent",
    link: "text-primary underline-offset-4 hover:underline focus:ring-primary",
    gradient:
      "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-sm hover:shadow-md hover:from-primary/90 hover:to-primary/70 focus:ring-primary",
    subtle:
      "bg-accent text-accent-foreground hover:bg-accent/80 focus:ring-accent",
  };

  const sizeStyles = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
