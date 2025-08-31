"use client";

import {
  Facebook,
  Instagram,
} from "lucide-react";

// Social Links
const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/techartistrydesigns?igsh=NG5pcXFldmpoNWox&utm_source=qr",
    label: "Instagram",
    color: "hover:text-blue-400",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/share/176zHaXXTx/?mibextid=wwXIfr",
    label: "Facebook",
    color: "hover:text-cyan-400",
  },
];

export default function Footer() {
  const services = ["Web Development", "App Development", "UI/UX Design", "E-commerce"];
  


  return (
    <footer className="bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="text-3xl sm:text-4xl font-bold mb-4 cursor-pointer hover:scale-105 transition-transform duration-300">
              <span className="text-yellow-500">TECH</span>
              <span className="text-purple-400">ARTISTRY</span>
            </div>
            <p className="text-slate-400 mb-4 leading-relaxed max-w-md text-sm sm:text-base">
              Crafting digital masterpieces through innovative web and app development. Your vision, our expertise, exceptional results.
            </p>
            <p className="text-slate-500 text-xs sm:text-sm">© 2024 TechArtistry Designs. All rights reserved.</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg sm:text-base font-semibold mb-2 sm:mb-4 text-yellow-500">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm sm:text-base">
              {services.map((service) => (
                <li
                  key={service}
                  className="hover:text-white transition-colors cursor-pointer hover:translate-x-1 duration-200"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Socials */}
          <div>
            <h4 className="text-lg sm:text-base font-semibold mb-2 sm:mb-4 text-purple-400">Contact</h4>
            <ul className="space-y-2 text-slate-400 text-sm sm:text-base mb-4">
              <li>
                <a
                  href="mailto:info@techartistrydesigns.com"
                  className="hover:text-white transition-colors cursor-pointer hover:translate-x-1 duration-200 block"
                >
                  info@techartistrydesigns.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+27872659485"
                  className="hover:text-white transition-colors cursor-pointer hover:translate-x-1 duration-200 block"
                >
                  +27 (87) 265-9485
                </a>
              </li>
            </ul>

            <div className="flex space-x-4 mt-2">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`text-slate-400 transition-colors ${color}`}
                >
                  <Icon className="w-5 h-5 hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
