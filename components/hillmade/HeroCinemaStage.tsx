"use client";

import { useState } from "react";

type HeroCut = "narrated" | "silent";

export function HeroCinemaStage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [cut, setCut] = useState<HeroCut>("narrated");

  const src =
    cut === "narrated"
      ? "/samples/Hillmade-Pocket-Narrated.mp4"
      : "/samples/Hillmade-Pocket.mp4";

  return (
    <div className="hm-cinema">
      {isPlaying ? (
        <div className="hm-cinema-playing">
          <div className="hm-cinema-bar">
            <div className="hm-cinema-tabs" role="group" aria-label="Choose video cut">
              <button
                type="button"
                className={cut === "narrated" ? "hm-cinema-tab is-active" : "hm-cinema-tab"}
                onClick={() => setCut("narrated")}
                aria-pressed={cut === "narrated"}
              >
                4K Narrated
              </button>
              <button
                type="button"
                className={cut === "silent" ? "hm-cinema-tab is-active" : "hm-cinema-tab"}
                onClick={() => setCut("silent")}
                aria-pressed={cut === "silent"}
              >
                Silent Docs Cut
              </button>
            </div>
            <button
              type="button"
              className="hm-cinema-close"
              onClick={() => setIsPlaying(false)}
            >
              Close preview
            </button>
          </div>
          <div className="hm-cinema-video-box">
            <video
              key={src}
              controls
              autoPlay
              playsInline
              poster="/samples/stills/still-03-heart.jpg"
              aria-label={
                cut === "narrated"
                  ? "4K narrated help film preview"
                  : "Silent 1080p docs help film sample"
              }
            >
              <source src={src} type="video/mp4" />
            </video>
          </div>
        </div>
      ) : (
        <div className="hm-cinema-poster">
          <img
            src="/samples/stills/hero-cinema-studio.jpg"
            alt="Minimal dark-studio reference grading monitor displaying a sculpted vermilion handheld 3D render over a quiet timeline"
            width={1920}
            height={1080}
            className="hm-cinema-img"
          />
          <button
            type="button"
            className="hm-cinema-play"
            onClick={() => setIsPlaying(true)}
            aria-label="Play 48-second help film sample"
          >
            <span className="hm-play-dot" aria-hidden="true" />
            <span>Play 48s sample</span>
            <span className="hm-play-meta">4K narrated &amp; silent</span>
          </button>
        </div>
      )}
    </div>
  );
}
