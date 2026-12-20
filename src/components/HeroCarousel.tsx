"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { heroSlides } from "@/lib/site-media";

interface HeroSlide {
  src: string;
  alt: string;
  type?: "image" | "video";
  kind?: "image" | "video";
  /** Still frame shown while a video loads. */
  poster?: string;
  /** CSS object-position, to keep faces in frame when cropped. */
  position?: string;
}

const VIDEO_EXT_RE = /\.(mp4|mov|webm|avi|mkv|m4v)$/i;

function isVideoSlide(slide: HeroSlide): boolean {
  return slide.type === "video" || slide.kind === "video" || VIDEO_EXT_RE.test(slide.src);
}

const defaultSlides: HeroSlide[] = heroSlides;

/** How long a photo stays up before the next slide. Videos play to the end instead. */
const PHOTO_MS = 5000;

export function HeroCarousel({ slides: slidesProp }: { slides?: HeroSlide[] } = {}) {
  const slides = slidesProp && slidesProp.length > 0 ? slidesProp : defaultSlides;
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());

  const currentIsVideo = useMemo(() => isVideoSlide(slides[current]), [slides, current]);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  // Photos advance on a timer; a video slide advances when the video ends.
  useEffect(() => {
    if (currentIsVideo) return;
    const timer = setTimeout(next, PHOTO_MS);
    return () => clearTimeout(timer);
  }, [next, currentIsVideo, current]);

  // Play the current video from the start; pause the others.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (i === current) {
        video.currentTime = 0;
        video.play()?.catch(() => {
          // Autoplay blocked (e.g. low-power mode): show it for a photo's time instead.
        });
      } else {
        video.pause();
      }
    });
  }, [current]);

  // If a video can't play at all, don't get stuck on it.
  useEffect(() => {
    if (!currentIsVideo) return;
    const video = videoRefs.current.get(current);
    if (!video) return;
    const skip = () => next();
    video.addEventListener("error", skip);
    // A blocked autoplay leaves the video paused; move on after a photo's time.
    const fallback = setTimeout(() => { if (video.paused) next(); }, PHOTO_MS + 3000);
    return () => { video.removeEventListener("error", skip); clearTimeout(fallback); };
  }, [current, currentIsVideo, next]);

  return (
    <>
      {slides.map((slide, i) => {
        const visible = `transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`;
        if (isVideoSlide(slide)) {
          // Load the current and the next slide's video; the rest wait.
          const soon = i === current || i === (current + 1) % slides.length;
          return (
            <video
              key={slide.src}
              ref={(el) => {
                if (el) {
                  el.muted = true; // needed for autoplay; React doesn't always set the attribute
                  videoRefs.current.set(i, el);
                } else {
                  videoRefs.current.delete(i);
                }
              }}
              src={slide.src}
              poster={slide.poster}
              autoPlay={i === 0}
              muted
              playsInline
              preload={soon ? "auto" : "none"}
              onEnded={() => { if (i === current) next(); }}
              disablePictureInPicture
              aria-label={slide.alt}
              // eslint-disable-next-line react/no-unknown-property
              {...{ "webkit-playsinline": "true" } as Record<string, string>}
              style={{ objectPosition: slide.position || "center center" }}
              className={`absolute inset-0 w-full h-full object-cover ${visible}`}
            />
          );
        }

        return (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            className={`object-cover ${visible}`}
            style={slide.position ? { objectPosition: slide.position } : undefined}
            priority={i === 0}
            sizes="100vw"
          />
        );
      })}

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-1">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current}
            className="group flex items-center justify-center min-h-6 min-w-6 p-0"
          >
            {/* Small visible dot inside a 24px tap area (the global 44px
                button minimum made these render as big grey circles). */}
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-5 bg-white" : "w-1.5 bg-white/50 group-hover:bg-white/80"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </>
  );
}
