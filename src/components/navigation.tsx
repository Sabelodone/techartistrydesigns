"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Button } from "../components/ui/button";
import {
  Menu,
  Mail,
  Phone,
  Facebook,
  Instagram,
  ExternalLink,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";

interface NavigationProps {
  onSectionClick: (sectionId: string) => void;
}

interface SocialLink {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href: string;
  label: string;
  color: string;
}

export function Navigation({ onSectionClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowWidth, setWindowWidth] = useState(0);
  const [particles, setParticles] = useState<
    { left: number; top: number; delay: number; duration: number }[]
  >([]);
  const [isClient, setIsClient] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const throttleRef = useRef<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const navItems = useMemo(
    () => [
      { id: "home", label: "Home", description: "Back to top", icon: "🏠" },
      { id: "services", label: "Services", description: "What we offer", icon: "⚡" },
      { id: "portfolio", label: "Portfolio", description: "Our work", icon: "💼" },
      { id: "collage", label: "Gallery", description: "Creative showcase", icon: "🎨" },
      { id: "about", label: "About", description: "Our story", icon: "👥" },
      { id: "contact", label: "Contact", description: "Get in touch", icon: "📞" },
    ],
    []
  );

  const socialLinks: SocialLink[] = useMemo(
    () => [
      {
        icon: Instagram,
        href: "https://www.instagram.com/techartistrydesigns",
        label: "Instagram",
        color: "hover:text-pink-400",
      },
      {
        icon: Facebook,
        href: "https://www.facebook.com/share/176zHaXXTx",
        label: "Facebook",
        color: "hover:text-blue-400",
      },
    ],
    []
  );

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    const updateWidth = () => setWindowWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [isClient]);

  useEffect(() => {
    if (!isClient) return;
    const updateMouse = (e: MouseEvent) => {
      if (!isMenuOpen) return;
      if (throttleRef.current) cancelAnimationFrame(throttleRef.current);
      throttleRef.current = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, [isMenuOpen, isClient]);

  useEffect(() => {
    if (!isClient) return;
    const generated = Array.from({ length: 20 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    }));
    setParticles(generated);
  }, [isClient]);

  useEffect(() => {
    if (!isClient) return;

    const scrollHandler = () => {
      const offsets = navItems.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, offset: 9999 };
        return { id: item.id, offset: Math.abs(el.getBoundingClientRect().top) };
      });
      const closest = offsets.reduce((a, b) => (a.offset < b.offset ? a : b));
      setActiveSection(closest.id);
    };

    window.addEventListener("scroll", scrollHandler, { passive: true });
    return () => window.removeEventListener("scroll", scrollHandler);
  }, [isClient, navItems]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node) && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const handleSectionClick = (sectionId: string) => {
    onSectionClick(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Top Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div
              className={`flex items-center cursor-pointer transition-transform duration-500 ${
                isScrolled ? "scale-90" : "scale-100"
              } ${isMenuOpen ? "hidden md:flex" : "flex"}`} // Hide logo on mobile when sidebar open
              onClick={() => handleSectionClick("home")}
            >
              <div className="relative w-32 h-10 md:w-40 md:h-12">
                <Image
                  src="/Logo.png"
                  alt="TechArtistry Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSectionClick(item.id)}
                  className={`relative transition-colors duration-300 group px-2 py-1 ${
                    activeSection === item.id
                      ? "text-yellow-500 font-semibold"
                      : "text-slate-300 hover:text-yellow-500"
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button
                onClick={() => handleSectionClick("contact")}
                className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white hover:from-yellow-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-yellow-500/20"
              >
                Get In Touch
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-slate-300 hover:text-yellow-500 transition duration-300 p-1 rounded-lg"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {isClient && (
        <div
          className={`fixed inset-0 z-40 transition-opacity duration-700 md:hidden ${
            isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <div
            className="absolute inset-0 bg-gradient-to-br from-black/80 via-purple-900/20 to-yellow-900/20 backdrop-blur-xl"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Radial gradient */}
          {isMenuOpen && (
            <div
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                background: `radial-gradient(circle at ${
                  mousePosition.x - windowWidth + 320
                }px ${mousePosition.y}px, rgba(168,85,247,0.15), transparent 200px)`,
              }}
            />
          )}

          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-gradient-to-r from-yellow-400 to-purple-400 rounded-full animate-float opacity-20"
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.duration}s`,
                }}
              />
            ))}
          </div>

          {/* Sidebar */}
          <div
            ref={menuRef}
            className={`fixed top-0 right-0 w-72 sm:w-80 h-full z-50 bg-slate-900/95 backdrop-blur-2xl p-6 flex flex-col rounded-l-3xl transform transition-transform duration-500 ease-in-out ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Nav Links */}
            <div className="flex-1 overflow-y-auto space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSectionClick(item.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex justify-between items-center group ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-yellow-500/20 to-purple-500/20 border border-yellow-500/30 text-yellow-500"
                      : "border border-transparent hover:border-yellow-500/30 text-slate-200 hover:text-yellow-500 hover:bg-gradient-to-r hover:from-yellow-500/10 hover:to-purple-500/10"
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <div className="font-medium">{item.label}</div>
                      <div className="text-xs text-slate-400 group-hover:text-slate-300">
                        {item.description}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
                </button>
              ))}

              <div className="pt-6 mt-6 border-t border-slate-800">
                {/* Contact */}
                <a
                  href="mailto:info@techartistry.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-yellow-500 mb-3 text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  info@techartistry.com
                </a>
                <a
                  href="tel:+27872659485"
                  className="flex items-center gap-3 text-slate-400 hover:text-yellow-500 text-sm transition-colors mb-6"
                >
                  <Phone className="w-4 h-4" />
                  +27 (87) 265-9485
                </a>

                {/* Social Icons */}
                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      className={`p-3 rounded-xl bg-slate-800/30 text-slate-400 ${social.color} hover:bg-slate-700/50 transition-all duration-300 hover:scale-110`}
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Button */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              <Button
                className="w-full bg-gradient-to-r from-yellow-500 to-purple-600 text-white hover:from-yellow-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 rounded-xl py-3 text-sm font-medium shadow-lg hover:shadow-yellow-500/20"
                onClick={() => handleSectionClick("contact")}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Start Your Project
              </Button>
              <p className="text-xs text-slate-500 text-center mt-3">© 2024 TechArtistry</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
