import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/cozy-code-library-c3e513/lib/utils";

export const indexLabelVariants = cva("inline-flex items-center gap-2 font-mono font-medium uppercase tracking-wide", {
  variants: {
    tone: { default: "text-foreground", muted: "text-muted-foreground", solar: "text-solar" },
    size: { sm: "text-xs", md: "text-sm", lg: "text-base" },
  },
  defaultVariants: { tone: "default", size: "md" },
});

export interface IndexLabelProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof indexLabelVariants> {
  /** Leading index, e.g. "01". Rendered as "01 // children". */
  index?: string;
}

/** Monospace editorial label: "01 // SÃO PAULO". */
export const IndexLabel = React.forwardRef<HTMLSpanElement, IndexLabelProps>(
  ({ className, tone, size, index, children, ...props }, ref) => (
    <span ref={ref} className={cn(indexLabelVariants({ tone, size }), className)} {...props}>
      {index && (
        <>
          <span>{index}</span>
          <span aria-hidden className="opacity-60">//</span>
        </>
      )}
      <span>{children}</span>
    </span>
  ),
);
IndexLabel.displayName = "IndexLabel";
