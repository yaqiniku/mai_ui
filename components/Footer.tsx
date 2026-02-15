"use client";

import Link from "next/link";
import { Facebook, Youtube, Instagram, Music } from "lucide-react";

// Deskripsi perusahaan
const companyDescription =
  "We are committed to delivering reliable and high-quality solutions tailored to your needs. Our team is ready to provide professional support, ensuring every process runs smoothly and efficiently.";

// Informasi kontak
const contactInfo = {
  address: {
    title: "Address",
    lines: [
      "Villa Bintaro Indah",
      "Sulawesi VIII Blok E9/2",
      "South Tangerang, Indonesia",
    ],
  },
  phone: {
    title: "Phone",
    number: "+62 812-8347-2717",
  },
  fax: {
    title: "Fax",
    number: "-",
  },
  marketing: {
    title: "Offers / Marketing",
    number: "+62 812-8347-2717",
  },
  email: {
    title: "Email",
    address: "zakyym@gmail.com",
  },
  operation: {
    title: "Operation",
    hours: "Mon - Fri : 9AM - 5PM",
  },
};

// Social Media Links
const socialMedia = [
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://facebook.com",
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://youtube.com",
    color: "hover:bg-red-600 hover:text-white",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com",
    color: "hover:bg-pink-600 hover:text-white",
  },
  {
    name: "X",
    icon: () => (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    url: "https://x.com",
    color: "hover:bg-black hover:text-white",
  },
  {
    name: "TikTok",
    icon: Music,
    url: "https://tiktok.com",
    color: "hover:bg-black hover:text-white",
  },
];

// Footer Links
const footerLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

// WhatsApp Config
const whatsappConfig = {
  number: "6281283472717", // Format: country code + number
  message: "Hello! I need assistance.",
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-50 border-t">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row justify-between gap-60">
          {/* Left Side - Description */}
          <div className="lg:max-w-md">
            <p className="text-gray-600 text-sm leading-relaxed">
              {companyDescription}
            </p>
          </div>

          {/* Right Side - Contact Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1">
            {/* Column 1 - Address */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">
                {contactInfo.address.title}
              </h3>
              <div className="text-gray-600 text-sm space-y-1">
                {contactInfo.address.lines.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>

            {/* Column 2 - Phone, Fax, Marketing */}
            <div>
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {contactInfo.phone.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {contactInfo.phone.number}
                </p>
              </div>
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {contactInfo.fax.title}
                </h3>
                <p className="text-gray-600 text-sm">{contactInfo.fax.number}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {contactInfo.marketing.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {contactInfo.marketing.number}
                </p>
              </div>
            </div>

            {/* Column 3 - Email, Operation */}
            <div>
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {contactInfo.email.title}
                </h3>
                <a
                  href={`mailto:${contactInfo.email.address}`}
                  className="text-gray-600 text-sm hover:text-blue-900 transition-colors"
                >
                  {contactInfo.email.address}
                </a>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {contactInfo.operation.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {contactInfo.operation.hours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Bottom Section - Social Media & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            {socialMedia.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full border-2 border-blue-900 flex items-center justify-center text-blue-900 transition-all duration-300 ${social.color}`}
                  aria-label={social.name}
                >
                  <Icon />
                </a>
              );
            })}
          </div>

          {/* Footer Links & Copyright */}
          <div className="flex items-center gap-4 text-sm text-gray-600">
            {footerLinks.map((link, index) => (
              <span key={index} className="flex items-center gap-4">
                <Link
                  href={link.href}
                  className="hover:text-blue-900 transition-colors"
                >
                  {link.label}
                </Link>
                {index < footerLinks.length - 1 && (
                  <span className="text-gray-400">|</span>
                )}
              </span>
            ))}
            <span className="text-gray-400">|</span>
            <span>©{currentYear}. All Rights Reserved</span>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(whatsappConfig.message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110 z-50"
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </footer>
  );
}
