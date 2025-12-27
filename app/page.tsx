// app/page.tsx
import Image from "next/image";
import AdvancedSlider from "@/components/HeroSlider";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import WCU from "@/components/WCU";
import Faq from "@/components/Faq";
import FeatureCardsSlider from "@/components/FeatureCardsSlider";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
const slides = [
  {
    id: 1,
    title: "Building the Leaders of Tomorrow",
    subtitle: "Empower Your Potential",
    description:
      "Join our professional courses and training programs designed to nurture leadership, innovation, and real-world skills for a brighter future.",
    features: [
      "Expert-led training sessions",
      "Hands-on practical workshops",
      "Career-focused skill development",
    ],
    ctaText: "Explore Programs",
    ctaLink: "/services",
    image: "/pic4.webp",
  },
  {
    id: 2,
    title: "Transform Knowledge into Action",
    subtitle: "Learn, Grow, Achieve",
    description:
      "Our dynamic learning environment equips students with practical experience, cutting-edge knowledge, and the confidence to succeed in any industry.",
    features: [
      "Interactive classroom sessions",
      "Collaborative group projects",
      "Industry-aligned curriculum",
    ],
    ctaText: "Start Learning",
    ctaLink: "/about",
    image: "/pic2.webp",
  },
  {
    id: 3,
    title: "Empowering Careers, Shaping Futures",
    subtitle: "Your Success Starts Here",
    description:
      "Whether online or in-person, our programs provide the tools, mentorship, and support to transform ambitions into accomplishments.",
    features: [
      "Flexible online & on-campus options",
      "Personalized mentorship",
      "Professional certification",
    ],
    ctaText: "Join Now",
    ctaLink: "/contact",
    image: "/pic3.webp",
  },
];

