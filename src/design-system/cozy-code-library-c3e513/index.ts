// Side-effect import: consumers pulling the barrel also receive the token
// stylesheet and base styles, no extra wiring on their side.
import "./styles.css";
export { Button, buttonVariants, type ButtonProps } from "./components/ui/button";
export { Tag, tagVariants, type TagProps } from "./components/ui/tag";
export { IndexLabel, indexLabelVariants, type IndexLabelProps } from "./components/ui/index-label";
export { Heading, Highlight, headingVariants, type HeadingProps, type HighlightProps } from "./components/ui/heading";
export { Panel, panelVariants, type PanelProps } from "./components/ui/panel";
export { Input, Textarea, inputVariants, type InputProps, type TextareaProps } from "./components/ui/input";
export { Field, type FieldProps } from "./components/ui/field";
export { MediaFrame, mediaFrameVariants, type MediaFrameProps } from "./components/ui/media-frame";
export {
  Stat,
  statVariants,
  BarChart,
  Quote,
  ImagePlaceholder,
  type StatProps,
  type BarChartProps,
  type BarChartDatum,
  type QuoteProps,
  type ImagePlaceholderProps,
} from "./components/ui/data";
export { cn } from "./lib/utils";
