import type { HTMLAttributes } from "react";
import { Heading } from "@/design-system/photoestudio-2b65f8";

type EditorialHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3";
  size?: "h1" | "h2" | "h3";
};

/** Editorial display wrapper; keeps semantic levels independent from visual size. */
export function EditorialHeading({ as = "h2", size = "h2", className = "", ...props }: EditorialHeadingProps) {
  return <Heading as={as} size={size} className={`editorial-heading ${className}`} {...props} />;
}