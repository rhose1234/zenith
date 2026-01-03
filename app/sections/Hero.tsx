"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Make sure elements are visible before animation
      gsap.set(".hero-text", { opacity: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl.from(".hero-text", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
      });

      tl.from(
        imageRef.current,
        {
          opacity: 0,
          x: 50,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="w-full bg-[var(--light)] px-6 md:px-14 lg:px-28  items-center flex md:mt-18 lg:mt-8 "
    >
      <div className="mx-auto py-28 grid grid-cols-1 md:grid-cols-2 items-center gap-10">

        {/* IMAGE */}
        <div
          ref={imageRef}
          className="order-1 md:order-2 flex justify-center md:justify-end"
        >
          <Image
            src="https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737054/heroimage_v7zssg.png"
            alt="Hero Image"
            width={600}
            height={400}
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* TEXT */}
        <div className="order-2 md:order-1 flex flex-col gap-2">
          <span className="hero-text text-[var(--green)] font-semibold text-sm tracking-wider">
            Dedicated to Quality Care
          </span>

          <h1 className="hero-text text-4xl md:text-4xl lg:text-6xl font-bold text-[var(--foreground)] leading-tight">
            Improving Lives Through Care
          </h1>

          <p className="hero-text text-black text-lg/8 md:text-xl/8 max-w-xl">
            We create a nurturing environment where every client feels valued,
            supported, and truly cared for, fostering trust and a sense of
            belonging
          </p>

          <Link
            href="#about"
            className="hero-text bg-[var(--green)] text-white font-semibold px-10 py-4 rounded-lg w-max hover:bg-transparent hover:text-[var(--green)] border border-[var(--green)] transition"
          >
            Learn More
          </Link>
        </div>

      </div>
    </section>
  );
}
