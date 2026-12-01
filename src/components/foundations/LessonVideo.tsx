"use client";

import { useState } from "react";

export function LessonVideo({ video }: { video: {
  id: string; title: string; channel: string; start?: number; end?: number;
} }) {
  const [playing, setPlaying] = useState(false);
  const controls = new URLSearchParams({ autoplay: "1", rel: "0" });
  if (video.start !== undefined) controls.set("start", String(video.start));
  if (video.end !== undefined) controls.set("end", String(video.end));
  const original = `https://www.youtube.com/watch?v=${video.id}${video.start === undefined ? "" : `&t=${video.start}s`}`;

  return <div className="cf-video-card">
    {playing
      ? <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?${controls}`} title={video.title}
          referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      : <div className="cf-video">
        <div><p>{video.title}</p><span>{video.channel}</span></div>
        <button type="button" className="cf-primary" onClick={() => setPlaying(true)}>Play lesson video</button>
      </div>}
    <a className="cf-link" href={original} target="_blank" rel="noreferrer">Open video on YouTube ↗</a>
  </div>;
}
