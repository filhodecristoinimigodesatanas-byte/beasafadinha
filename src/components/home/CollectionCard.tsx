import { Link } from "@tanstack/react-router";
import { useState } from "react";

import type { Collection } from "@/lib/site";

import { cn } from "@/lib/utils";

type CollectionCardProps = {
  collection: Collection;
  className?: string;
};

export function CollectionCard({ collection, className }: CollectionCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showPhoto = collection.image.length > 0 && !imageFailed;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden border border-border/70 bg-card",
        "transition-all duration-500 hover:border-primary/50",
        className,
      )}
    >
      <div
        className="relative aspect-[4/5] overflow-hidden"
        style={showPhoto ? undefined : { backgroundImage: collection.tone }}
      >
        {showPhoto ? (
          <img
            src={collection.image}
            alt={`Prévia da coleção ${collection.title}`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-full object-cover opacity-85 transition-all duration-[1200ms] ease-out group-hover:scale-[1.06] group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <>
            <span
              aria-hidden="true"
              className="text-display absolute -bottom-8 -right-2 select-none text-[11rem] leading-none text-white/8 transition-all duration-[1200ms] ease-out group-hover:scale-110 motion-reduce:transition-none"
            >
              {collection.title.charAt(0)}
            </span>
            <span
              aria-hidden="true"
              className="grain absolute inset-0 opacity-[0.16] mix-blend-overlay"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,oklch(0.98_0.01_60/0.14)_0%,transparent_58%)]"
            />
          </>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,oklch(0.11_0.014_16/0.9)_100%)]"
        />
        <p className="eyebrow absolute bottom-4 left-5 text-muted-foreground">
          {collection.photos} fotos
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-display text-2xl">{collection.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {collection.description}
        </p>
        <Link
          to="/contato"
          search={{ colecao: collection.title }}
          className="mt-6 inline-flex w-fit items-center gap-2 border-b border-primary/40 pb-1 text-xs font-medium tracking-[0.18em] text-primary uppercase transition-all duration-300 hover:border-primary hover:gap-3"
        >
          Desbloquear agora
        </Link>
      </div>
    </article>
  );
}
