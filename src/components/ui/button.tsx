import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beryl-green/30 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-white text-beryl-text border border-beryl-border shadow-soft hover:bg-beryl-gold hover:text-white hover:border-beryl-gold hover:shadow-lift",
        primary:
          "bg-beryl-green text-white shadow-soft hover:bg-beryl-green-dark hover:shadow-lift",
        gold: "bg-beryl-gold text-white shadow-soft hover:bg-beryl-gold-dark hover:shadow-lift",
        outline:
          "border border-beryl-border bg-transparent text-beryl-text hover:bg-white hover:border-beryl-gold hover:text-beryl-gold",
        ghost: "text-beryl-text hover:bg-beryl-section hover:text-beryl-green",
        link: "text-beryl-green underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
