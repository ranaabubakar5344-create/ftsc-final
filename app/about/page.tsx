// app/about/page.tsx
import Image from "next/image";
import Link from "next/link";
import StatsCounter from "@/components/StatsCounter";
import TestimonialCarousel from '@/components/TestimonialCarousel';
const stats = [
  { label: "Training Programs", value: "70+" },
  { label: "Learners Trained", value: "20,000+" },
  { label: "Industry Partners", value: "250+" },
  { label: "Certification Tracks", value: "75+" },

];

const values = [
  {
    title: "Industry-Relevant Training",
    desc: "Programs designed with real workplace needs in mind—practical skills, not just theory.",
  },
  {
    title: "Expert Trainers",
    desc: "Learn from experienced professionals who bring real-world knowledge to every session.",
  },
  {
    title: "Career-Focused Learning",
    desc: "Hands-on learning that improves employability and supports professional growth.",
  },
  {
    title: "Flexible Delivery",
    desc: "On-campus, online, and blended options to fit your schedule and learning style.",
  },
  {
    title: "Quality & Standards",
    desc: "Structured learning paths with clear outcomes, assessments, and certifications.",
  },
  {
    title: "Supportive Environment",
    desc: "Guidance, mentoring, and student support that helps learners stay confident and motivated.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#8b0020] to-[#b5002a] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs tracking-widest uppercase text-white/90">
                About FTC
              </p>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">
                FTC – Future Training and Services Center
              </h1>

              <p className="mt-6 text-white/90 leading-7 max-w-xl">
                We deliver professional training and industry-driven learning that helps
                individuals and organizations develop future-ready skills. Our programs
                are built for career growth, confidence, and real-world success.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/programs"
                  className="rounded-xl bg-yellow-400 px-7 py-3 font-bold text-black shadow-lg hover:bg-yellow-300 transition"
                >
                  Explore Programs
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-bold text-white hover:bg-white/15 transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl">
                <div className="relative h-[320px] w-full md:h-[420px]">
                  <Image
                    src="/thumbnail-6.webp"
                    alt="About FTC"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                </div>
              </div>
              <p className="mt-3 text-sm text-white/80">
              </p>
            </div>
          </div>
        </div>
      </section>
        
      {/* STATS */}
      <section className="mx-auto max-w-7xl px-6 py-14">
<StatsCounter stats={stats} />

      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <div className="relative h-[320px] w-full md:h-[460px]">
              <Image
                src="/about.webp"
                alt="FTC Team"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Who We Are
            </h2>
            <p className="mt-5 text-gray-700 leading-7">
              FTC – Future Training and Services Center is committed to delivering
              high-quality training that helps learners build practical skills and
              achieve professional excellence. We focus on programs that are aligned
              with industry needs, supported by expert trainers and modern learning
              environments.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-gray-50 p-6 border border-gray-200">
                <p className="font-bold text-gray-900">Our Mission</p>
                <p className="mt-2 text-sm text-gray-700 leading-6">
                  To empower individuals and organizations with professional training
                  and future-ready skills for global success.
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-6 border border-gray-200">
                <p className="font-bold text-gray-900">Our Vision</p>
                <p className="mt-2 text-sm text-gray-700 leading-6">
                  To be a leading training center recognized for innovation,
                  quality learning, and career impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="uppercase tracking-widest text-xs text-gray-600">
              Why FTC
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">
              What Makes Us Different
            </h2>
            <p className="mt-4 text-gray-700 leading-7">
              We bring together practical learning, experienced trainers, and
              career-focused programs to help learners succeed in a competitive world.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm hover:shadow-md transition"
              >
                <p className="text-lg font-extrabold text-gray-900">{v.title}</p>
                <p className="mt-3 text-sm text-gray-700 leading-6">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl bg-gradient-to-r from-[#8b0020] to-[#b5002a] p-10 md:p-14 text-white shadow-2xl overflow-hidden relative">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <h3 className="text-3xl font-extrabold">Ready to start learning?</h3>
              <p className="mt-4 text-white/90 leading-7">
                Explore our programs and take the next step in your training journey
                with FTC – Future Training and Services Center.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 lg:justify-end">
              <Link
                href="/programs"
                className="rounded-xl bg-yellow-400 px-8 py-3 font-bold text-black hover:bg-yellow-300 transition"
              >
                View Programs
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/30 bg-white/10 px-8 py-3 font-bold text-white hover:bg-white/15 transition"
              >
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
       
      </section>
      
      <TestimonialCarousel/>
    </main>

  );
}
