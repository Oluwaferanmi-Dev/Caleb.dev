"use client";

import { DATA } from "@/data/resume";
import { ArrowUpRight, Play } from "lucide-react";
import { useRef, useState } from "react";

type Video = (typeof DATA.videos)[number];

function VideoCard({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    const el = ref.current;
    if (!el) return;
    // Two voiceovers at once is noise, so starting one pauses the others.
    document.querySelectorAll("video").forEach((v) => v !== el && v.pause());
    setStarted(true);
    void el.play();
  };

  return (
    <li className="flex w-[68vw] max-w-[270px] shrink-0 snap-center flex-col sm:w-auto sm:max-w-none">
      <div className="relative aspect-[9/16] overflow-hidden rounded-xl border border-border bg-muted">
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          preload="none"
          playsInline
          controls={started}
          onPlay={() => setStarted(true)}
          aria-label={video.title}
          className="size-full object-cover"
        />
        {!started && (
          <button
            type="button"
            onClick={start}
            aria-label={`Play video: ${video.title}, ${video.length}`}
            className="group absolute inset-0 flex items-end justify-between p-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform group-hover:scale-105 motion-reduce:transform-none">
              <Play className="ml-0.5 size-5 fill-current" aria-hidden />
            </span>
            <span className="rounded-md bg-black/70 px-2 py-1 text-xs font-medium text-white">
              {video.length}
            </span>
          </button>
        )}
      </div>
      <h3 className="mt-3 font-semibold leading-tight">{video.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{video.description}</p>
      <a
        href={video.demo.href}
        className="mt-auto inline-flex min-h-11 items-center gap-1 text-sm font-medium underline underline-offset-4 hover:text-muted-foreground"
      >
        {video.demo.label}
        <ArrowUpRight className="size-3.5" aria-hidden />
      </a>
    </li>
  );
}

export default function VideosSection() {
  return (
    <div className="flex flex-col gap-y-6">
      <div>
        <h2 className="text-xl font-bold">See it working</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Watch a short video, then try the demo yourself. The restaurant and
          salon in the demos are made up.
        </p>
      </div>
      <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {DATA.videos.map((video) => (
          <VideoCard key={video.src} video={video} />
        ))}
      </ul>
    </div>
  );
}
