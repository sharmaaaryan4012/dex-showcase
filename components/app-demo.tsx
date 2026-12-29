"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, Screen } from "@/components/phone";
import { useMedia } from "@/lib/use-media";

/** Where each part of the recording starts, and a moment that shows it best while paused, in seconds. */
const parts = [
  { name: "Talk", start: 0, still: 6 },
  { name: "Check", start: 13.2, still: 14.5 },
  { name: "Saved", start: 18.4, still: 19 },
];

/** The part button that matches a moment in the recording. */
const partAt = (time: number) => parts.reduce((found, part, i) => (time >= part.start ? i : found), 0);

export function AppDemo() {
  const dark = useMedia("(prefers-color-scheme: dark)");
  const lessMotion = useMedia("(prefers-reduced-motion: reduce)");
  const video = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(0);
  // `undefined` until the visitor chooses, so the recording starts by itself unless they asked for less motion.
  const [choice, setChoice] = useState<boolean>();
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const src = dark === undefined ? undefined : `/media/demo-${dark ? "dark" : "light"}.mp4`;
  const wanted = choice ?? lessMotion === false;

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [src]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (wanted && visible) {
      // Low Power Mode refuses autoplay. Show Play instead of a button that claims it is running.
      element.play().catch((error: DOMException) => {
        if (error.name === "NotAllowedError") setChoice(false);
      });
    } else {
      element.pause();
    }
  }, [wanted, visible, src]);

  const jump = (index: number) => {
    setCurrent(index);
    if (video.current) video.current.currentTime = wanted ? parts[index].start : parts[index].still;
  };

  const button = "min-h-12 flex-1 border-t-2 text-left text-base";

  return (
    <figure className="mt-[52px] flex max-w-full flex-col items-center gap-6 md:mt-[72px]">
      <Phone size="hero">
        <Screen
          eager
          shot={{
            light: "/media/demo-light.webp",
            dark: "/media/demo-dark.webp",
            alt: "Recording a note in Howdy, checking what it understood, and finding it on Jane’s page.",
          }}
        />
        {src && !failed && (
          <video
            key={src}
            ref={video}
            src={src}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedData={() => setReady(true)}
            onError={() => setFailed(true)}
            onTimeUpdate={(event) => setCurrent(partAt(event.currentTarget.currentTime))}
            className={`absolute inset-0 h-full w-full object-cover ${ready ? "" : "invisible"}`}
          />
        )}
      </Phone>
      {!failed && (
        <div role="group" aria-label="Parts of the recording" className="flex w-[320px] max-w-full gap-3 md:w-[420px]">
          {parts.map((part, index) => (
            <button
              key={part.name}
              type="button"
              aria-pressed={current === index}
              onClick={() => jump(index)}
              className={`${button} ${current === index ? "border-ink font-semibold" : "border-line text-quiet hover:text-ink"}`}
            >
              {part.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setChoice(!wanted)}
            className={`${button} border-line text-quiet hover:text-ink`}
          >
            {wanted ? "Pause" : "Play"}
          </button>
        </div>
      )}
      <figcaption className="text-[15px] text-quiet">A real note in the beta app, with the wait cut short.</figcaption>
    </figure>
  );
}
