"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BadgeCheck,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  BookOpen,
  Layers,
  Building2,
  HelpCircle,
} from "lucide-react";
// type Programme = {
//   title: string;
//   eduqualLevel: "EDUQUAL LEVEL 3" | "EDUQUAL LEVEL 4" | "EDUQUAL LEVEL 5";
//   type: "Training" | "Certificate";
//   description: string;
//   slug: string;
//   icon?: "business" | "creative" | "psychology" | "cyber" | "media" | "foundation";
//   image?: string; 
// };
export type Programme = {
  title: string;
  eduqualLevel: "EDUQUAL LEVEL 3" | "EDUQUAL LEVEL 4" | "EDUQUAL LEVEL 5";
  type: "Training" | "Certificate";
  description: string;
  slug: string;

  icon?: "business" | "creative" | "psychology" | "cyber" | "media" | "foundation";
  image?: string;

  /* ✅ OPTIONAL FIELDS (VERY IMPORTANT) */
  aims?: string[];

  programmeInformation?: {
    courseAssessment?: string;
    teachingMethod?: string;
  };

  courseStructure?: {
    semester1?: string[];
    semester2?: string[];
  };
};


const programmes: Programme[] = [
  {
    eduqualLevel: "EDUQUAL LEVEL 3",
    type: "Certificate",
    title: "Certificate in International Foundation Studies",
    slug: "international-foundation-studies",
    icon: "foundation",

    description:
      "A strong academic foundation designed to support progression into higher-level study and career pathways.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 4",
    type: "Certificate",
    title: "Certificate in Business and Management",
    slug: "certificate-business-management",
    icon: "business",
    description:
      "Core business knowledge, management fundamentals, and practical workplace-ready understanding.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 4",
    type: "Certificate",
    title: "Certificate in Creative and Computing",
    slug: "certificate-creative-computing",
    icon: "creative",
    description:
      "Explore computing through creativity—digital tools, problem-solving, and foundational technical skills learning.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 4",
    type: "Certificate",
    title: "Certificate in Psychology",
    slug: "certificate-psychology",
    icon: "psychology",
    description:
      "Introduction to psychology concepts, human behavior, and the key themes used in academic and applied settings.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 4",
    type: "Certificate",
    title: "Certificate in Cyber Security",
    slug: "certificate-cyber-security",
    icon: "cyber",
    description:
      "Essential cyber security concepts, risk awareness, and practical approaches to staying safe in digital environments.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 4",
    type: "Certificate",
    title: "Certificate in Creative Media",
    slug: "creative-media-l4",
    icon: "media",
    description:
      "Digital storytelling, content creation, and creative media fundamentals for modern communication industries.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 5",
    type: "Training",
    title: "Training in Business Management",
    slug: "business-management-l5",
    icon: "business",
    description:
      "Advance your management capability with strategy, operations, leadership, and practical business planning.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 5",
    type: "Training",
    title: "Training in Creative Computing",
    slug: "creative-computing-l5",
    icon: "creative",
    description:
      "Deeper, project-led learning in computing—build confidence through applied creative and technical outcomes.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 5",
    type: "Training",
    title: "Training in Psychology",
    slug: "diploma-psychology",
    icon: "psychology",
    description:
      "Broader understanding of psychology themes with structured learning designed for academic progression.",
  },
  {
    eduqualLevel: "EDUQUAL LEVEL 5",
    type: "Training",
    title: "Training in Cyber Security",
    slug: "diploma-cyber-security",
    icon: "cyber",
    description:
      "A higher-level qualification for learners seeking stronger cyber knowledge with applied, structured study.",
  },
];

const LEVELS = ["All", "EDUQUAL LEVEL 3", "EDUQUAL LEVEL 4", "EDUQUAL LEVEL 5"] as const;

function IconForProgramme(icon?: Programme["icon"]) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "business":
      return <Building2 className={cls} />;
    case "creative":
      return <Sparkles className={cls} />;
    case "psychology":
      return <BookOpen className={cls} />;
    case "cyber":
      return <ShieldCheck className={cls} />;
    case "media":
      return <Layers className={cls} />;
    case "foundation":
      return <GraduationCap className={cls} />;
    default:
      return <BadgeCheck className={cls} />;
  }
}

function levelChipClasses(active: boolean) {
  return active
    ? "bg-black text-white border-black"
    : "bg-white text-gray-800 border-gray-300 hover:border-black hover:bg-gray-50";
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* <div className="mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-red-600 to-black/80" /> */}
      <div className="h-4 w-40 rounded bg-gray-200 animate-pulse" />
      <div className="mt-3 h-6 w-3/4 rounded bg-gray-200 animate-pulse" />
      <div className="mt-4 h-16 w-full rounded bg-gray-200 animate-pulse" />
      <div className="mt-6 h-10 w-full rounded-lg bg-gray-200 animate-pulse" />
    </div>
  );
}

