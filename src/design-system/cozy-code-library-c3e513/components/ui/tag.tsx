import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/cozy-code-library-c3e513/lib/utils";

export const tagVariants = cva("inline-flex items-center gap-1 font-sans uppercase tracking-wide", {
  variants: {
    variant: {
      bracket: "text-foreground before:content-['[_'] after:content-['_]']",
      solid: "rounded-sm bg-primary px-2 py-0.5 font-semibold text-primary-foreground",
      dark: "rounded-sm bg-secondary px-2 py-0.5 font-semibold text-secondary-foreground",
      outline: "rounded-sm border border-border px-2 py-0.5 text-muted-foreground",
    },
    size: { sm: "text-xs", md: "text-sm", lg: "text-lg" },
  },
  defaultVariants: { variant: "bracket", size: "md" },
});

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof tagVariants> {}

/** Short service/feature tag, e.g. "[ CAPTAÇÃO 4K ]". */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(({ className, variant, size, ...props }, ref) => (
  <span ref={ref} className={cn(tagVariants({ variant, size }), className)} {...props} />
));
Tag.displayName = "Tag";
