import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { forwardRef, type ButtonHTMLAttributes } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ripple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-vintage focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-rosa-vintage text-white shadow-soft hover:bg-rosa-empolvado hover:shadow-medium hover:-translate-y-0.5",
        secondary:
          "bg-blanco-puro text-rosa-vintage border border-rosa-pastel shadow-soft hover:bg-rosa-pastel hover:-translate-y-0.5",
        outline:
          "border-2 border-rosa-vintage text-rosa-vintage bg-transparent hover:bg-rosa-pastel hover:-translate-y-0.5",
        ghost:
          "text-rosa-vintage hover:bg-rosa-pastel",
        gold:
          "bg-dorado-suave text-white shadow-soft hover:brightness-110 hover:-translate-y-0.5",
        champagne:
          "bg-champagne text-rosa-vintage shadow-soft hover:brightness-105 hover:-translate-y-0.5",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
        xl: "px-10 py-5 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asLink?: boolean;
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asLink, href, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));

    if (asLink && href) {
      const { children, ...rest } = props;
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button
        className={classes}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
