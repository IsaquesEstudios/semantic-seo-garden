import { Figure } from "@/design-system/photoestudio-2b65f8";
import type { ImgHTMLAttributes } from "react";

type StudioFigureProps = Pick<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "width" | "height" | "loading" | "decoding" | "fetchPriority"> & {
  ratio?: "portrait" | "landscape" | "square";
};

/** Compose the library's photography frame while retaining existing image hints. */
export function StudioFigure({ src, alt, ratio, ...hints }: StudioFigureProps) {
  if (!src) return null;
  return <Figure src={src} alt={alt ?? ""} ratio={ratio} ref={(figure) => {
    const image = figure?.querySelector("img");
    if (!image) return;
    for (const [name, value] of Object.entries(hints)) {
      if (value !== undefined) image.setAttribute(name.toLowerCase(), String(value));
    }
  }} />;
}