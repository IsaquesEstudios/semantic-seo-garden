import * as React from "react";
import { cn } from "@/design-system/cozy-code-library-c3e513/lib/utils";

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visible label text. */
  label: React.ReactNode;
  /** id of the control inside; wires the <label>. */
  htmlFor: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
}

/** Label + control + hint/error. Pass the control as children with a matching id. */
export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ className, label, htmlFor, hint, error, children, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-2", className)} {...props}>
      <label htmlFor={htmlFor} className="font-sans text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm text-destructive">{error}</p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="text-sm text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  ),
);
Field.displayName = "Field";
