"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  // Detect scroll for shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Home click
  const handleHomeClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
    setIsOpen(false);
  };

  // Handle section scrolling
  const handleScrollTo = (id: string) => {
    if (pathname !== "/") {
      router.push("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`w-full px-6 md:px-16 lg:px-28 py-4 flex items-center justify-between 
      bg-[var(--light)] fixed top-0 left-0 z-50 transition-shadow duration-300
      ${scrolled ? "shadow-md" : ""}`}
    >
      {/* Logo */}
      <button onClick={handleHomeClick}>
        <Image
          src="https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737956/zenithlogo_eivkgl.png"
          alt="Zenith Logo"
          width={48}
          height={48}
          className="w-18"
          priority
        />
      </button>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8 font-medium">
        <button
          onClick={handleHomeClick}
          className="text-black hover:text-[var(--green)]"
        >
          Home
        </button>

        <button
          onClick={() => handleScrollTo("about")}
          className="text-black hover:text-[var(--green)]"
        >
          About
        </button>

        <button
          onClick={() => handleScrollTo("services")}
          className="text-black hover:text-[var(--green)]"
        >
          Services
        </button>

        <Link
          href="/contact"
          className="bg-[var(--green)] text-white px-10 py-4 rounded-lg font-semibold"
        >
          Contact Us
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full right-4 mt-4 bg-white shadow-lg rounded-lg p-6 flex flex-col gap-4 md:hidden">
          <button onClick={handleHomeClick} className="text-left">
            Home
          </button>

          <button
            onClick={() => handleScrollTo("about")}
            className="text-left"
          >
            About
          </button>

          <button
            onClick={() => handleScrollTo("services")}
            className="text-left"
          >
            Services
          </button>

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="bg-[var(--green)] text-white px-4 py-2 rounded-lg text-center"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}
