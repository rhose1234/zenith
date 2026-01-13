"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737062/Medication_Support_eemyyp.jpg", description: "Medication Support" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737046/Daily_living_pjtkfx.jpg", description: "Daily Living Tasks" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737050/Dementia_Care_y2unvw.jpg", description: "Dementia Care" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737053/Respite_Care_mrwe93.jpg", description: "Respite Care" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737044/Domiciliary_Care_nqw05t.jpg", description: "Domiciliary Care" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737338/Palliative_Care_d2psnj.jpg", description: "Palliative Care" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737337/autism_erobh5.jpg", description: "Learning Disability / Autism" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737050/liveincare_ehkbwt.jpg", description: "Live-in Care" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737053/mentalhealth_jqwzwp.jpg", description: "Mental Health Conditions" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737342/disabled_fcxo20.jpg", description: "Physical Disability Support" },
  { image: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737339/visual-impariment_myjiwz.jpg", description: "Visual & Hearing Impairment" },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".service-card");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 100%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-6 md:px-14 lg:px-28 py-16"
      id="services"
    >
      {/* Section Header */}
      <div className="mb-12 text-center">
        <h2 className="text-2xl md:text-2xl lg:text-5xl font-bold text-center leading-tight text-black">
          Our Care Services
        </h2>
        <p className="text-black text-md/7">
          We provide compassionate, professional care tailored to individual
          needs.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card bg-white rounded-xl shadow hover:shadow-sm transition duration-300 overflow-hidden group min-h-[300px]"
          >
            <div className="relative w-full h-56">
              <Image
                src={service.image}
                alt={service.description}
                fill
                loading="lazy"
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            <div className="p-5">
              <h4 className="text-md md:text-md lg:text-xl font-bold text-black text-center">
                {service.description}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
