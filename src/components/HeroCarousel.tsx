"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface HeroSlide {
  src: string;
  webpSrcSet: string;
  jpgSrcSet: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  amount: string;
  qualifier: string;
  href: string;
}

// Homepage hero slides, one per major grant type. Image files must live in
// public/images/ (see filenames below). Amounts/qualifiers mirror the grant
// guides and canonical facts — keep them in sync when figures change. Hero
// copy stays static on top so the H1/CTAs (and SEO) are unaffected.
//
// Each photo ships as a 900w and 1600w WebP plus a JPEG fallback, generated
// from the original 1200px source. Only the slide on screen (and the one after
// it) is mounted, so the hero costs ~35KB on mobile instead of the ~510KB all
// four full-size JPEGs used to download at once.
const SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-srd-900.jpg",
    webpSrcSet: "/images/hero-srd-900.webp 900w, /images/hero-srd-1600.webp 1600w",
    jpgSrcSet: "/images/hero-srd-900.jpg 900w, /images/hero-srd-1600.jpg 1600w",
    width: 1200,
    height: 800,
    alt: "South Africans queuing outside an office building",
    label: "SRD Grant",
    amount: "R370/month",
    qualifier: "Ages 18–59 · Income under R624/month",
    href: "/grants/srd-r370-grant",
  },
  {
    src: "/images/hero-child-support-900.jpg",
    webpSrcSet:
      "/images/hero-child-support-900.webp 900w, /images/hero-child-support-1600.webp 1600w",
    jpgSrcSet:
      "/images/hero-child-support-900.jpg 900w, /images/hero-child-support-1600.jpg 1600w",
    width: 1200,
    height: 844,
    alt: "Group of smiling young children looking up at the camera",
    label: "Child Support Grant",
    amount: "R580/month per child",
    qualifier: "Primary caregivers of children under 18",
    href: "/grants/child-support-grant",
  },
  {
    src: "/images/hero-disability-900.jpg",
    webpSrcSet:
      "/images/hero-disability-900.webp 900w, /images/hero-disability-1600.webp 1600w",
    jpgSrcSet:
      "/images/hero-disability-900.jpg 900w, /images/hero-disability-1600.jpg 1600w",
    width: 1200,
    height: 800,
    alt: "Person in a wheelchair viewed from behind in a dim room",
    label: "Disability Grant",
    amount: "R2,400/month",
    qualifier: "Ages 18–59 · Unable to work due to disability",
    href: "/grants/disability-grant",
  },
  {
    src: "/images/hero-older-persons-900.jpg",
    webpSrcSet:
      "/images/hero-older-persons-900.webp 900w, /images/hero-older-persons-1600.webp 1600w",
    jpgSrcSet:
      "/images/hero-older-persons-900.jpg 900w, /images/hero-older-persons-1600.jpg 1600w",
    width: 1200,
    height: 900,
    alt: "Close-up of an elderly person's weathered hands",
    label: "Older Persons Grant",
    amount: "R2,400/month",
    qualifier: "South Africans aged 60 and over",
    href: "/grants/old-age-pension",
  },
];

const AUTOPLAY_MS = 6000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  // Which slides have been put in the DOM. Starts with the first two so the
  // crossfade has somewhere to go, then grows as the carousel advances.
  const [mounted, setMounted] = useState<string[]>([SLIDES[0].src, SLIDES[1].src]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // If a slide image is missing (404), drop it so the hero falls back to the
  // gradient background instead of showing a broken image.
  const visible = SLIDES.filter((s) => !failed[s.src]);
  const safeIndex = visible.length === 0 ? 0 : index % visible.length;
  const activeSrc = visible[safeIndex]?.src;

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = (matches: boolean) => setReducedMotion(matches);

    updateMotionPreference(mq.matches);

    const onChange = (e: MediaQueryListEvent) => updateMotionPreference(e.matches);

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }

    if (typeof mq.addListener === "function") {
      mq.addListener(onChange);
      return () => mq.removeListener(onChange);
    }

    return undefined;
  }, []);

  const go = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => {
        const n = visible.length || 1;
        return (i + dir + n) % n;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [failed]
  );

  useEffect(() => {
    if (paused || reducedMotion) return;
    timer.current = setInterval(() => go(1), AUTOPLAY_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, reducedMotion, go]);

  // Mount the current slide and the next one ahead of the crossfade, so the
  // browser never has to download all four hero photos up front.
  useEffect(() => {
    if (!activeSrc) return;
    const at = visible.findIndex((s) => s.src === activeSrc);
    const nextSrc = visible[(at + 1) % visible.length]?.src;
    setMounted((current) => {
      const add = [activeSrc, nextSrc].filter((s): s is string => !!s && !current.includes(s));
      return add.length === 0 ? current : [...current, ...add];
    });
    // `visible` is rebuilt every render; activeSrc is the only value that
    // should trigger a new mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSrc]);

  const active = visible[safeIndex] ?? SLIDES[0];

  return (
    <div
      className="absolute inset-0"
      role="region"
      aria-roledescription="carousel"
      aria-label="Grant types"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {visible.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === safeIndex ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i === safeIndex ? undefined : true}
        >
          {mounted.includes(slide.src) ? (
            <picture>
              <source type="image/webp" srcSet={slide.webpSrcSet} sizes="100vw" />
              <img
                src={slide.src}
                srcSet={slide.jpgSrcSet}
                sizes="100vw"
                width={slide.width}
                height={slide.height}
                alt={slide.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                // The first slide is the LCP element. `async` decode lets the
                // browser put decoding off until the main thread is idle, which
                // on a throttled phone pushed the paint ~3s past the image
                // arriving. The file is ~35KB, so decoding it synchronously is
                // the cheaper trade.
                decoding={i === 0 ? "sync" : "async"}
                draggable={false}
                onError={() => setFailed((f) => ({ ...f, [slide.src]: true }))}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </picture>
          ) : null}
        </div>
      ))}

      {/* Legibility overlay: keeps white hero text readable over photos */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-black/70 via-primary-black/55 to-primary-dark/90" />

      {/* Caption card: current grant type with amount, qualifier and guide link */}
      <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 z-20 flex items-end justify-between gap-3 sm:gap-4">
        <NextLink
          href={active.href}
          key={active.href}
          className="block max-w-[68%] sm:max-w-xs px-4 py-3 sm:px-5 sm:py-4 rounded-2xl bg-primary-black/60 border border-primary-gold/30 backdrop-blur-sm hover:bg-primary-black/80 hover:border-primary-gold/50 transition-colors animate-fade-in"
          aria-label={`Learn about the ${active.label}: ${active.amount}`}
        >
          <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-primary-gold">
            <span className="w-2 h-2 rounded-full bg-primary-gold animate-glow-pulse" />
            {active.label}
          </span>
          <span className="block text-xl sm:text-2xl font-black text-white mt-1">{active.amount}</span>
          <span className="hidden sm:block text-xs text-secondary-gray mt-1">{active.qualifier}</span>
          <span className="block text-xs font-bold text-primary-gold mt-2">View the full guide →</span>
        </NextLink>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous grant type"
            className="w-9 h-9 rounded-full bg-primary-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-primary-black/80 transition-colors"
          >
            <FaChevronLeft className="text-xs" />
          </button>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose grant type">
            {visible.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === safeIndex}
                aria-label={`Show ${slide.label}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === safeIndex ? "w-6 bg-primary-gold" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next grant type"
            className="w-9 h-9 rounded-full bg-primary-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-primary-black/80 transition-colors"
          >
            <FaChevronRight className="text-xs" />
          </button>
        </div>
      </div>
    </div>
  );
}
