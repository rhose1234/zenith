"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaHandshake, FaHandHoldingHeart } from "react-icons/fa";
import { RiShieldUserFill } from "react-icons/ri";
import { HiUsers } from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

export default function Why() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const why = [
    {
      title: "Respect",
      description:
        "We uphold dignity, independence, and individual choice, treating everyone fairly.",
      icon: FaHandshake,
    },
    {
      title: "Integrity",
      description:
        "We act with honesty, transparency, and accountability in all that we do.",
      icon: RiShieldUserFill,
    },
    {
      title: "Compassionate Care",
      description:
        "High-quality, personalised care delivered with empathy to enhance quality of life.",
      icon: FaHandHoldingHeart,
    },
    {
      title: "Community",
      description:
        "We work in partnership with clients, families, and the wider community to foster trust.",
      icon: HiUsers,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Header animation
      gsap.from(".why-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });

      // Cards animation
      const cards = gsap.utils.toArray<HTMLElement>(".why-card");
      cards.forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-6 md:px-14 lg:px-28 py-16 bg-[var(--background)]"
    >
      {/* Grid: reverse on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-[100%]  lg:grid-cols-[40%_60%] items-center gap-10">
        {/* Image */}
        <div
          ref={imageRef}
          className="order-1 md:order-1 flex justify-center md:justify-start w-full md:hidden lg:flex "
        >
          <Image
            src="https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737811/nurse-getting-wheelchair-old-woman_1_xf1kfq.png"
            width={500}
            height={700}
            alt="Why choose us"
            className="w-full h-auto object-cover rounded"
          />
        </div>

        {/* Content */}
        <div className="order-2 md:order-2">
          <h2 className="why-header text-4xl md:text-3xl lg:text-6xl font-bold leading-tight my-8 text-black">
            Why Choose Us
          </h2>

          <p className="why-header text-black text-md/7 sm:text-base/7 md:text-xl/8">
            Our commitment to quality care is unwavering, and we continuously
            seek to improve our services to meet the evolving needs of those we serve.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
            {why.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="why-card bg-[var(--color-light)] p-6 hover:shadow-sm transition"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[var(--green)] mb-4">
                    <Icon size={22} className="text-white" />
                  </div>

                  <h4 className="text-xl font-bold text-black mb-2">
                    {item.title}
                  </h4>

                  <p className="text-md/7 sm:text-base/7 md:text-xl/8 text-black">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
