import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/design-system/cozy-code-library-c3e513/lib/utils";

export const mediaFrameVariants = cva("relative overflow-hidden bg-carbon", {
  variants: {
    ratio: { video: "aspect-video", square: "aspect-square", portrait: "aspect-[4/5]", wide: "aspect-[21/9]" },
  },
  defaultVariants: { ratio: "video" },
});

export interface MediaFrameProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof mediaFrameVariants> {
  /** Bottom-left overlay, e.g. "4K RAW". Shown after a REC dot. */
  recLabel?: string;
  /** Bottom-right overlay, e.g. "LOC: SP". */
  location?: string;
  /** Show the recording dot (top-right). */
  recording?: boolean;
}

const corner = "pointer-events-none absolute size-8 border-solar";

/** Camera-viewfinder frame for photo/video. Pass <img>/<video> as children. */
export const MediaFrame = React.forwardRef<HTMLDivElement, MediaFrameProps>(
  ({ className, ratio, recLabel, location, recording = true, children, ...props }, ref) => (
    <div ref={ref} className={cn(mediaFrameVariants({ ratio }), className)} {...props}>
      <div className="absolute inset-0 [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover">
        {children}
      </div>
      <span className={cn(corner, "left-4 top-4 border-l-2 border-t-2")} />
      <span className={cn(corner, "right-4 top-4 border-r-2 border-t-2")} />
      <span className={cn(corner, "bottom-4 left-4 border-b-2 border-l-2")} />
      <span className={cn(corner, "bottom-4 right-4 border-b-2 border-r-2")} />
      <span aria-hidden className="absolute left-7 top-6 font-mono text-lg text-solar">+</span>
      {recording && <span aria-hidden className="absolute right-8 top-7 size-3 animate-pulse rounded-full bg-rec" />}
      {recLabel && (
        <span className="absolute bottom-6 left-8 flex items-center gap-2 font-sans text-sm font-semibold uppercase text-solar">
          REC <span className="size-2 rounded-full bg-solar" aria-hidden /> {recLabel}
        </span>
      )}
      {location && (
        <span className="absolute bottom-6 right-8 font-sans text-sm font-semibold uppercase text-solar">{location}</span>
      )}
    </div>
  ),
);
MediaFrame.displayName = "MediaFrame";
