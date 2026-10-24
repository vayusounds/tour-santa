"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";

// Facade pattern: until the visitor actually asks for the video we render our
// own poster and play button, and no YouTube iframe exists on the page at all.
// That means the pre-play state shows none of YouTube's chrome — no video
// title, no channel avatar, no "watch on YouTube" — and the page loads without
// any third-party request. The iframe is mounted only on click, with
// autoplay=1 so the click that dismissed the poster also starts playback.
const EMBED_PARAMS = [
  "autoplay=1",
  "rel=0", // end screen stays on this channel instead of suggesting others
  "modestbranding=1", // no YouTube wordmark in the control bar
  "playsinline=1", // iOS plays in place rather than jumping to fullscreen
  "controls=1",
  "iv_load_policy=3", // no annotations
  "color=white",
].join("&");

export default function YouTubeEmbed({
  videoId,
  title,
  poster,
  playLabel,
}: {
  videoId: string;
  title: string;
  poster: StaticImageData;
  playLabel: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="video-frame">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?${EMBED_PARAMS}`}
          title={title}
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        />
      ) : (
        // A real <button>, so Enter/Space activate it and it lands in the tab
        // order for free. The poster is decorative next to the label, hence
        // alt="".
        <button
          type="button"
          className="video-facade"
          onClick={() => setPlaying(true)}
          aria-label={playLabel}
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 820px) 100vw, 400px"
          />
          <span className="play" aria-hidden="true">
            <span className="play-btn">
              <svg width="26" height="30" viewBox="0 0 26 30" fill="none">
                <path d="M25 15 0 30V0z" fill="#f4ead6" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
