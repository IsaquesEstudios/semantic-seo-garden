import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/photoestudio-2b65f8/lib/utils";
import { Heading, Label } from "./typography";

export const sectionVariants = cva("px-gutter py-section", {
  variants: {
    surface: { paper: "bg-background text-foreground", night: "bg-night text-night-foreground" },
  },
  defaultVariants: { surface: "paper" },
});

export interface SectionProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof sectionVariants> {}

export const Section = React.forwardRef<HTMLElement, SectionProps>(({ className, surface, ...props }, ref) => (
  <section ref={ref} className={cn(sectionVariants({ surface }), className)} {...props} />
));
Section.displayName = "Section";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("mx-auto w-full max-w-screen-2xl", className)} {...props} />
));
Container.displayName = "Container";

export const dividerVariants = cva("border-0 border-t", {
  variants: { tone: { default: "border-border", strong: "border-foreground" } },
  defaultVariants: { tone: "default" },
});

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement>, VariantProps<typeof dividerVariants> {}

export const Divider = React.forwardRef<HTMLHRElement, DividerProps>(({ className, tone, ...props }, ref) => (
  <hr ref={ref} className={cn(dividerVariants({ tone }), className)} {...props} />
));
Divider.displayName = "Divider";

export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Small uppercase index label in the left column. */
  label: React.ReactNode;
  title: React.ReactNode;
  aside?: React.ReactNode;
}

/** Hairline rule, small label on the left, title on a 12-col grid. */
export const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ className, label, title, aside, ...props }, ref) => (
    <div ref={ref} className={cn("grid grid-cols-12 gap-gutter border-t border-current/20 pt-3", className)} {...props}>
      <Label tone="muted" className="col-span-12 md:col-span-2 text-current/60">{label}</Label>
      <Heading size="h3" className="col-span-12 md:col-span-7 text-current">{title}</Heading>
      {aside && <div className="col-span-12 md:col-span-3 text-small text-current/70">{aside}</div>}
    </div>
  ),
);
SectionHeader.displayName = "SectionHeader";
