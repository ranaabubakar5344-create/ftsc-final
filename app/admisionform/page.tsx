"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  BookOpen,
  Clock3,
  ArrowRight,
} from "lucide-react";

type FormState = {
  // Applicant
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  nationality: string;

  // Contact
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  country: string;

  // Programme
  programme: string;
  intake: string;
  mode: string;

  // Education
  highestQualification: string;
  institute: string;
  year: string;

  // Consent
  consent: boolean;
  marketing: boolean;
};

const PROGRAMMES = [
  "Certificate in Business & Management",
  "Creative Computing & Digital Innovation",
  "Certificate in Psychology",
  "Certificate in Cyber Security",
  "Certificate in Creative Media",
  "International Foundation (Training Pathway)",
] as const;

const INTAKES = ["January", "April", "September"] as const;
const MODES = ["Day", "Evening", "Weekend"] as const;

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-gray-900">{children}</p>;
}

function Helper({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-sm text-gray-600">{children}</p>;
}

function CardTitle({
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
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 shadow-sm">
        {icon}
      </div>
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h2>
        {desc ? <p className="mt-2 text-gray-700">{desc}</p> : null}
      </div>
    </div>
  );
}

function Pill({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm">
      {icon}
      {text}
    </span>
  );
}

export default function OnlineAdmissionFormPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitting, setSubmitting] = useState(false);

  // ✅ success modal state
  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    nationality: "",

    email: "",
    phone: "",
    whatsapp: "",
    address: "",
    city: "",
    country: "",

    programme: "",
    intake: "",
    mode: "",

    highestQualification: "",
    institute: "",
    year: "",

    consent: false,
    marketing: false,
  });

  const progress = useMemo(() => {
    const map = { 1: 25, 2: 50, 3: 75, 4: 100 } as const;
    return map[step];
  }, [step]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((p) => ({ ...p, [key]: value }));

  const StepChip = ({ n, label }: { n: number; label: string }) => {
    const active = n === step;
    const done = n < step;
    return (
      <div
        className={[
          "flex items-center gap-3 rounded-2xl border px-4 py-3 transition",
          active ? "border-black bg-white shadow-sm" : "border-gray-200 bg-white/60",
        ].join(" ")}
      >
        <div
          className={[
            "h-9 w-9 rounded-xl flex items-center justify-center border",
            done
              ? "border-green-200 bg-green-50 text-green-700"
              : active
              ? "border-black bg-black text-white"
              : "border-gray-200 bg-gray-50 text-gray-700",
          ].join(" ")}
        >
          {done ? <CheckCircle2 className="h-5 w-5" /> : <span>{n}</span>}
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-gray-900">{label}</p>
          <p className="text-xs text-gray-600">{done ? "Completed" : active ? "In progress" : "Next"}</p>
        </div>
      </div>
    );
  };

  function next() {
    setStep((s) => (s === 4 ? 4 : ((s + 1) as any)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function back() {
    setStep((s) => (s === 1 ? 1 : ((s - 1) as any)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    // TODO: replace with your API endpoint
    // await fetch("/api/admission", { method: "POST", body: JSON.stringify(form) });

    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);

    // ✅ show beautiful modal instead of alert
    setShowSuccess(true);

    // optional auto close
    setTimeout(() => setShowSuccess(false), 3500);
  }

  return (
    <main className="bg-[#f6f5f3]">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-red-600/15 blur-3xl" />
          <div className="absolute -bottom-48 -left-44 h-[30rem] w-[30rem] rounded-full bg-black/10 blur-3xl" />
        </div>

        <div className="relative container mx-auto px-6 md:px-12 lg:px-24 pt-14 md:pt-18 pb-10">
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Online Admission Form</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* LEFT */}
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-sm text-gray-700 shadow-sm">
                <BadgeCheck className="h-4 w-4 text-red-600" />
                Fast • Secure • Guided application
              </p>

              <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-tight text-gray-900">
                Online Admission Form
              </h1>

              <p className="mt-5 text-lg text-gray-700 leading-relaxed">
                Submit your application in a few minutes. Your information stays private, and our team will
                contact you with the next steps.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Pill icon={<ShieldCheck className="h-4 w-4 text-black" />} text="Secure submission" />
                <Pill icon={<Clock3 className="h-4 w-4 text-black" />} text="Takes ~5–7 minutes" />
                <Pill icon={<GraduationCap className="h-4 w-4 text-black" />} text="Admissions support" />
              </div>

              {/* Progress */}
              <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-gray-900">Progress</p>
                  <p className="text-sm text-gray-600">{progress}%</p>
                </div>
                <div className="mt-3 h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full bg-red-600" style={{ width: `${progress}%` }} />
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <StepChip n={1} label="Personal details" />
                  <StepChip n={2} label="Contact info" />
                  <StepChip n={3} label="Programme selection" />
                  <StepChip n={4} label="Final confirmation" />
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
              <CardTitle icon={<BookOpen className="h-5 w-5" />} title="Need help?" desc="If you’re not sure what to choose, we’ll guide you." />

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3">
                  <Mail className="h-4 w-4 text-gray-700" />
                  <p className="text-sm text-gray-700">
                    Email: <span className="font-semibold text-gray-900">info@ftc-training.com</span>
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3">
                  <Phone className="h-4 w-4 text-gray-700" />
                  <p className="text-sm text-gray-700">
                    Phone: <span className="font-semibold text-gray-900">+971 6748 8432</span>
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3">
                  <MapPin className="h-4 w-4 text-gray-700" />
                  <p className="text-sm text-gray-700">
                    Visit: <span className="font-semibold text-gray-900">4th Floor,Masfout Plaza A,117/1, Sheikh Rashid Bin Humaid Al Nuaimi Street,Liwara 1 Ajman United Arab Emirates</span>
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="pb-16 md:pb-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* MAIN FORM */}
            <div className="lg:col-span-2 space-y-6">
              {/* STEP 1 */}
              {step === 1 && (
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                  <CardTitle icon={<User className="h-5 w-5" />} title="Personal details" desc="Tell us about the applicant." />

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <FieldLabel>First name</FieldLabel>
                      <input
                        value={form.firstName}
                        onChange={(e) => update("firstName", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="Enter first name"
                        required
                      />
                    </div>

                    <div>
                      <FieldLabel>Last name</FieldLabel>
                      <input
                        value={form.lastName}
                        onChange={(e) => update("lastName", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="Enter last name"
                        required
                      />
                    </div>

                    <div>
                      <FieldLabel>Gender</FieldLabel>
                      <select
                        value={form.gender}
                        onChange={(e) => update("gender", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        required
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                    </div>

                    <div>
                      <FieldLabel>Date of birth</FieldLabel>
                      <input
                        type="date"
                        value={form.dob}
                        onChange={(e) => update("dob", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <FieldLabel>Nationality</FieldLabel>
                      <input
                        value={form.nationality}
                        onChange={(e) => update("nationality", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="e.g. UAE, Pakistan, India, Philippines..."
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                  <CardTitle icon={<Mail className="h-5 w-5" />} title="Contact information" desc="Where should we contact you?" />

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <FieldLabel>Email</FieldLabel>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="name@email.com"
                        required
                      />
                    </div>

                    <div>
                      <FieldLabel>Phone</FieldLabel>
                      <input
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="+971 ..."
                        required
                      />
                    </div>

                    <div>
                      <FieldLabel>WhatsApp (optional)</FieldLabel>
                      <input
                        value={form.whatsapp}
                        onChange={(e) => update("whatsapp", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="+971 ..."
                      />
                    </div>

                    <div>
                      <FieldLabel>City</FieldLabel>
                      <input
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="City"
                        required
                      />
                    </div>

                    <div>
                      <FieldLabel>Country</FieldLabel>
                      <input
                        value={form.country}
                        onChange={(e) => update("country", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="Country"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <FieldLabel>Address</FieldLabel>
                      <input
                        value={form.address}
                        onChange={(e) => update("address", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="Street, building, area..."
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                  <CardTitle icon={<GraduationCap className="h-5 w-5" />} title="Programme selection" desc="Choose what you want to apply for." />

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <FieldLabel>Programme</FieldLabel>
                      <select
                        value={form.programme}
                        onChange={(e) => update("programme", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        required
                      >
                        <option value="">Select programme</option>
                        {PROGRAMMES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      <Helper>Don’t worry — you can change this later with our admissions team.</Helper>
                    </div>

                    <div>
                      <FieldLabel>Preferred intake</FieldLabel>
                      <select
                        value={form.intake}
                        onChange={(e) => update("intake", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        required
                      >
                        <option value="">Select intake</option>
                        {INTAKES.map((x) => (
                          <option key={x} value={x}>
                            {x}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <FieldLabel>Study mode</FieldLabel>
                      <select
                        value={form.mode}
                        onChange={(e) => update("mode", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        required
                      >
                        <option value="">Select mode</option>
                        {MODES.map((x) => (
                          <option key={x} value={x}>
                            {x}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2 rounded-2xl border border-gray-200 bg-[#f6f5f3] p-6">
                      <div className="flex items-start gap-3">
                        <CalendarDays className="h-5 w-5" />
                        <div>
                          <p className="font-semibold text-gray-900">Next steps</p>
                          <p className="mt-2 text-gray-700">
                            After you submit, we’ll confirm entry requirements, schedule, and available batches.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <FieldLabel>Highest qualification</FieldLabel>
                      <input
                        value={form.highestQualification}
                        onChange={(e) => update("highestQualification", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="e.g. High school, Diploma, Bachelor..."
                        required
                      />
                    </div>
                    <div>
                      <FieldLabel>Institute / School</FieldLabel>
                      <input
                        value={form.institute}
                        onChange={(e) => update("institute", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="Institute name"
                        required
                      />
                    </div>
                    <div>
                      <FieldLabel>Year completed</FieldLabel>
                      <input
                        value={form.year}
                        onChange={(e) => update("year", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder="e.g. 2023"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4 (Final Confirmation) */}
              {step === 4 && (
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                  <CardTitle
                    icon={<BadgeCheck className="h-5 w-5" />}
                    title="Final confirmation"
                    desc="Please confirm your details before submitting."
                  />

                  <div className="mt-8 space-y-4">
                    <label className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4"
                        checked={form.consent}
                        onChange={(e) => update("consent", e.target.checked)}
                        required
                      />
                      <div>
                        <p className="font-semibold text-gray-900">I confirm the information provided is correct.</p>
                        <p className="mt-1 text-sm text-gray-600">
                          You can be contacted for admissions processing and verification.
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4"
                        checked={form.marketing}
                        onChange={(e) => update("marketing", e.target.checked)}
                      />
                      <div>
                        <p className="font-semibold text-gray-900">Send me updates (optional)</p>
                        <p className="mt-1 text-sm text-gray-600">
                          Get announcements about new programmes, intakes, and offers.
                        </p>
                      </div>
                    </label>
                  </div>

                  <div className="mt-8 rounded-2xl border border-gray-200 bg-[#f6f5f3] p-6">
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="h-5 w-5" />
                      <div>
                        <p className="font-semibold text-gray-900">Privacy</p>
                        <p className="mt-2 text-gray-700">
                          We only use your details to process your application and provide admissions support.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTIONS */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={back}
                  className="inline-flex items-center justify-center rounded-xl border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 disabled:opacity-50"
                  disabled={step === 1 || submitting}
                >
                  Back
                </button>

                <div className="flex items-center gap-3">
                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={next}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-gray-900"
                    >
                      Continue
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] disabled:opacity-60"
                    >
                      {submitting ? "Submitting..." : "Submit application"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* SIDEBAR */}
            <aside className="space-y-6">
              <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm lg:sticky lg:top-24">
                <CardTitle icon={<BadgeCheck className="h-5 w-5" />} title="Application summary" desc="A quick preview of what you selected." />

                <div className="mt-6 space-y-3">
                  <div className="rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3">
                    <p className="text-xs text-gray-600">Applicant</p>
                    <p className="font-semibold text-gray-900">
                      {form.firstName || form.lastName ? `${form.firstName} ${form.lastName}` : "—"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3">
                    <p className="text-xs text-gray-600">Programme</p>
                    <p className="font-semibold text-gray-900">{form.programme || "—"}</p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3">
                    <p className="text-xs text-gray-600">Intake & mode</p>
                    <p className="font-semibold text-gray-900">
                      {form.intake || form.mode ? `${form.intake || "—"} • ${form.mode || "—"}` : "—"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-[#f6f5f3] px-4 py-3">
                    <p className="text-xs text-gray-600">Contact</p>
                    <p className="font-semibold text-gray-900">{form.email || "—"}</p>
                    <p className="text-sm text-gray-700">{form.phone || ""}</p>
                  </div>
                </div>

                

                <Link
                  href="/contact"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
                >
                  Prefer to talk first? Contact us
                </Link>
              </div>
            </aside>
          </form>
        </div>
      </section>

      {/* ✅ BEAUTIFUL SUCCESS MODAL (Tailwind only) */}
      {showSuccess && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowSuccess(false)}
          />

          <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl border border-gray-200 animate-[pop_.18s_ease-out]">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 border border-green-200">
                <svg className="h-6 w-6 text-green-600" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>u
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">Application Submitted</h3>
                <p className="mt-2 text-gray-600">
                  Thank you! Our admissions team will contact you shortly.
                </p>

            

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowSuccess(false)}
                    className="flex-1 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-[#9e0025] transition"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSuccess(false)}
                    className="flex-1 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>

          <style jsx>{`
            @keyframes pop {
              from {
                transform: scale(0.96);
                opacity: 0;
              }
              to {
                transform: scale(1);
                opacity: 1;
              }
            }
          `}</style>
        </div>
      )}
    </main>
  );
}
