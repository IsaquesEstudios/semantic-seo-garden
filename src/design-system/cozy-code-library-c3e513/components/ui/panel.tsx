import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/cozy-code-library-c3e513/lib/utils";

export const panelVariants = cva("border p-6 md:p-8", {
  variants: {
    variant: {
      default: "border-border bg-card text-card-foreground",
      dark: "border-carbon bg-carbon text-offwhite",
      solar: "border-solar bg-solar text-black",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface PanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title">, VariantProps<typeof panelVariants> {
  /** Bold caption, e.g. "CORES". */
  title?: React.ReactNode;
  /** Secondary caption in parentheses, e.g. "PALETTE". */
  subtitle?: React.ReactNode;
}

/** Hairline-framed section, as on the brand board. */
export const Panel = React.forwardRef<HTMLElement, PanelProps>(
  ({ className, variant, title, subtitle, children, ...props }, ref) => (
    <section ref={ref} className={cn(panelVariants({ variant }), className)} {...props}>
      {(title || subtitle) && (
        <header className="mb-6 font-sans text-sm">
          {title && <strong className="font-bold">{title}</strong>}
          {subtitle && <span className="ml-1 opacity-70">({subtitle})</span>}
        </header>
      )}
      {children}
    </section>
  ),
);
Panel.displayName = "Panel";
