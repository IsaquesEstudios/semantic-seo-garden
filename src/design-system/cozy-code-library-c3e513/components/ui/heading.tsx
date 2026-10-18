import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/cozy-code-library-c3e513/lib/utils";

export const headingVariants = cva("font-display font-extrabold uppercase leading-none tracking-tight text-foreground", {
  variants: {
    size: {
      display: "text-6xl font-black md:text-8xl",
      h1: "text-5xl md:text-7xl",
      h2: "text-4xl md:text-5xl",
      h3: "text-3xl",
      h4: "text-2xl",
      h5: "text-xl",
      h6: "text-base tracking-wide",
    },
  },
  defaultVariants: { size: "h1" },
});

type Level = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
  /** Semantic level; independent from visual size. */
  as?: Level;
}

/** Heavy uppercase headline. Combine with <Highlight> for the yellow word. */
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, size, as = "h2", ...props }, ref) => {
    const Comp = as;
    return <Comp ref={ref} className={cn(headingVariants({ size }), className)} {...props} />;
  },
);
Heading.displayName = "Heading";

export interface HighlightProps extends React.HTMLAttributes<HTMLSpanElement> {}

/** Amarelo Solar emphasis inside a Heading — one word per headline. */
export const Highlight = React.forwardRef<HTMLSpanElement, HighlightProps>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn("text-solar", className)} {...props} />
));
Highlight.displayName = "Highlight";