export default function ProgrammesPremiumPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All");
  const [isFiltering, setIsFiltering] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programmes.filter((p) => {
      const matchLevel = level === "All" || p.eduqualLevel === level;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchLevel && matchQ;
    });
  }, [query, level]);

  return (
    <main className="bg-[#f6f5f3]">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-red-600/20 blur-3xl" />
          <div className="absolute -bottom-44 -left-40 h-[28rem] w-[28rem] rounded-full bg-black/10 blur-3xl" />
        </div>

        <div className="relative container mx-auto px-6 md:px-12 lg:px-24 pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
  {/* LEFT: TEXT */}
  <div className="max-w-3xl">
    <p className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-sm text-gray-700 shadow-sm">
      <BadgeCheck className="h-4 w-4 text-red-600" />
      EDUQUAL Accredited Programmes
    </p>

    <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">
      Premium, recognised qualifications built for academic and career progression.
    </h1>

   <p className="mt-5 text-lg text-gray-700 leading-relaxed">
  Explore our Certificate and Training programmes — structured pathways designed to build confidence, practical skills, and career progression.
</p>


    {/* chips */}
    <div className="mt-8 flex flex-wrap gap-3">
      <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-gray-700 border border-gray-200 shadow-sm">
        <GraduationCap className="h-4 w-4 text-black" />
        Clear progression levels
      </div>
      <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-gray-700 border border-gray-200 shadow-sm">
        <ShieldCheck className="h-4 w-4 text-black" />
        Quality learning framework
      </div>
      <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-gray-700 border border-gray-200 shadow-sm">
        <Sparkles className="h-4 w-4 text-black" />
        Modern, career-ready topics
      </div>
    </div>

    {/* buttons */}
    <div className="mt-10 flex flex-col sm:flex-row gap-3">
      <Link
        href="#programmes"
        className="group inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] focus:outline-none focus:ring-4 focus:ring-[#b5002a]/30"
      >
        Browse Programmes
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>

      <Link
        href="#enquire"
        className="inline-flex items-center justify-center rounded-lg border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
      >
        Enquire Now
      </Link>
    </div>
  </div>

  

      {/* RIGHT IMAGE ONLY */}
  <div className="relative w-full max-w-2xl ml-auto aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-gray-200">
    <Image
      src="/boys-girls-graduation.webp"
      alt="short courses hero"
      fill
      className="object-cover"
      priority
      
    />
  </div>

      
    </div>
  </div>

      </section>

    <section className="sticky top-25 z-30 bg-white shadow-sm">
  <div className="container mx-auto px-6 md:px-12 lg:px-24 py-5">
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

      {/* Left: Title */}
      <div className="hidden lg:block">
        <p className="text-sm text-gray-500">        Explore learning opportunities</p>
        <h3 className="text-xl font-bold text-gray-900">
  
Find the right certificate or training programme for you

        </h3>
      </div>

      {/* Search */}
      <div className="relative w-full lg:max-w-md">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsFiltering(true);
            window.setTimeout(() => setIsFiltering(false), 200);
          }}
          placeholder="Search certificates or training programmes"
          className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50
                     text-gray-900 placeholder:text-gray-400
                     outline-none transition
                     focus:bg-white focus:border-black focus:ring-2 focus:ring-black/10"
        />
      </div>

    </div>
  </div>
