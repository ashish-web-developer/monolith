"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface CinematicVideoProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
  priority?: boolean;
  showControls?: boolean;
}

export function CinematicVideo({
  src,
  poster,
  title,
  className = "",
  priority = false,
  showControls = true,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      return () => {
        video.removeEventListener("play", onPlay);
        video.removeEventListener("pause", onPause);
      };
    }

    if (priority) {
      video.play().catch(() => {});
      return () => {
        video.removeEventListener("play", onPlay);
        video.removeEventListener("pause", onPause);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [priority]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        aria-label={title}
        className="w-full h-full object-cover"
      />
      {showControls && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 bg-obsidian/70 hover:bg-obsidian text-ivory backdrop-blur-sm border border-white/20 font-technical text-[10px] tracking-[0.16em] uppercase transition-colors"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Pause Film</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Play Film</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
