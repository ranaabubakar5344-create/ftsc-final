"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./slider.module.css";

const testimonials = [
  {
    text: `Future Training and Services Center - Abu Dhabi has been a great place to learn and grow. The teachers are supportive and really know how to make lessons engaging and easy to understand. The learning environment is friendly. I enjoy being part of this center where I’m constantly improving.`,
    name: "Hiba Shahzad",
    course: "Cyber Security",
  },
  {
    text: `FTSC - Ajman is a well-respected institute and known for its strong, diverse academic programs and practical teaching approach. The trainers are experienced and supportive, helping students build the skills needed for real-world careers.`,
    name: "JF",
    course: "Business and Management - Accounting",
  },
  {
    text: `Throughout my learning journey at FTSC - AUH, I’ve found myself appreciating the flexibility and openness of the environment here. They value the experiences of the students, ensuring each individual is provided with priceless knowledge.`,
    name: "Margielyn Rose Atienza",
    course: "Creative Computing",
  },
  {
    text: `Throughout my learning journey at FTSC - AUH, I’ve found myself appreciating the flexibility and openness of the environment here. They value the experiences of the students, ensuring each individual is provided with priceless knowledge.`,
    name: "Margielyn Rose Atienza",
    course: "Creative Computing",
  },
  {
    text: `Studying at FTSC - Ajman has been a truly rewarding experience. The trainers are knowledgeable, supportive, and always willing to guide students beyond the classroom. The practical approach has helped me gain confidence in my skills.`,
    name: "Ahmed Al Mansoori",
    course: "Business Management",
  },
  {
    text: `FTSC - AUH offers a professional learning environment where students are encouraged to grow both academically and personally. The courses are well-structured, and the trainers ensure that concepts are clearly understood and applied effectively.`,
    name: "Sarah Khan",
    course: "Accounting & Finance",
  },
  {
    text: `What I appreciate most about FTSC - Abu Dhabi is the focus on real-world applications. The supportive atmosphere and hands-on learning have prepared me well for professional challenges and future career opportunities.`,
    name: "Daniel Fernandez",
    course: "Information Technology",
  },  
];

export default function TestimonialSection() {
  return (
    <section className="py-24 bg-[#f6f5f3]">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* HEADER */}
        <div className="max-w-3xl mb-16">
          <span className="uppercase tracking-widest text-sm text-gray-600">
            TESTIMONIAL
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
            What our Students say <br /> about our Training Courses.
          </h2>
        </div>

        <div className="border-t border-gray-300 pt-14 relative">
          {/* NAVIGATION */}
          <div className="absolute right-0 -top-12 flex gap-4">
            <button className="testimonial-prev p-2 border rounded-full hover:bg-black hover:text-white transition">
              <ArrowLeft size={20} />
            </button>
            <button className="testimonial-next p-2 border rounded-full hover:bg-black hover:text-white transition">
              <ArrowRight size={20} />
            </button>
          </div>

          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            navigation={{
              prevEl: ".testimonial-prev",
              nextEl: ".testimonial-next",
            }}
            pagination={{ clickable: true }}
            spaceBetween={40}
            slidesPerView={1}
            breakpoints={{
              1024: {
                slidesPerView: 3,
              },
            }}
            // AUTOPLAY 
            autoplay={{
              delay: 3000, // slower (7 sec)
              disableOnInteraction: false, // keep autoplay even after click/swipe
              pauseOnMouseEnter: true, // pause on hover (desktop)
            }}
            loop={true} // smooth continuous loop
            speed={700} // smoother transition speed
            className="testimonial-swiper"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="text-gray-800 text-lg leading-relaxed">
                  <p className="mb-6">{item.text}</p>

                  <p className="italic font-medium">– {item.name}</p>
                  <p className="italic text-gray-600">{item.course}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
