'use client'

import React, { useState, ChangeEvent, FormEvent } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    if (!formData.email.trim()) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is invalid";
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await fetch("https://zenithhomecareltd.co.uk/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(result.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSuccess(result.message);
      }
    } catch (err) {
      console.error(err);
      setSuccess("An error occurred. Please try again later.");
    }
  };

  return (
    <section className="px-6 md:px-20 pt-20 pb-20 bg-[var(--background)]">
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-20 py-28 items-center">

        {/* FORM */}
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          {success && <p className="mb-4 text-green-600 font-medium">{success}</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-500 rounded-md px-4 py-3"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-700 rounded-md px-4 py-3"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full border rounded-md px-4 py-3"
              />
              {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="bg-[var(--green)] text-white px-6 py-3 rounded-md"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* CONTACT DETAILS */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <FaMapMarkerAlt className="text-xl text-[var(--green)]" />
              <a href="https://maps.google.com/?q=40A London Road, Enfield, London" target="_blank" rel="noopener noreferrer">
                40A London Rd, Enfield EN2 6EF, UK
              </a>
            </li>

            <li className="flex gap-4">
              <FaPhoneAlt className="text-xl text-[var(--green)]" />
              <a href="tel:07447178928">07447178928, 07951707892</a>
            </li>

            <li className="flex gap-4">
              <FaEnvelope className="text-xl text-[var(--green)]" />
              <a href="mailto:info@zenithhomecareltd.co.uk">info@zenithhomecareltd.co.uk</a>
            </li>
          </ul>
        </div>

      </div>

     <div>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2475.4826413873357!2d-0.08279932337131402!3d51.65099917184636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761f25250522bb%3A0x28893d180b3dc308!2s40A%20London%20Rd%2C%20Enfield%20EN2%206EF%2C%20UK!5e0!3m2!1sen!2sng!4v1766417514272!5m2!1sen!2sng"
    width="100%"
    height="450"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="rounded-lg"
  />
</div>

    </section>
  );
}
