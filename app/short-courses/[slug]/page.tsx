// app/short-courses/[slug]/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Layers,
  Sparkles,
  ShieldCheck,
  Users,
  ChevronRight,
  Star,
} from "lucide-react";
import { programmes } from "../data";

/* ---------------- STATIC EXPORT ---------------- */
export async function generateStaticParams() {
  return programmes.map((p) => ({
    slug: p.slug,
  }));
}

// ✅ Only show: Certificate or Training
function getLabelFromTitle(title: string) {
  const t = title.toLowerCase();
  if (t.includes("certificate")) return "Certificate";
  return "Training";
}

function SectionTitle({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm">
        {icon}
      </div>
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
          {title}
        </h2>
        {desc ? (
          <p className="mt-2 text-[15px] leading-relaxed text-gray-700">
            {desc}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function SoftCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-3xl border border-gray-200 bg-white/80 backdrop-blur-sm shadow-sm",
        "ring-1 ring-black/[0.02]",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function BadgePill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-4 py-2 text-sm text-gray-800 shadow-sm">
      {children}
    </span>
  );
}

function StatPill({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-[#f6f5f3] p-5 shadow-sm">
      <div className="flex items-center gap-2 text-gray-800">
        {icon}
        <p className="text-sm font-semibold">{title}</p>
      </div>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

/* ---------------- PAGE ---------------- */
export default async function ProgrammeInnerPremium({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const programme = programmes.find((p: any) => p.slug === slug);

  if (!programme) {
    return (
      <main className="bg-[#f6f5f3] min-h-[60vh] flex items-center justify-center px-6">
        <div className="max-w-xl rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold text-gray-900">
            Programme not found
          </h1>
          <p className="mt-3 text-gray-600">
            Slug: <b>{slug}</b>
          </p>
          <Link
            href="/short-courses"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] focus:outline-none focus:ring-4 focus:ring-red-600/20"
          >
            Back to programmes
          </Link>
        </div>
      </main>
    );
  }

  const label = getLabelFromTitle(programme.title);
  const aims: string[] = programme.aims ?? [];
  const assessment: string | undefined =
    programme.programmeInformation?.courseAssessment;
  const teaching: string | undefined =
    programme.programmeInformation?.teachingMethod;
  const sem1: string[] = programme.courseStructure?.semester1 ?? [];
  const sem2: string[] = programme.courseStructure?.semester2 ?? [];
  const related = programmes.filter((p: any) => p.slug !== slug).slice(0, 3);

  return (
    <main className="bg-[#f6f5f3]">
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Premium background */}
        <div className="absolute inset-0">
          <div className="absolute -top-48 -right-48 h-[28rem] w-[28rem] rounded-full bg-red-600/15 blur-3xl" />
          <div className="absolute -bottom-52 -left-52 h-[34rem] w-[34rem] rounded-full bg-black/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.06),transparent_55%)]" />
        </div>

        <div className="relative container mx-auto px-6 md:px-12 lg:px-24 pt-12 md:pt-16 pb-10">
          {/* breadcrumb */}
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/short-courses" className="hover:text-gray-900">
              Programmes
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">{programme.title}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* LEFT */}
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2">
                <BadgePill>
                  <BadgeCheck className="h-4 w-4 text-red-600" />
                  <span className="font-semibold">{label}</span>
                </BadgePill>

                <BadgePill>
                  <Star className="h-4 w-4 text-gray-800" />
                  Premium learning experience
                </BadgePill>
              </div>

              <h1 className="mt-6 text-4xl md:text-5xl font-extrabold leading-[1.08] tracking-tight text-gray-900">
                {programme.title}
              </h1>

              <p className="mt-5 text-lg text-gray-700 leading-relaxed">
                {programme.description}
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="#enquire"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] focus:outline-none focus:ring-4 focus:ring-red-600/20"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/short-courses"
                  className="inline-flex items-center justify-center rounded-xl border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
                >
                  Back to Programmes
                </Link>
              </div>

              {/* Premium highlights */}
              <SoftCard className="mt-10 p-6">
                <div className="flex items-center gap-2 text-gray-900 font-bold family-heading text-lg">
                  <Sparkles className="h-5 w-5" />
                  Programme highlights
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <StatPill
                    icon={<ShieldCheck className="h-4 w-4" />}
                    title="Quality-led learning"
                    desc="Guided support with structured outcomes."
                  />
                  <StatPill
                    icon={<Users className="h-4 w-4" />}
                    title="Practical delivery"
                    desc="Applied learning through activities & tasks."
                  />
                  <StatPill
                    icon={<GraduationCap className="h-4 w-4" />}
                    title="Progression focused"
                    desc="Built to support growth and next steps."
                  />
                </div>
              </SoftCard>
            </div>

            {/* RIGHT IMAGE */}
          
              <div className="relative w-full max-w-2xl ml-auto">
                <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden border border-gray-200 shadow-xl">
                  <Image
                    src={programme.image ?? "/edu.png"}
                    alt={programme.title}
                    fill
                    
                    className="object-cover"
                    priority
                  />
                  {/* Premium overlays */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-black/5 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10" />
                </div>

                {/* floating mini-card */}
          
              </div>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="pb-16 md:pb-20 pt-10">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* MAIN */}
            <div className="lg:col-span-2 space-y-6">
              {/* Aims */}
              {aims.length > 0 && (
                <SoftCard className="p-8">
                  <SectionTitle
                    icon={<CheckCircle2 className="h-5 w-5" />}
                    title="Programme Aim"
                    desc="The aim of the programme is to provide students with:"
                  />

                  <ul className="mt-6 space-y-3">
                    {aims.map((a, i) => (
                      <li
                        key={i}
                        className="flex gap-3 rounded-2xl border border-gray-200 bg-[#f6f5f3] p-4"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                        <span className="text-gray-700 leading-relaxed">
                          {a}
                        </span>
                      </li>
                    ))}
                  </ul>
                </SoftCard>
              )}

              {/* Programme Info */}
              <SoftCard className="p-8">
                <SectionTitle
                  icon={<BookOpen className="h-5 w-5" />}
                  title="Programme Information"
                  desc="Assessment and teaching methods are designed to support structured progression."
                />

                <div className="mt-7 grid grid-cols-1 gap-4">
                  {assessment && (
                    <div className="rounded-2xl border border-gray-200 bg-[#f6f5f3] p-6">
                      <p className="text-lg font-bold text-gray-900 font-family-heading ">
                        Course Assessment
                      </p>
                      <p className="mt-3 text-gray-700 leading-relaxed">
                        {assessment}
                      </p>
                    </div>
                  )}

                  {teaching && (
                    <div className="rounded-2xl border border-gray-200 bg-[#f6f5f3] p-6">
                      <p className="text-lg font-bold text-gray-900 font-family-heading">
                        Teaching Method
                      </p>
                      <p className="mt-3 text-gray-700 leading-relaxed">
                        {teaching}
                      </p>
                    </div>
                  )}
                </div>
              </SoftCard>

              {/* Course Structure */}
              <SoftCard className="p-8">
                <SectionTitle
                  icon={<Layers className="h-5 w-5" />}
                  title="Course Structure"
                  desc="This programme covers the following core learning areas."
                />

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[sem1, sem2].map((sem, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-gray-200 bg-[#f6f5f3] p-6"
                    >
                      <p className="text-sm font-semibold text-gray-900">
                        Core Learning Areas
                      </p>
                      <ul className="mt-4 space-y-2 text-gray-700">
                        {sem.map((x) => (
                          <li key={x} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gray-900" />
                            <span>{x}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </SoftCard>

              {/* Related */}
              {related.length > 0 && (
                <div className="pt-2">
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <p className="uppercase tracking-widest text-sm text-gray-600">
                        Explore
                      </p>
                      <h2 className="mt-2 text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900">
                        More programmes
                      </h2>
                      <p className="mt-2 text-gray-600">
                        Discover other options that match your goals.
                      </p>
                    </div>

                    <Link
                      href="/short-courses"
                      className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-800"
                    >
                      Browse all
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                    {related.map((p: any) => (
                      <Link
                        key={p.slug}
                        href={`/short-courses/${p.slug}`}
                        className="group rounded-3xl border border-gray-200 bg-white/80 backdrop-blur p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                      >
                        <p className="text-xs text-gray-500">
                          {getLabelFromTitle(p.title)}
                        </p>
                        <p className="mt-2 font-semibold text-gray-900 group-hover:underline">
                          {p.title}
                        </p>
                        <p className="mt-3 text-sm text-gray-700 line-clamp-3">
                          {p.description}
                        </p>
                        <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-700">
                          View details
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* SIDEBAR */}
            <aside className="space-y-6">
              {/* Quick Facts */}
              <SoftCard className="p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Quick facts</p>
                    <p className="font-bold text-gray-900 text-md">{label}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    "Structured learning plan",
                    "Supportive faculty guidance",
                    "Clear outcomes and activities",
                  ].map((x) => (
                    <div
                      key={x}
                      className="rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3 text-sm text-gray-700"
                    >
                      {x}
                    </div>
                  ))}
                </div>

                
              </SoftCard>

              {/* Sticky CTA */}
              <div
                id="enquire"
                className="rounded-3xl border border-gray-200 bg-black p-7 text-white shadow-lg lg:sticky lg:top-24"
              >
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                  <BadgeCheck className="h-4 w-4 text-red-400" />
                  Admissions support
                </p>

                <h3 className="mt-5 text-xl font-extrabold tracking-tight">
                  Enquire about this programme
                </h3>
                <p className="mt-3 text-white/80 text-sm leading-relaxed">
                  Share your background and goals — we’ll guide you to the best
                  pathway and next steps.
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    href="/contact"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] focus:outline-none focus:ring-4 focus:ring-red-600/20"
                  >
                    Contact Admissions
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/short-courses"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    View all programmes
                  </Link>
                </div>

              
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}


