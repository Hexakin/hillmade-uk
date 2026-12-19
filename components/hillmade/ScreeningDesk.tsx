"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type CutMode = "narrated" | "silent";

type FilmChapter = {
  id: string;
  time: number;
  label: string;
  caption: string;
  thumb: string;
};

const chapters: FilmChapter[] = [
  {
    id: "blank",
    time: 0.2,
    label: "Blank screen",
    caption: "Open on the exact symptom the user reports so they know they are in the right place.",
    thumb: "/samples/stills/still-01-blank.jpg",
  },
  {
    id: "pie",
    time: 9.1,
    label: "Shading menu",
    caption: "One calm keypress shows Material Preview sitting right at the bottom of the menu.",
    thumb: "/samples/stills/still-02-pie.jpg",
  },
  {
    id: "heart",
    time: 14.1,
    label: "Heart revealed",
    caption: "Proof in one beat: the artwork was inside the GLB file the whole time.",
    thumb: "/samples/stills/still-03-heart.jpg",
  },
  {
    id: "stl",
    time: 19.2,
    label: "Grey STL check",
    caption: "Diagnose the second real cause immediately: STL geometry strips image textures.",
    thumb: "/samples/stills/still-04-stl.jpg",
  },
  {
    id: "import",
    time: 32.2,
    label: "Clean import",
    caption: "Walk through File, Import, glTF 2.0 in a fresh scene so nothing gets assumed.",
    thumb: "/samples/stills/still-05-import.jpg",
  },
  {
    id: "verify",
    time: 40.2,
    label: "Final verify",
    caption: "Confirm the fix and give support the two exact details to ask for if it persists.",
    thumb: "/samples/stills/still-06-verify.jpg",
  },
];

export function ScreeningDesk() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mode, setMode] = useState<CutMode>("narrated");
  const [activeIndex, setActiveIndex] = useState(2);
  const [isSwitching, setIsSwitching] = useState(false);

  const src =
    mode === "narrated"
      ? "/samples/Hillmade-Pocket-Narrated.mp4"
      : "/samples/Hillmade-Pocket.mp4";

  const switchMode = useCallback(
    (nextMode: CutMode) => {
      if (nextMode === mode) return;
      const vid = videoRef.current;
      const resumeTime = vid ? vid.currentTime : 0;
      const wasPlaying = vid ? !vid.paused : false;
      setIsSwitching(true);
      setMode(nextMode);
      window.requestAnimationFrame(() => {
        const el = videoRef.current;
        if (!el) return;
        const restore = () => {
          try {
            el.currentTime = Math.min(resumeTime, 47.5);
          } catch {
            // Safe ignore if browser has not indexed metadata yet
          }
          if (wasPlaying) {
            el.play().catch(() => {});
          }
          setIsSwitching(false);
        };
        el.addEventListener("loadedmetadata", restore, { once: true });
        el.load();
      });
    },
    [mode],
  );

  const jumpToChapter = useCallback((idx: number) => {
    setActiveIndex(idx);
    const targetTime = chapters[idx].time;
    const vid = videoRef.current;
    if (!vid) return;
    const applySeek = () => {
      try {
        vid.currentTime = targetTime;
      } catch {
        // Ignore seek error before load
      }
      vid.play().catch(() => {});
    };
    if (vid.readyState >= 1) {
      applySeek();
    } else {
      vid.addEventListener("loadedmetadata", applySeek, { once: true });
      vid.load();
    }
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const onTime = () => {
      const t = vid.currentTime;
      let idx = 0;
      for (let i = 0; i < chapters.length; i += 1) {
        if (t >= chapters[i].time) idx = i;
      }
      setActiveIndex(idx);
    };
    vid.addEventListener("timeupdate", onTime);
    return () => vid.removeEventListener("timeupdate", onTime);
  }, []);

  const current = chapters[activeIndex];

  return (
    <div className="hm-desk" data-ui>
      <div className="hm-desk-controls">
        <div className="hm-desk-toggles" role="group" aria-label="Choose video cut">
          <button
            type="button"
            className={mode === "narrated" ? "hm-cut-btn is-active" : "hm-cut-btn"}
            onClick={() => switchMode("narrated")}
            aria-pressed={mode === "narrated"}
          >
            Narrated 4K preview · £450 tier
          </button>
          <button
            type="button"
            className={mode === "silent" ? "hm-cut-btn is-active" : "hm-cut-btn"}
            onClick={() => switchMode("silent")}
            aria-pressed={mode === "silent"}
          >
            Silent docs cut · £295 tier
          </button>
        </div>
        <p className="hm-desk-spec">
          {mode === "narrated"
            ? "48 seconds · British narration synced · 3840×2160 master delivered"
            : "48 seconds · Built for muted Zendesk, Intercom, and docs articles"}
        </p>
      </div>

      <div className="hm-desk-stage">
        <div className={isSwitching ? "hm-desk-player is-switching" : "hm-desk-player"}>
          <video
            ref={videoRef}
            controls
            preload="none"
            playsInline
            poster="/samples/stills/still-03-heart.jpg"
            aria-label={
              mode === "narrated"
                ? "Narrated 4K Pro help film preview"
                : "Silent 1080p help-centre film sample"
            }
          >
            <source src={src} type="video/mp4" />
          </video>
        </div>
        <div className="hm-desk-note" aria-live="polite">
          <p className="hm-desk-note-title">{current.label}</p>
          <p className="hm-desk-note-copy">{current.caption}</p>
        </div>
      </div>

      <div className="hm-contact-strip" role="list" aria-label="Jump to film frame">
        {chapters.map((chapter, idx) => (
          <button
            key={chapter.id}
            type="button"
            role="listitem"
            className={idx === activeIndex ? "hm-thumb is-active" : "hm-thumb"}
            onClick={() => jumpToChapter(idx)}
          >
            <img
              src={chapter.thumb}
              alt={`${chapter.label} frame from the 48-second sample film`}
              width={480}
              height={270}
              loading="lazy"
            />
            <span className="hm-thumb-label">{chapter.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
