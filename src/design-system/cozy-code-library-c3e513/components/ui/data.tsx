import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/cozy-code-library-c3e513/lib/utils";

/* ---------- Stat ---------- */
export const statVariants = cva("flex flex-col", {
  variants: {
    size: { sm: "[&>dd]:text-2xl", md: "[&>dd]:text-4xl", lg: "[&>dd]:text-6xl" },
    tone: { default: "[&>dd]:text-foreground", solar: "[&>dd]:text-solar" },
  },
  defaultVariants: { size: "md", tone: "default" },
});

export interface StatProps extends React.HTMLAttributes<HTMLDListElement>, VariantProps<typeof statVariants> {
  value: React.ReactNode;
  label: React.ReactNode;
}

/** Big metric + caption, e.g. "+340% ALCANCE". */
export const Stat = React.forwardRef<HTMLDListElement, StatProps>(({ className, size, tone, value, label, ...props }, ref) => (
  <dl ref={ref} className={cn(statVariants({ size, tone }), className)} {...props}>
    <dd className="order-1 font-display font-black leading-none tracking-tight">{value}</dd>
    <dt className="order-2 mt-1 font-sans text-sm text-muted-foreground">{label}</dt>
  </dl>
));
Stat.displayName = "Stat";

/* ---------- BarChart ---------- */
export interface BarChartDatum {
  label: string;
  value: number;
}

export interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: BarChartDatum[];
  /** Index of the highlighted bar; defaults to the last one. */
  highlight?: number;
  /** Chart height in rem units of the spacing scale (Tailwind h-*). */
  height?: "sm" | "md" | "lg";
}

const heights = { sm: "h-24", md: "h-40", lg: "h-60" } as const;

/** Minimal growth chart: neutral bars, one Amarelo Solar bar. */
export const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  ({ className, data, highlight, height = "md", ...props }, ref) => {
    const max = Math.max(...data.map((d) => d.value), 1);
    const hi = highlight ?? data.length - 1;
    return (
      <div
        ref={ref}
        role="img"
        aria-label={data.map((d) => `${d.label}: ${d.value}`).join(", ")}
        className={cn("flex items-end gap-3 border-b border-l border-border px-2", heights[height], className)}
        {...props}
      >
        {data.map((d, i) => (
          <div
            key={d.label}
            title={`${d.label}: ${d.value}`}
            className={cn("flex-1", i === hi ? "bg-solar" : "bg-hairline")}
            style={{ height: `${(d.value / max) * 100}%` }}
          />
        ))}
      </div>
    );
  },
);
BarChart.displayName = "BarChart";

/* ---------- Quote ---------- */
export interface QuoteProps extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
  author?: React.ReactNode;
  role?: string;
}

/** Testimonial with oversized yellow quote mark. */
export const Quote = React.forwardRef<HTMLQuoteElement, QuoteProps>(({ className, author, role, children, ...props }, ref) => (
  <figure className={cn("flex flex-col gap-4", className)}>
    <span aria-hidden className="font-display text-9xl font-black leading-[0.6] text-solar">“</span>
    <blockquote ref={ref} className="font-sans text-2xl font-medium leading-snug text-foreground" {...props}>
      {children}
    </blockquote>
    {author && (
      <figcaption className="font-sans text-sm font-medium text-muted-foreground">
        {author}
        {role && <span> // {role}</span>}
      </figcaption>
    )}
  </figure>
));
Quote.displayName = "Quote";

/* ---------- ImagePlaceholder ---------- */
export interface ImagePlaceholderProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: "video" | "square" | "portrait";
}

const ratios = { video: "aspect-video", square: "aspect-square", portrait: "aspect-[4/5]" } as const;

/** Crossed-box frame marking where media will go. */
export const ImagePlaceholder = React.forwardRef<HTMLDivElement, ImagePlaceholderProps>(
  ({ className, ratio = "square", children, ...props }, ref) => (
    <div ref={ref} role="img" aria-label="Imagem a definir" className={cn("relative border border-hairline", ratios[ratio], className)} {...props}>
      <svg className="absolute inset-0 size-full text-hairline" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      </svg>
      {children && <div className="relative flex size-full items-center justify-center font-sans text-xs text-muted-foreground">{children}</div>}
    </div>
  ),
);
ImagePlaceholder.displayName = "ImagePlaceholder";
