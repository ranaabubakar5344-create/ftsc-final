"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What programs do you offer?",
    answer:
      "We offer professional training programs, career guidance, and skill development courses tailored for real-world success.",
  },
  {
    question: "Are the courses online or on-campus?",
    answer:
      "We provide flexible options including online, on-campus, and hybrid programs to suit different learning preferences.",
  },
  {
    question: "Do you offer certifications?",
    answer:
      "Yes! Many of our programs include internationally recognized certifications to boost your career prospects.",
  },
  {
    question: "How experienced are your instructors?",
    answer:
      "Our instructors are industry professionals and experts with years of practical experience in their respective fields.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // first open by default

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT: FAQs */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 mb-8">
            Here are some of the most common questions from our students. If you have more questions, feel free to contact us.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transition"
                >
                  {/* QUESTION */}
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition"
                  >
                    <span className="font-semibold text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* ANSWER */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden px-6 pb-6 text-gray-600">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: IMAGE */}
        <div className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-2xl">
          <Image
            src="/pic2.webp"
            alt="FAQ Image"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

      </div>
    </section>
  );
}
