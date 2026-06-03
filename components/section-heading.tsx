import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h2 className="heading-balance mt-4 font-display text-3xl leading-tight text-current md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-current/70 md:text-lg">{description}</p> : null}
    </div>
  );
}
