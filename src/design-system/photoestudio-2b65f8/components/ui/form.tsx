import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/photoestudio-2b65f8/lib/utils";

export const inputVariants = cva(
  "w-full bg-transparent text-body text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none disabled:opacity-40 aria-[invalid=true]:border-destructive",
  {
    variants: {
      variant: {
        underline: "border-0 border-b border-input px-0 py-2 focus-visible:border-foreground",
        boxed: "border border-input px-3 py-2 focus-visible:border-foreground focus-visible:ring-1 focus-visible:ring-ring",
      },
    },
    defaultVariants: { variant: "underline" },
  },
);

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, VariantProps<typeof inputVariants> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, variant, ...props }, ref) => (
  <input ref={ref} className={cn(inputVariants({ variant }), "h-10", className)} {...props} />
));
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement>, VariantProps<typeof inputVariants> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, variant, ...props }, ref) => (
  <textarea ref={ref} className={cn(inputVariants({ variant }), "min-h-28 resize-y", className)} {...props} />
));
Textarea.displayName = "Textarea";

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
}

/** Wires a visible label (and hint / error) to a control. */
export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ className, label, htmlFor, hint, error, children, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5", className)} {...props}>
      <label htmlFor={htmlFor} className="text-label uppercase font-medium tracking-[0.08em] text-muted-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-small text-destructive">{error}</p>
      ) : hint ? (
        <p className="text-small text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  ),
);
Field.displayName = "Field";
