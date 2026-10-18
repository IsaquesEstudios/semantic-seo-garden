import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/photoestudio-2b65f8/lib/utils";

export const figureVariants = cva("group flex flex-col gap-2", {
  variants: {
    ratio: { portrait: "[&_img]:aspect-[4/5]", landscape: "[&_img]:aspect-[16/10]", square: "[&_img]:aspect-square" },
  },
  defaultVariants: { ratio: "portrait" },
});

export interface FigureProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof figureVariants> {
  src: string;
  alt: string;
  title?: string;
  meta?: string;
  index?: string;
}

/** Image with a hairline caption row: title, meta and index number. */
export const Figure = React.forwardRef<HTMLElement, FigureProps>(
  ({ className, ratio, src, alt, title, meta, index, ...props }, ref) => (
    <figure ref={ref} className={cn(figureVariants({ ratio }), className)} {...props}>
      <div className="overflow-hidden bg-muted">
        <img src={src} alt={alt} className="w-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.02]" />
      </div>
      {(title || index) && (
        <figcaption className="flex items-start justify-between gap-4 text-small">
          <span>
            <span className="block font-medium">{title}</span>
            {meta && <span className="block text-label uppercase text-muted-foreground">{meta}</span>}
          </span>
          {index && <span className="text-label text-muted-foreground">{index}</span>}
        </figcaption>
      )}
    </figure>
  ),
);
Figure.displayName = "Figure";

export interface ServiceListItem {
  label: string;
  href?: string;
}

export interface ServiceListProps extends React.HTMLAttributes<HTMLUListElement> {
  items: ServiceListItem[];
  /** Label of the item rendered inverted (highlighted). */
  activeLabel?: string;
}

/** Large stacked list of disciplines; hover or active item inverts. */
export const ServiceList = React.forwardRef<HTMLUListElement, ServiceListProps>(
  ({ className, items, activeLabel, ...props }, ref) => (
    <ul ref={ref} className={cn("flex flex-col", className)} {...props}>
      {items.map((item) => {
        const active = item.label === activeLabel;
        const cls = cn(
          "inline-block px-1 text-h2 font-medium transition-colors focus-visible:outline-none focus-visible:bg-foreground focus-visible:text-background hover:bg-foreground hover:text-background",
          active && "bg-foreground text-background",
        );
        return (
          <li key={item.label}>
            {item.href ? <a href={item.href} className={cls} aria-current={active || undefined}>{item.label}</a> : <span className={cls}>{item.label}</span>}
          </li>
        );
      })}
    </ul>
  ),
);
ServiceList.displayName = "ServiceList";

export const badgeVariants = cva("inline-flex items-center px-2 py-0.5 text-label uppercase font-medium tracking-[0.08em]", {
  variants: {
    variant: {
      solid: "bg-foreground text-background",
      outline: "border border-foreground text-foreground",
      muted: "bg-muted text-muted-foreground",
    },
  },
  defaultVariants: { variant: "outline" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({ className, variant, ...props }, ref) => (
  <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
));
Badge.displayName = "Badge";
