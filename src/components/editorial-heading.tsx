import type { HTMLAttributes } from "react";

type EditorialHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3";
  size?: "h1" | "h2" | "h3";
};

/** Editorial display wrapper; keeps semantic levels independent from visual size. */
export function EditorialHeading({ as: Tag = "h2", size = "h2", className = "", ...props }: EditorialHeadingProps) {
  return <Tag className={`editorial-heading text-${size} ${className}`} {...props} />;
}