import Image from "next/image";
import Link from "next/link";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[var(--light)] px-6 md:px-16 lg:px-32 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_0.5fr_1fr] gap-20">

        {/* Brand */}
        <div className="flex flex-col gap-4">
          <Image
            src="https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737956/zenithlogo_eivkgl.png"
            width={48}
            height={48}
            className="w-18"
            alt="Zenith Care Logo"
          />
          <p className="text-black text-md/7 sm:text-base/7 md:text-xl/8">
            Enhancing the quality of life of individuals with care needs through
            compassionate and personalised care.
          </p>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-xl text-black">
            Services
          </h4>
          <ul className="space-y-2 text-black text-md/7 sm:text-base/7 md:text-xl/8">
            <li>Medication Support</li>
            <li>Daily Living Tasks</li>
            <li>Dementia Care</li>
            <li>Respite Care</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-xl text-black">
            Contact Us
          </h4>

          <ul className="space-y-3 text-black text-md/7 sm:text-base/7 md:text-xl/8">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[var(--green)] mt-1 shrink-0" />
              <Link
                href="https://maps.app.goo.gl/11p5nvkK88FFRKgv6"
                target="_blank"
                className="hover:text-[var(--green)] transition"
              >
                40A London Rd, Enfield EN2 6EF, UK
              </Link>
            </li>

            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-[var(--green)] shrink-0" />
              <p>07447178928, 07951707892</p>
            </li>

            <li className="flex items-center gap-3">
              <FaEnvelope className="text-[var(--green)] shrink-0" />
              <Link
                href="mailto:info@zenithhomecareltd.co.uk"
                className="hover:text-[var(--green)] transition"
              >
                info@zenithhomecareltd.co.uk
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-black/10 mt-12 pt-6 text-center text-sm text-black">
        © {new Date().getFullYear()} Zenith Care. All rights reserved.
      </div>
    </footer>
  );
}
