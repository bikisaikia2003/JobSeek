//Button.tsx

import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  // Different button styles
  variant?: "primary" | "secondary" | "outline";

  // Different button sizes
  size?: "sm" | "md" | "lg";
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  // Base styles applied to every button
  const baseStyle =
    "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed";

  // Style based on button type
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",

    secondary: "bg-emerald-600 text-white hover:bg-emerald-700",

    outline: "border border-gray-300 bg-white text-gray-900 hover:bg-gray-100",
  };

  // Button sizes
  const sizes = {
    sm: "h-9 px-4 text-sm",

    md: "h-11 px-6 text-sm",

    lg: "h-12 px-8 text-base",
  };

  return (
    <button
      className={clsx(baseStyle, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
