import Image from "next/image";
import type { CSSProperties } from "react";
import credits from "@/data/foundationCredits.json";

export function Photo({ name, label, priority = false, expandable = false, focus }: { name: string; label: string; priority?: boolean; expandable?: boolean; focus?: string }) {
  const credit = credits[name as keyof typeof credits];
  if (!credit) return null;
  return (
    <figure className="cf-photo">
      <div className="cf-photo-frame" data-focused={Boolean(focus)} style={focus ? { "--photo-focus": focus } as CSSProperties : undefined}>
        <Image alt={label} src={`/foundations/${name}.webp`} fill priority={priority}
          sizes="(max-width: 48rem) 92vw, 48vw" />
      </div>
      <figcaption>
        <a href={credit.source} target="_blank" rel="noreferrer">{credit.artist} · Wikimedia Commons</a>
        {" · "}
        {credit.licenseUrl ? <a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a> : credit.license}
        {expandable && <>{" · "}<a href={`/foundations/${name}.webp`} target="_blank" rel="noreferrer">Open larger image ↗</a></>}
      </figcaption>
    </figure>
  );
}
