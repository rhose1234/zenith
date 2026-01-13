"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text animation
      gsap.from(".about-text", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // starts when top of section hits 80% of viewport
        },
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
      });

      // Image animation
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        x: -50,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full px-6 md:px-14 lg:px-28"
      id="about"
    >
      <div className="mx-auto py-14 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 items-center gap-10">

        {/* Image */}
        <div
          ref={imageRef}
          className=" flex justify-center md:justify-end"
        >
          <Image
            src="https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737049/aboutimage_emjlhb.png"
            alt="About Image"
            width={600}
            height={400}
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-6">
          <span className="about-text text-[var(--green)] font-semibold text-sm tracking-wider">
            Who We Are
          </span>

          <h3 className="about-text text-2xl md:text-2xl lg:text-5xl font-bold leading-tight max-w-xl text-black">
            UK-Based Homecare Company
          </h3>

          <p className="about-text text-black text-base/7">
            Our mission is to enhance the quality of life of individuals with
            care needs through compassionate and personalised care. We believe
            in the core values of Compassion, Integrity, Respect, Quality Care,
            and Community. These values guide our dedicated team of trained
            carers, ensuring that every client receives the highest standard of
            care tailored to their unique needs. We strive to create a nurturing
            environment where clients feel valued and supported, fostering a
            sense of belonging and trust. Our commitment to quality care is
            unwavering, and we continuously seek to improve our services to meet
            the evolving needs of those we serve.
          </p>
        </div>

      </div>
    </section>
  );
}
