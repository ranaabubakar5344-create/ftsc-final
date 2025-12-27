import Link from "next/link";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="relative bg-[#7a001c] text-white overflow-hidden">
      {/* WAVE */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="h-20 w-full fill-[#b5002a]"
        >
          <path d="M0,0V46.29c47.79,22,103.59,29,158,17.39C230.91,48,284,7.06,339.28,0c54.56-7,104.13,22.94,158.2,39.57C585.42,64,647.27,57,703.82,35.74c54.31-20.44,104.47-58,158.73-56.39,54.19,1.61,104.06,41.77,158.45,53.13C1113.46,52.74,1167.1,36,1200,24V0Z" />
        </svg>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-16">
        {/* TOP CTA */}
        <div className="mb-16 rounded-3xl bg-white/10 backdrop-blur-xl p-10 text-center shadow-2xl border border-white/20">
          <h3 className="text-3xl font-extrabold">
            Build Your Future with FTC
          </h3>
          <p className="mt-4 text-white/90 max-w-2xl mx-auto">
            FTC – Future Training and Services Center empowers learners with
            industry-driven training, professional skills, and career-focused programs.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-8 rounded-xl bg-yellow-400 px-10 py-4 font-bold text-black shadow-lg hover:bg-yellow-300 hover:scale-105 transition"
          >
            Get Started Today
          </Link>
        </div>

        {/* MAIN GRID */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div>
   <div className="mt-6 flex justify-center">
  <Image
    src="/logo-white.png"
    alt="FTC Logo"
    width={280}
    height={100}
    className="object-contain"
  />
</div>

          </div>

          {/* LINKS */}
          <div>
            <h5 className="text-lg font-bold mb-4">Explore</h5>
            <ul className="space-y-3 text-md font-bold font-family-['Poppins'] ">
              {["Home", "About Us", "Programs", "Admissions", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/short-courses"
                      className="group inline-flex items-center gap-2 hover:text-yellow-300 transition"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-400 scale-0 group-hover:scale-100 transition" />
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* PROGRAMS */}
          <div>
            <h5 className="text-lg font-bold mb-4">Programs</h5>
            <ul className="space-y-3 text-md text-white font-bold  leading-relaxed">
              <li>Professional Training</li>
              <li>Corporate Development</li>
              <li>Skill Enhancement</li>
              <li>Career Advancement</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h5 className="text-lg font-bold mb-4">Connect</h5>
            <p className="text-md text-white font-bold leading-relaxed">
              4th Floor,Masfout Plaza A,117/1, Sheikh Rashid Bin Humaid Al Nuaimi Street,Liwara 1 Ajman United Arab Emirates <br />
               +971 6748 8432<br />
               info@ftc-training.com
            </p>

            {/* SOCIAL */}
            <div className="mt-6 flex gap-4">
              {["f","in"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lg hover:bg-yellow-400 hover:text-black transition hover:scale-110"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 border-t border-white/20 pt-8 text-center text-sm text-white/70">
          © {new Date().getFullYear()} FTC – Future Training and Services Center. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
