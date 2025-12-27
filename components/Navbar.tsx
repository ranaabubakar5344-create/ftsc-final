"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight, Megaphone, Phone, Mail ,Navigation } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "About Us", href: "/about" },
  { name: "Programmes", href: "/short-courses" },
  { name: "Online Admission Form", href: "/admisionform" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = useMemo(
    () => (href: string) => pathname === href,
    [pathname]
  );

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      {/* Announcement Bar */}
      <div className="bg-black text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-white/90">
            <Megaphone className="h-4 w-4 text-red-400" />
            <span className="font-semibold">Admissions open</span>
            <span className="hidden sm:inline text-white/70">
    Apply online, or call us directly for any queries.
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5 text-white/80">
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+971 6748 8432
</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>admissions@ftcglobal.ae</span>
            </span>
          </div>

      

<Link
  href="https://maps.app.goo.gl/vPnFuATLQxPq5xMT9"
  target="_blank"
  className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-semibold text-white transition hover:bg-white/15"
>
  
  <Navigation className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
Plan Your Visit
</Link>

        </div>
      </div>

      {/* Main Nav */}
      <div
        className={[
          "transition-all",
          scrolled
            ? "bg-white"
            : "bg-white",
        ].join(" ")}
      >
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link rel="preload"  href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="FTC Global Logo"
              width={250}
              height={60}
              className={[
                "object-contain transition-all duration-300",
                scrolled ? "h-10 w-auto" : "h-12 w-auto",
              ].join(" ")}
              priority
              unoptimized
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2">
            <ul className="flex items-center gap-1 rounded-full border border-gray-200 bg-white/80 p-1 shadow-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={[
                      "px-4 py-2 text-sm font-semibold rounded-full transition",
                      isActive(link.href)
                        ? "bg-red-600 text-white shadow-sm"
                        : "text-gray-900 hover:bg-gray-50",
                    ].join(" ")}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="ml-3 flex items-center gap-2">
              <Link
                href="https://portal.ftcglobal.ae/login/index.php"
                target="_blank"
                className="inline-flex items-center justify-center rounded-xl border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
              >
                Study Portal
              </Link>

              <Link
                href="/admisionform"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025] focus:outline-none focus:ring-4 focus:ring-red-600/20"
              >
                Apply Online
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white/80 text-gray-900 shadow-sm transition hover:bg-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={[
            "lg:hidden overflow-hidden transition-all duration-300",
            open ? "max-h-[520px]" : "max-h-0",
          ].join(" ")}
        >
          <div className="mx-auto max-w-7xl px-6 pb-6">
            <div className="rounded-2xl border border-gray-200 bg-white/90 backdrop-blur p-4 shadow-sm">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={[
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition",
                        isActive(link.href)
                          ? "bg-red-600 text-white"
                          : "text-gray-900 hover:bg-gray-50",
                      ].join(" ")}
                    >
                      {link.name}
                      <ArrowRight className="h-4 w-4 opacity-70" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 grid grid-cols-1 gap-2">
                <Link
                  href="https://portal.ftcglobal.ae/login/index.php"
                  target="_blank"
                  className="inline-flex items-center justify-center rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
                >
                  Study Portal
                </Link>

                <Link
                  href="/admisionform"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025]"
                >
                  Apply Online
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

             
            </div>
          </div>
        </div>
      </div>

      {/* Spacer for fixed header (announcement + nav) */}
      <div className="h-[104px] lg:h-[108px]" />
    </header>
  );
}
