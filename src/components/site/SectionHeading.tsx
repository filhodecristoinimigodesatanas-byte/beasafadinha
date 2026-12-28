import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h2 className="text-display mt-4 text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
      <div
        aria-hidden="true"
        className={cn("hairline mt-7 h-px w-28", align === "center" && "mx-auto")}
      />
    </Reveal>
  );
}
