import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "whatsapp" | "royal" | "glass";
type ButtonSize = "xl" | "lg" | "default";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  whatsapp:
    "bg-mint text-navy hover:bg-mint/90 shadow-glow focus-visible:ring-mint",
  royal:
    "bg-royal-gradient text-primary-foreground hover:opacity-95 shadow-card focus-visible:ring-royal",
  glass:
    "border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground backdrop-blur hover:border-mint hover:bg-primary-foreground/15 focus-visible:ring-mint",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "h-10 rounded-full px-5 text-sm gap-2 [&>svg]:size-4",
  lg: "h-12 rounded-full px-6 text-base gap-2.5 [&>svg]:size-5",
  xl: "h-14 rounded-full px-7 text-base gap-2.5 [&>svg]:size-5",
};

export function Button({
  asChild = false,
  variant = "whatsapp",
  size = "default",
  className = "",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const classes = [
    "inline-flex items-center justify-center font-display font-bold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <Comp className={classes} {...props} />;
}
