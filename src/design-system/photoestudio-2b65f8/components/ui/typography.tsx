import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/photoestudio-2b65f8/lib/utils";

export const labelVariants = cva("inline-flex items-center gap-2 text-label uppercase font-medium", {
  variants: {
    tone: { default: "text-foreground", muted: "text-muted-foreground" },
    dot: { true: "before:size-1.5 before:bg-current before:content-['']", false: "" },
  },
  defaultVariants: { tone: "muted", dot: false },
});

export interface LabelProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof labelVariants> {}

/** Micro uppercase label used for section indices, captions and metadata. */
export const Label = React.forwardRef<HTMLSpanElement, LabelProps>(({ className, tone, dot, ...props }, ref) => (
  <span ref={ref} className={cn(labelVariants({ tone, dot }), className)} {...props} />
));
Label.displayName = "Label";

export const headingVariants = cva("font-medium text-foreground", {
  variants: {
    size: { display: "text-display", h1: "text-h1", h2: "text-h2", h3: "text-h3" },
  },
  defaultVariants: { size: "h2" },
});

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, size, as: Tag = "h2", ...props }, ref) => (
    <Tag ref={ref} className={cn(headingVariants({ size }), className)} {...props} />
  ),
);
Heading.displayName = "Heading";

export interface WordmarkProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "p" | "div";
}

/** Giant edge-to-edge display name, as in the studio header and footer. */
export const Wordmark = React.forwardRef<HTMLHeadingElement, WordmarkProps>(
  ({ className, as: Tag = "p", ...props }, ref) => (
    <Tag ref={ref} className={cn("text-display font-medium whitespace-nowrap", className)} {...props} />
  ),
);
Wordmark.displayName = "Wordmark";

export interface HighlightProps extends React.HTMLAttributes<HTMLSpanElement> {}

/** Inverted text block — the system's only form of emphasis. */
export const Highlight = React.forwardRef<HTMLSpanElement, HighlightProps>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn("bg-foreground px-1 text-background box-decoration-clone", className)} {...props} />
));
Highlight.displayName = "Highlight";

export const textLinkVariants = cva(
  "underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "text-foreground underline hover:text-muted-foreground",
        subtle: "text-muted-foreground hover:text-foreground hover:underline",
        nav: "text-label uppercase font-medium tracking-[0.08em] hover:underline",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, VariantProps<typeof textLinkVariants> {}

export const TextLink = React.forwardRef<HTMLAnchorElement, TextLinkProps>(({ className, variant, ...props }, ref) => (
  <a ref={ref} className={cn(textLinkVariants({ variant }), className)} {...props} />
));
TextLink.displayName = "TextLink";
