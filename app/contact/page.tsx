// app/contact/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquareText,
} from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  // Demo-only handler (no backend). Replace with your API route later.
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // simulate request
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    alert("Message sent! (demo)");
    e.currentTarget.reset();
  };

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#8b0020] to-[#b5002a] text-white">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="flex flex-col gap-6">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs tracking-widest uppercase text-white/90">
              <MessageSquareText className="h-4 w-4" />
              Contact FTC
            </p>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Let’s Talk About Your
              <br className="hidden md:block" /> Training & Career Goals
            </h1>

            <p className="max-w-2xl text-white/90 leading-7">
              FTC – Future Training and Services Center is here to help. Send us a
              message and our team will respond as soon as possible.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/programs"
                className="rounded-xl bg-yellow-400 px-6 py-3 font-bold text-black shadow-lg hover:bg-yellow-300 transition"
              >
                Explore Programs
              </Link>
              <a
                href="#contact-form"
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-bold text-white hover:bg-white/15 transition"
              >
                Send a Message
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* LEFT: Cards */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-extrabold text-gray-900">
                Contact Information
              </h2>
              <p className="mt-3 text-gray-600 leading-7">
               Fill out the form to
                contact our team directly.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <InfoCard
                  icon={<Phone className="h-5 w-5" />}
                  title="Phone"
                  value="+971 6748 8432"
                />
                <InfoCard
                  icon={<Mail className="h-5 w-5" />}
                  title="Email"
                  value="info@ftc-training.com"
                />
                <InfoCard
                  icon={<MapPin className="h-5 w-5" />}
                  title="Location"
                  value="Al Bustan - Ajman, United Arab Emirates

"
                />
                <InfoCard
                  icon={<Clock className="h-5 w-5" />}
                  title="Working Hours"
                  value="Mon – Sat, 9:00 AM – 6:00 PM"
                />
              </div>

             
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Find Us on the Map
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                   Sheikh Rashid Bin Humeed St - Al Bustan - ليوارة 1 - Ajman, United Arab Emirates                </p>
              </div>

          
              <iframe
                title="FTC Map"
                className="h-[320px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3603.883431339997!2d55.44117727517076!3d25.40871227757542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5749bbf54923%3A0x77d6d20a94b2e0e1!2sFuture%20Training%20Services%20%26%20Center!5e0!3m2!1sen!2sae!4v1766565661871!5m2!1sen!2sae" 
              />
            </div>
          </div>

          {/* RIGHT: Form */}
          <div
            id="contact-form"
            className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
          >
            {/* subtle gradient top */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-[#8b0020]/10 to-[#b5002a]/10" />

            <div className="relative p-7 md:p-10">
              <h2 className="text-2xl font-extrabold text-gray-900">
                Send Us a Message
              </h2>
              <p className="mt-3 text-gray-600 leading-7">
                Fill in your details and we’ll get back to you shortly.
              </p>

              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Full Name" name="name" placeholder="Your name" />
                  <Field
                    label="Phone"
                    name="phone"
                    placeholder="+971 ..."
                    type="tel"
                  />
                </div>

                <Field
                  label="Email"
                  name="email"
                  placeholder="Your email address"
                  type="email"
                />

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Write your message..."
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#b5002a] focus:ring-4 focus:ring-[#b5002a]/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#b5002a] px-6 py-4 font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Send className="h-5 w-5" />
                </button>

              </form>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-gray-50 p-8 md:p-10 border border-gray-200">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-gray-900">
                Prefer WhatsApp or a Call?
              </h3>
              <p className="mt-2 text-gray-600">
                Reach us instantly and we’ll guide you to the right program.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+971000000000"
                className="rounded-xl bg-white px-6 py-3 font-bold text-gray-900 shadow-sm ring-1 ring-gray-200 hover:shadow-md transition"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/971000000000"
                className="rounded-xl bg-yellow-400 px-6 py-3 font-bold text-black shadow-sm hover:bg-yellow-300 transition"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Small reusable components */
function InfoCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 hover:shadow-md transition">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#b5002a]/10 text-[#b5002a]">
          {icon}
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">{title}</p>
          <p className="mt-1 text-sm text-gray-600">{value}</p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-800">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#b5002a] focus:ring-4 focus:ring-[#b5002a]/10"
      />
    </div>
  );
}
