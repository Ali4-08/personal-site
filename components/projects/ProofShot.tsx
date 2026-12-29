// components/projects/ProofShot.tsx

import Image from "next/image";

type ProofShotProps = {
  src: string;
  alt: string;
};

export function ProofShot({ src, alt }: ProofShotProps) {
  return (
    <figure className="overflow-hidden rounded-md border border-border">
      <div className="relative aspect-video">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
          loading="eager"
        />
      </div>
      <figcaption className="border-t border-border bg-surface px-3 py-2 text-xs text-muted">
        اسکرین‌ شات واقعی — حالت ناشناس، بدون VPN
      </figcaption>
    </figure>
  );
}