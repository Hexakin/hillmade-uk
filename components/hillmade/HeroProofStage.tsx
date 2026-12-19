"use client";

import { useState } from "react";

const presets = [
  { label: "No colour (STL)", value: 92 },
  { label: "Split view", value: 42 },
  { label: "Textures restored (GLB)", value: 0 },
];

export function HeroProofStage() {
  const [split, setSplit] = useState(42);

  return (
    <figure className="hm-proof-stage" aria-label="STL vs GLB texture comparison">
      <div className="hm-proof-frame">
        <img
          src="/samples/stills/hero-heart-clean.jpg"
          alt="Textures restored in GLB Material Preview showing the full vermilion console and pixel heart screen"
          width={720}
          height={820}
          className="hm-proof-img hm-proof-after"
        />

        <div
          className="hm-proof-before-wrap"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          aria-hidden="true"
        >
          <img
            src="/samples/stills/hero-stl-clean.jpg"
            alt=""
            width={720}
            height={820}
            className="hm-proof-img hm-proof-before"
          />
        </div>

        <div
          className="hm-proof-divider"
          style={{ left: `${split}%` }}
          aria-hidden="true"
        >
          <span className="hm-proof-handle" />
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Drag to compare STL without colour against GLB with textures restored"
          className="hm-proof-slider"
        />
      </div>

      <figcaption className="hm-proof-bar">
        <div className="hm-proof-presets" role="group" aria-label="Quick compare views">
          {presets.map((preset) => {
            const active = Math.abs(split - preset.value) <= 6;
            return (
              <button
                key={preset.label}
                type="button"
                className={active ? "hm-proof-chip is-active" : "hm-proof-chip"}
                onClick={() => setSplit(preset.value)}
                aria-pressed={active}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <span className="hm-proof-caption">Drag to compare</span>
      </figcaption>
    </figure>
  );
}
