"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  GraduationCap,
  Users,
  Laptop,
  Video,
  Wallet,
  CalendarClock,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./feature-cards.module.css";

type Card = {
  no: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const cards: Card[] = [
  {
    no: "01",
    title: "Online LMS",
    desc: "Access learning anytime. Track progress, submit assignments, and stay connected with trainers.",
    icon: <Laptop size={40} strokeWidth={1.6} />,
  },
  {
    no: "02",
    title: "Free Career Counselling",
    desc: "Get guidance on career direction, course selection, and professional growth from advisors.",
    icon: <Users size={40} strokeWidth={1.6} />,
  },
  {
    no: "03",
    title: "Industry Expert Trainers",
    desc: "Learn from professionals with real-world experience and practical teaching methods.",
    icon: <GraduationCap size={40} strokeWidth={1.6} />,
  },
  {
    no: "04",
    title: "Flexible Learning Options",
    desc: "Online, on-campus, and hybrid learning options designed for your schedule.",
    icon: <CalendarClock size={40} strokeWidth={1.6} />,
  },
  {
    no: "05",
    title: "Live Lectures, Recorded Videos",
    desc: "Join live sessions and revisit recordings anytime—learn at your own pace.",
    icon: <Video size={40} strokeWidth={1.6} />,
  },
  {
    no: "06",
    title: "Convenient Payment Method",
    desc: "Multiple payment options available to make enrollment simple and smooth.",
    icon: <Wallet size={40} strokeWidth={1.6} />,
  },
];

export default function FeatureCardsSlider() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-gray-500">
              Why FTC
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
              Benefits designed for learner success
            </h2>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex gap-3">
            <button className="feature-prev grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white hover:bg-gray-900 hover:text-white transition">
              <ChevronLeft />
            </button>
            <button className="feature-next grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white hover:bg-gray-900 hover:text-white transition">
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="mt-10">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{ prevEl: ".feature-prev", nextEl: ".feature-next" }}
            autoplay={{
            //   delay: 3500,               // ✅ smooth & professional speed
              disableOnInteraction: true, //keeps auto sliding
              pauseOnMouseEnter: false,   // oes NOT stop on hover
            }}
            loop={true}                  //infinite loop
            speed={700}                  //smooth transition
            onSlideChange={(s) => setActive(s.realIndex)}
            spaceBetween={22}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 2.15 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-10"
          >
            {cards.map((c, idx) => {
              const isActive = idx === active;

              return (
                <SwiperSlide key={c.no}>
                  <article
                    className={`${styles.card} ${
                      isActive ? styles.active : styles.normal
                    }`}
                  >
                    <div className={styles.numberTab}>{c.no}</div>

                    <div className={styles.body}>
                     <div className={styles.icon}>
  <span>{c.icon}</span>
</div>

                      <h3 className={styles.title}>{c.title}</h3>
                    </div>

                    <div className={styles.hoverReveal}>
                      <p className={styles.desc}>{c.desc}</p>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Mobile nav */}
          <div className="mt-2 flex md:hidden justify-center gap-3">
            <button className="feature-prev grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white hover:bg-gray-900 hover:text-white transition">
              <ChevronLeft />
            </button>
            <button className="feature-next grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white hover:bg-gray-900 hover:text-white transition">
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
