import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type CommonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const base =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors";
const variants = {
  primary: "bg-accent text-accent-foreground hover:opacity-90",
  secondary:
    "border border-border text-foreground hover:bg-surface",
};

function classes(variant: CommonProps["variant"], className?: string) {
  return [base, variants[variant ?? "primary"], className].filter(Boolean).join(" ");
}

type LinkButtonProps = CommonProps & ComponentProps<typeof Link>;
type NativeButtonProps = CommonProps & ComponentProps<"button">;

export function ButtonLink({ children, variant, className, ...props }: LinkButtonProps) {
  return (
    <Link {...props} className={classes(variant, className)}>
      {children}
    </Link>
  );
}

export function Button({ children, variant, className, ...props }: NativeButtonProps) {
  return (
    <button {...props} className={classes(variant, className)}>
      {children}
    </button>
  );
}
