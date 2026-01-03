import type { Metadata } from "next";
import { Poppins, Mulish } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mulish",
});

export const metadata: Metadata = {
  title: {
    default: "Zenith HomeCare | Dedicated to Quality Care",
    template: "%s | Dedicated to Quality Care",
  },
  description:
    "At Zenith HomeCare, we offer a range of personalized home care services designed to enhance the quality of life for individuals with ill-health, disabilities, nursing care, and support. Our dedicated carers provide assistance with daily living activities, medication management, and companionship, etc.",

  keywords: [
    "quality healthcare",
    "uk healthcare support",
    "HomeCare services in Uk",
    "Adult care",
    "medical services",
    "healthcare providers",
    "professional care",
    "trusted healthcare",
    "homecare service in Enifield London"
  ],

  authors: [{ name: "Dedicated to Quality Care Team" }],
  creator: "Dedicated to Quality Care",

  metadataBase: new URL("https://zenithhomecareltd.co.uk/"),

  alternates: {
    canonical: "https://zenithhomecareltd.co.uk/",
  },

  icons: {
    icon: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737052/zenithfavicon_dbrnq3.jpg",
    shortcut: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737052/zenithfavicon_dbrnq3.jpg",
    apple: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737052/zenithfavicon_dbrnq3.jpg",
  },

  openGraph: {
    title: "Dedicated to Quality Care",
    description:
      "Compassionate, Personalized, and trusted healthcare services in UK",
    url: "https://zenithhomecareltd.co.uk/",
    siteName: "Dedicated to Quality Care",
    images: [
      {
        url: "https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737052/zenithfavicon_dbrnq3.jpg",
        width: 1200,
        height: 630,
        alt: "Dedicated to Quality Care",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Dedicated to Quality Care",
    description:
      "Compassionate, Personalized, and trusted healthcare services in UK.",
    images: ["https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737052/zenithfavicon_dbrnq3.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${mulish.variable} antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
