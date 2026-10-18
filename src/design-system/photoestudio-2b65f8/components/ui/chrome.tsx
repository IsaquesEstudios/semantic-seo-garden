import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/photoestudio-2b65f8/lib/utils";
import { Wordmark } from "./typography";

export interface NavItem {
  label: string;
  href: string;
}

export const navBarVariants = cva("flex items-center justify-between gap-gutter px-gutter py-3 text-label uppercase font-medium tracking-[0.08em]", {
  variants: {
    tone: { paper: "bg-background text-foreground", transparent: "bg-transparent text-current", night: "bg-night text-night-foreground" },
  },
  defaultVariants: { tone: "paper" },
});

export interface NavBarProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof navBarVariants> {
  items: NavItem[];
  /** Secondary links on the right (e.g. socials). */
  aside?: NavItem[];
  currentHref?: string;
}

export const NavBar = React.forwardRef<HTMLElement, NavBarProps>(
  ({ className, tone, items, aside, currentHref, ...props }, ref) => (
    <nav ref={ref} aria-label="Primary" className={cn(navBarVariants({ tone }), className)} {...props}>
      <ul className="flex flex-wrap gap-6">
        {items.map((i) => (
          <li key={i.href}>
            <a href={i.href} aria-current={i.href === currentHref ? "page" : undefined} className="hover:underline underline-offset-4 aria-[current=page]:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
      {aside && (
        <ul className="flex gap-6">
          {aside.map((i) => (
            <li key={i.href}><a href={i.href} className="hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{i.label}</a></li>
          ))}
        </ul>
      )}
    </nav>
  ),
);
NavBar.displayName = "NavBar";

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  name: string;
  items?: NavItem[];
  meta?: React.ReactNode;
}

/** Night footer with link row and giant wordmark. */
export const Footer = React.forwardRef<HTMLElement, FooterProps>(({ className, name, items = [], meta, ...props }, ref) => (
  <footer ref={ref} className={cn("overflow-hidden bg-night px-gutter pt-6 text-night-foreground", className)} {...props}>
    <div className="flex flex-wrap items-center justify-between gap-4 text-label uppercase tracking-[0.08em]">
      <span>{meta}</span>
      <ul className="flex gap-6">
        {items.map((i) => <li key={i.href}><a className="hover:underline underline-offset-4" href={i.href}>{i.label}</a></li>)}
      </ul>
    </div>
    <Wordmark className="mt-24 -mb-[0.12em]">{name}</Wordmark>
  </footer>
));
Footer.displayName = "Footer";
