// app/components/WhatMakesUsUnique.tsx
"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Slide = {
  id: string;
  title: string;
  imageSrc: string;
  href: string;
};

export default function WhatMakesUsUnique() {
  const slides: Slide[] = useMemo(
    () => [
      {
        id: "international-studies",
        title: "International Studies",
        imageSrc: "/international-2.webp",
        href: "/international-studies",
      },
      {
        id: "why-FTC-global",
        title: "Why study @ FTC Global",
        imageSrc: "/priscilla-du-preez-XkKCui44iM0-unsplash.webp",
        href: "/why-aurak",
      },
      {
        id: "unique-programs",
        title: "Unique Programs @ FTC",
        imageSrc: "/research-3.webp",
        href: "/unique-programs",
      },
      {
        id: "student-life",
        title: "Student Life",
        imageSrc: "/student-life-1.webp",
        href: "/Studnet Life",
      },
    ],
    []
  );

 
  const [perView, setPerView] = useState(2);
  const [index, setIndex] = useState(0);

  // ✅ autoplay settings
  const AUTOPLAY = true; 
  const AUTOPLAY_MS = 1000; 
  const PAUSE_ON_INTERACTION = false; 

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setPerView(mq.matches ? 3 : 2);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  const maxIndex = Math.max(0, slides.length - perView);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  // ✅ keep index safe when perView changes
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  // ✅ AUTOPLAY EFFECT
  useEffect(() => {
    if (!AUTOPLAY) return;
    if (maxIndex === 0) return; // no need to autoplay if not scrollable
    if (PAUSE_ON_INTERACTION && paused) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, AUTOPLAY_MS);

    return () => window.clearInterval(id);
  }, [AUTOPLAY, AUTOPLAY_MS, PAUSE_ON_INTERACTION, paused, maxIndex]);

  const step = 100 / perView;

  return (
    <section className="w-full bg-[#b5002a] text-white overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[380px_1fr]">
          {/* LEFT */}
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">
              What Makes Us
              <br />
              Unique
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/90 ">
            FTC – Future Training and Services Center stands as a distinctive institution, delivering globally oriented education focused on professional training, skill development, and career advancement. Through industry-aligned programs, practical learning approaches, and expert trainers, FTC equips learners with the knowledge and competencies needed to succeed in today’s competitive and evolving workforce.

            </p>
          </div>

          {/* RIGHT SLIDER */}
          <div
            className="relative"
        
            onMouseEnter={() => PAUSE_ON_INTERACTION && setPaused(true)}
            onMouseLeave={() => PAUSE_ON_INTERACTION && setPaused(false)}
            
            onTouchStart={() => PAUSE_ON_INTERACTION && setPaused(true)}
            onTouchEnd={() => PAUSE_ON_INTERACTION && setPaused(false)}
          >
           
            {/* viewport */}
            <div className="relative w-full overflow-hidden min-w-0">
              <div
                className="flex flex-nowrap transition-transform duration-500 ease-out min-w-0"
                style={{ transform: `translateX(-${index * step}%)` }}
              >
                {slides.map((s) => (
                  <div
                    key={s.id}
                    className="shrink-0 box-border w-full px-1 sm:px-2 lg:px-4"
                    style={{ width: `${step}%` }}
                  >
                    <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
                      <div className="relative h-[200px] sm:h-[240px] lg:h-[320px] w-full">
                        <Image
                          src={s.imageSrc}
                          alt={s.title}
                          fill
                          className="object-cover object-center"
                          sizes="(min-width: 1024px) 28vw, 50vw"
                        />
                      </div>
                    </div>

                    <p className="mt-4 text-center text-lg lg:text-2xl font-extrabold">
                      {s.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* dots */}
            <div className="mt-6 flex justify-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 w-2.5 rounded-full ${
                    i === index ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
