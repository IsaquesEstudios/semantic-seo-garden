import { StudioFigure } from "@/components/studio-figure";
import { EditorialHeading } from "@/components/editorial-heading";
import { Container, Label } from "@/design-system/photoestudio-2b65f8";

interface EditorialCoverProps {
  id: string;
  title: string;
  label: string;
  images: [{ src: string; alt: string }, { src: string; alt: string }];
}

export function EditorialCover({ id, title, label, images }: EditorialCoverProps) {
  return (
    <section aria-labelledby={id} className="editorial-page-cover">
      <div className="editorial-cover-grid">
        {images.map((image, index) => (
          <StudioFigure key={image.src} ratio="landscape" src={image.src} alt={image.alt}
            width={1280} height={960} loading="eager" fetchPriority={index === 0 ? "high" : undefined} decoding="async" />
        ))}
        <div className="editorial-cover-caption border-b border-border">
          <Container>
            <Label tone="default">{label}</Label>
            <EditorialHeading as="h1" size="h1" id={id} className="mt-gutter">{title}</EditorialHeading>
          </Container>
        </div>
      </div>
    </section>
  );
}