</section>


            {/* <div className="flex flex-wrap gap-2">
              {LEVELS.map((l) => {
                const active = level === l;
                return (
                  <button
                    key={l}
                    onClick={() => {
                      setLevel(l);
                      setIsFiltering(true);
                      window.setTimeout(() => setIsFiltering(false), 200);
                    }}
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition ${levelChipClasses(
                      active
                    )}`}
                  >
                    {l === "All" ? "ALL PROGRAMMES" : l}
                  </button>
                );
              })}
            </div> */}
         

      {/* PROGRAMMES GRID */}
      <section id="programmes" className="py-14 md:py-16">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="uppercase tracking-widest text-sm text-gray-600">Programmes</p>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Choose your EDUQUAL pathway
              </h2>
              <p className="mt-4 text-gray-700 ">
                Filter by level to quickly find the best fit. Each programme is presented
                clearly for easy comparison.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                <BadgeCheck className="h-4 w-4 text-red-600" />
                {filtered.length} programme{filtered.length === 1 ? "" : "s"} found
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isFiltering
              ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              : filtered.map((p) => (
                  <article
                    key={p.slug}
                    className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* premium toptv5trip */}
                    {/* <div className="mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-red-600 to-black/80" /> */}

                    {/* soft glass highlight */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                      <div className="absolute -top-24 -left-24 h-60 w-60 rounded-full bg-black/5 blur-3xl" />
                    </div>

                    <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-red-600/10 blur-2xl opacity-0 transition group-hover:opacity-100" />

                    <div className="relative flex items-start justify-between gap-4">
                      <div>
                      

                        <h3 className="mt-3 font-heading text-xl font-bold">
                          {p.title}
                        </h3>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-900 shadow-sm">
                        {IconForProgramme(p.icon)}
                      </div>
                    </div>

                    <p className="relative mt-4 text-gray-700 leading-relaxed">
                      {p.description}
                    </p>

                    <div className="relative mt-6 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                        {p.type}
                      </span>

                      <Link
                        href={`/short-courses/${p.slug}`}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-800"
                      >
                        View details
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>

                    <div className="relative mt-5">
                      <Link
                        href="#enquire"
                        className="inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] focus:outline-none focus:ring-4 focus:ring-[#b5002a]/30"
                      >
                        Enquire Now
                      </Link>
                    </div>
                  </article>
                ))}
          </div>

          {filtered.length === 0 && !isFiltering && (
            <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
              <p className="text-lg font-semibold text-gray-900">No results found</p>
              <p className="mt-2 text-gray-600">
                Try another keyword or switch to a different EDUQUAL level.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-14 md:py-16 bg-white border-y border-gray-200">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase tracking-widest text-sm text-gray-600">
                Why Choose Us
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Built on quality, clarity, and progression
              </h2>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Our EDUQUAL programmes are designed around clear learning outcomes and structured pathways, supporting learners in progressing confidently through each level of study.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-gray-200 p-5 shadow-sm">
                  <p className="text-3xl font-bold">3</p>
                  <p className="mt-1 text-sm text-gray-600">EDUQUAL Levels</p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-5 shadow-sm">
                  <p className="text-3xl font-bold">{programmes.length}</p>
                  <p className="mt-1 text-sm text-gray-600">Programmes</p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-5 shadow-sm">
                  <p className="text-3xl font-bold">100%</p>
                  <p className="mt-1 text-sm text-gray-600">Clear Progression Pathways</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  title: "Recognised Qualifications",
                  desc: "Our programmes are aligned with EDUQUAL standards, supporting academic and professional progression.",
                  icon: <Sparkles className="h-5 w-5" />,
                },
                {
                  title: "Clear Progression Routes",
                  desc: "Our certificate and training programmes are designed to build practical skills that support career development and future learning",
                  icon: <Search className="h-5 w-5" />,
                },
                {
                  title: "Learner-Focused Delivery",
                  desc: "Teaching and support are designed to help learners understand concepts clearly and apply knowledge effectively.",
                  icon: <BadgeCheck className="h-5 w-5" />,
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-gray-200 bg-[#f6f5f3] p-6 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-gray-200 shadow-sm">
                      {f.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 ">{f.title}</p>
                      <p className="mt-2 text-gray-700">{f.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-16">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl">
            <p className="uppercase tracking-widest text-sm text-gray-600">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Common questions
            </h2>
            <p className="mt-4 text-gray-700">
              Below are answers to some common questions to help you better understand our EDUQUAL programmes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[
              {
                q: "How do your programmes differ in learning outcomes?",
                a: "Programmes differ in scope and complexity, allowing learners to choose options that best match their experience, goals, and career aspirations..",
              },
              {
                q: "Do you provide guidance on which programme to choose?",
                a: "Yes. Share your background and goals through enquiry, and our team will recommend the best pathway.",
              },
              {
                q: "Are these qualifications internationally recognised?",
                a: "These programmes are aligned with EDUQUAL accreditation frameworks. Recognition may vary by institution/employer, so always confirm with your target destination.",
              },
              {
                q: "How do I enrol or enquire?",
                a: "Click “Enquire Now” and we’ll contact you with details, entry requirements, schedule and next steps.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-gray-50">
                      <HelpCircle className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-gray-900">{item.q}</span>
                  </div>
                  <span className="text-gray-500 group-open:rotate-180 transition">⌄</span>
                </summary>
                <p className="mt-4 text-gray-700 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="enquire" className="py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-black p-10 md:p-14 text-white shadow-lg">
            <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-red-600/30 blur-3xl" />
            <div className="relative max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                <BadgeCheck className="h-4 w-4 text-red-400" />
                Speak to our admissions team
              </p>

              <h2 className="mt-5 text-3xl md:text-4xl font-bold">
                Need help choosing the right level?
              </h2>

              <p className="mt-4 text-white/80 leading-relaxed">
                Share your goals and background — we’ll guide you to the best EDUQUAL pathway.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] focus:outline-none focus:ring-4 focus:ring-[#b5002a]/30"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/short-courses"
                  className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  View all programmes
                </Link>
               
                
                      </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
