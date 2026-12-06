import Image from "next/image";
import type { CSSProperties } from "react";
import credits from "@/data/foundationCredits.json";

type Marker = { point?: [number, number]; ratio: string };

export function Photo({ name, label, priority = false, expandable = false, focus, marker }: {
  name: string; label: string; priority?: boolean; expandable?: boolean; focus?: string; marker?: Marker;
}) {
  const credit = credits[name as keyof typeof credits];
  if (!credit) return null;
  const style = { ...(focus ? { "--photo-focus": focus } : {}), ...(marker ? { aspectRatio: marker.ratio } : {}) } as CSSProperties;
  const point = marker?.point;
  return (
    <figure className="cf-photo">
      <div className="cf-photo-frame" data-focused={Boolean(focus)} style={style}>
        <Image alt={label} src={`/foundations/${name}.webp`} fill priority={priority}
          sizes="(max-width: 48rem) 92vw, 48vw" />
        {point && <span aria-hidden="true" className="du-photo-pin" style={{ left: `${point[0]}%`, top: `${point[1]}%` }} />}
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