export default function HomePage() {
  return (
    <main>

      {/* HERO SLIDER */}
      <AdvancedSlider slides={slides} variant="dark-overlay" />

      {/* ABOUT SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* IMAGE + STATS */}
          <div className="relative h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/thumbnail-1.webp"
              alt="Student learning"
              width={600}
              height={450}
              className="w-full h-[450px] object-cover"
              priority
            />

            <div className="absolute bottom-0 left-0 w-full flex">
              <div className="w-1/2 bg-white p-6">
                <h3 className="text-3xl font-bold">10+</h3>
                <p className="text-gray-600 text-sm mt-1">
                  Years of Providing Education
                </p>
              </div>

              <div className="w-1/2 bg-red-600 p-6">
                <h3 className="text-3xl font-bold text-white">1000+</h3>
                <p className="text-red-100 text-sm mt-1">
                  Students in the UAE
                </p>
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Building the Leaders of Tomorrow
            </h2>

            <p className="text-lg text-gray-700 mb-6">
              We are committed to delivering high-quality education and
              professional training programs that empower students with
              real-world skills and leadership mindset.
            </p>

            <p className="text-gray-600 mb-8">
              Our institution focuses on practical learning, industry relevance,
              and continuous growth.
            </p>

            <Link
              href="/about"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition"
            >
              Learn More About Us
            </Link>
          </div>

        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-red-600 font-bold uppercase text-lg">
              Our Programs
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
              Professional Training Programs
            </h2>
            <p className="text-gray-600 text-lg">
              Industry-focused courses designed for real-world success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

   <div className="group bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
              <Image
                src="/vitaly-gariev-ddW9WMz77F0-unsplash.webp"
                alt="Career Guidance"
                width={400}
                height={250}
                className="h-56 w-full object-cover group-hover:scale-105 transition"
              />
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3">
Understanding Business Environment Concepts
                </h3>
                <p className="text-gray-600 mb-6">
                  Personalized mentorship for career success.
                </p>
               

<Link
  href="/short-courses/certificate-business-management"
  className="inline-flex items-center font-semibold !text-red-600 !bg-transparent"
>
  Learn More →
</Link>

              </div>
            </div>

            {/* CARD 2 */}
        

            {/* CARD 3 */}
            <div className="group bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
              <Image
                src="/blog-1.webp"
                alt="Career Guidance"
                width={400}
                height={250}
                className="h-56 w-full object-cover group-hover:scale-105 transition"
              />
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3">
                 Statistics for Business Decision Making

                </h3>
                <p className="text-gray-600 mb-6">
                  Expert guidance for real-world careers.
                </p>
                <Link
  href="/short-courses/international-foundation-studies"
  className="inline-flex items-center font-semibold !text-red-600 !bg-transparent"
>
  Learn More →
</Link>
              </div>
            </div>
  {/* CARD 4 */}
            <div className="group bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
              <Image
                src="/cb.webp"
                alt="Career Guidance"
                width={400}
                height={250}
                className="h-56 w-full object-cover group-hover:scale-105 transition"
              />
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3">
               Cyber Security Essentials for Professionals
  </h3>
                <p className="text-gray-600 mb-6">
Practical training for confident progression.                </p>
                <Link
  href="/short-courses/certificate-cyber-security"
  className="inline-flex items-center font-semibold !text-red-600 !bg-transparent"
>
  Learn More →
</Link>
              </div>
            </div>
              {/* CARD 5 */}
           
              {/* CARD 6 */}
            <div className="group bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
             <Image
  src="/bi.webp"
  alt="Creativity for Business Managers"
  width={400}
  height={250}
  className="h-56 w-full object-cover group-hover:scale-105 transition"
/>

              <div className="p-8">
                <h3 className="text-xl font-bold mb-3">
Creativity for Business Managers

                </h3>
                <p className="text-gray-600 mb-6">
                  Personalized mentorship for  career success.
                </p>
                              <Link
  href="/short-courses/business-management-l5"
  className="inline-flex items-center font-semibold !text-red-600 !bg-transparent"
>
  Learn More →
</Link>
              </div>
            </div>
                       {/* CARD 1 */}
            <div className="group bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
              <Image
                src="/cre.webp"
                alt="ACCA"
                width={400}
                height={250}
                className="h-56 w-full object-cover group-hover:scale-105 transition"
              />
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3">Applied Creative Computing</h3>
                <p className="text-gray-600 mb-6">
                  Internationally recognized Computing training.
                </p>
                                                            <Link
  href="/short-courses/creative-computing-l5"
  className="inline-flex items-center font-semibold !text-red-600 !bg-transparent"
>
  Learn More →
</Link>
           </div>
            </div>
               <div className="group bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
              <Image
                src="/neg.webp"
                alt="Negotiation"
                width={400}
                height={250}
                className="h-56 w-full object-cover group-hover:scale-105 transition"
              />
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3">
                  Negotiation Skills
                </h3>
                <p className="text-gray-600 mb-6">
                  Improve communication Skills.
                </p>
                <a href="#" className="text-red-600 font-semibold">
                  Learn More →
                </a>
              </div>
            </div>


          </div>
<div className="flex justify-center mt-8">
  <Link
    href="/short-courses"
    className="group inline-flex items-center gap-2 rounded-lg
               bg-red-600 px-5 py-2 text-sm font-semibold text-white
               shadow-md transition
               hover:bg-[#9e0025]
               focus:outline-none focus:ring-4 focus:ring-[#b5002a]/30"
  >
    Explore All
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </Link>
</div>


          
        </div>

      
      </section>
      
 <WCU />
 <FeatureCardsSlider/>
  <TestimonialCarousel />
<Faq />
    </main>
  );
}

// // app/page.tsx
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";

// import AdvancedSlider from "@/components/HeroSlider";
// import TestimonialCarousel from "@/components/TestimonialCarousel";
// import WCU from "@/components/WCU";
// import Faq from "@/components/Faq";
// import FeatureCardsSlider from "@/components/FeatureCardsSlider";

// const slides = [
//   {
//     id: 1,
//     title: "Building the Leaders of Tomorrow",
//     subtitle: "Empower Your Potential",
//     description:
//       "Join our professional courses and training programs designed to nurture leadership, innovation, and real-world skills for a brighter future.",
//     features: [
//       "Expert-led training sessions",
//       "Hands-on practical workshops",
//       "Career-focused skill development",
//     ],
//     ctaText: "Explore Programs",
//     ctaLink: "/services",
//     image: "/pic4.webp",
//   },
//   {
//     id: 2,
//     title: "Transform Knowledge into Action",
//     subtitle: "Learn, Grow, Achieve",
//     description:
//       "Our dynamic learning environment equips students with practical experience, cutting-edge knowledge, and the confidence to succeed in any industry.",
//     features: [
//       "Interactive classroom sessions",
//       "Collaborative group projects",
//       "Industry-aligned curriculum",
//     ],
//     ctaText: "Start Learning",
//     ctaLink: "/about",
//     image: "/pic2.webp",
//   },
//   {
//     id: 3,
//     title: "Empowering Careers, Shaping Futures",
//     subtitle: "Your Success Starts Here",
//     description:
//       "Whether online or in-person, our programs provide the tools, mentorship, and support to transform ambitions into accomplishments.",
//     features: [
//       "Flexible online & on-campus options",
//       "Personalized mentorship",
//       "Professional certification",
//     ],
//     ctaText: "Join Now",
//     ctaLink: "/contact",
//     image: "/pic3.webp",
//   },
// ];

// export default function HomePage() {
//   return (
//     <main>
//       {/* HERO */}
//       <AdvancedSlider slides={slides} variant="dark-overlay" />

//       {/* ABOUT */}
//       <section className="py-20 bg-gray-50">
//         <div className="container mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//           <div className="relative rounded-2xl overflow-hidden shadow-2xl">
//             <Image
//               src="/thumbnail-1.webp"
//               alt="Student learning"
//               width={600}
//               height={450}
//               className="w-full h-[450px] object-cover"
//               priority
//             />

//             <div className="absolute bottom-0 left-0 w-full flex">
//               <div className="w-1/2 bg-white p-6">
//                 <h3 className="text-3xl font-bold">10+</h3>
//                 <p className="text-gray-600 text-sm mt-1">
//                   Years of Providing Education
//                 </p>
//               </div>

//               <div className="w-1/2 bg-red-600 p-6">
//                 <h3 className="text-3xl font-bold text-white">1000+</h3>
//                 <p className="text-red-100 text-sm mt-1">
//                   Students in the UAE
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-3xl md:text-4xl font-bold mb-6">
//               Building the Leaders of Tomorrow
//             </h2>
//             <p className="text-lg text-gray-700 mb-6">
//               We are committed to delivering high-quality education and
//               professional training programs that empower students with
//               real-world skills and leadership mindset.
//             </p>
//             <p className="text-gray-600 mb-8">
//               Our institution focuses on practical learning, industry relevance,
//               and continuous growth.
//             </p>

//             <Link
//               href="/about"
//               className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition"
//             >
//               Learn More About Us
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* PROGRAMS */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-6 md:px-12 lg:px-24">
//           <div className="text-center max-w-3xl mx-auto mb-14">
//             <span className="text-red-600 font-bold uppercase text-lg">
//               Our Programs
//             </span>
//             <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
//               Professional Training Programs
//             </h2>
//             <p className="text-gray-600 text-lg">
//               Industry-focused courses designed for real-world success.
//             </p>
//           </div>

//           {/* CARDS GRID */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-10 auto-rows-fr">
//             {[
//               {
//                 title: "Understanding Business Environment Concepts",
//                 image: "/vitaly-gariev-ddW9WMz77F0-unsplash.webp",
//                 desc: "Personalized mentorship for career success.",
//                 link: "/short-courses/certificate-business-management",
//               },
//               {
//                 title: "Statistics for Business Decision Making",
//                 image: "/blog-1.webp",
//                 desc: "Expert guidance for real-world careers.",
//                 link: "/short-courses/international-foundation-studies",
//               },
//               {
//                 title: "Cyber Security Essentials for Professionals",
//                 image: "/cb.webp",
//                 desc: "Practical training for confident progression.",
//                 link: "/short-courses/certificate-cyber-security",
//               },
//               {
//                 title: "Creativity for Business Managers",
//                 image: "/bi.webp",
//                 desc: "Personalized mentorship for career success.",
//                 link: "/short-courses/business-management-l5",
//               },
//               {
//                 title: "Applied Creative Computing",
//                 image: "/cre.webp",
//                 desc: "Internationally recognized computing training.",
//                 link: "/short-courses/creative-computing-l5",
//               },
//               {
//                 title: "Negotiation Skills",
//                 image: "/neg.webp",
//                 desc: "Improve professional communication skills.",
//                 link: "/short-courses",
//               },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className="group bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition flex flex-col h-full"
//               >
//                 <Image
//                   src={item.image}
//                   alt={item.title}
//                   width={400}
//                   height={250}
//                   className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
//                 />

//                 <div className="p-8 flex flex-col flex-1">
//                   <h3 className="text-xl font-bold mb-3">{item.title}</h3>
//                   <p className="text-gray-600 mb-6">{item.desc}</p>

//                   <div className="mt-auto">
//                     <Link
//                       href={item.link}
//                       className="inline-flex items-center font-semibold text-red-600"
//                     >
//                       Learn More →
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-center mt-10">
//             <Link
//               href="/short-courses"
//               className="group inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[#9e0025]"
//             >
//               Explore All
//               <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       <WCU />
//       <FeatureCardsSlider />
//       <TestimonialCarousel />
//       <Faq />
//     </main>
//   );
// }


