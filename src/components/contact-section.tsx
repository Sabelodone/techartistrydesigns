"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "../hooks/use-scroll-animation";
import { Modal } from "./modal";

export function ContactSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("quote");
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    { label: "Email", value: "info@techartistrydesigns.com", color: "text-yellow-500", href: "mailto:info@techartistrydesigns.com" },
    { label: "Phone", value: "+27 (87) 265-9485", color: "text-purple-400", href: "tel:+27872659485" },
    { label: "Response Time", value: "Within 24 hours", color: "text-yellow-500", href: null },
  ];

  const handleGetQuote = () => { setModalType("quote"); setShowModal(true); setSubmitted(false); };
  const handleScheduleCall = () => { setModalType("schedule"); setShowModal(true); setSubmitted(false); };
  const closeModal = () => { setShowModal(false); setSubmitted(false); };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
    if (showModal) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [showModal]);

  return (
    <section 
      ref={ref} 
      id="contact" 
      className="relative py-20 sm:py-24 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 overflow-hidden"
    >
      {/* Dynamic Background Circles */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div 
            key={i} 
            className={`absolute rounded-full opacity-10 animate-ping`} 
            style={{
              width: `${100 + i * 60}px`,
              height: `${100 + i * 60}px`,
              background: `radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)`,
              animationDelay: `${i * 0.3}s`,
            }} 
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 sm:mb-8">
            Ready to Start Your
            <span className="block bg-gradient-to-r from-yellow-500 to-purple-400 bg-clip-text text-transparent">Digital Journey?</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto">
            Let&apos;s discuss how we can bring your digital vision to life. Get in touch today for a free consultation and discover what TechArtistry can do for your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={handleGetQuote}
              size="sm" 
              className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white px-8 py-3 text-base font-medium rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              onClick={handleScheduleCall}
              size="sm" 
              variant="outline" 
              className="border-slate-400 text-slate-300 px-8 py-3 text-base font-medium rounded-lg hover:bg-white/10 hover:border-yellow-500 hover:shadow-lg transition-all duration-300"
            >
              Schedule Call
            </Button>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {contactInfo.map((info, index) => (
              <div 
                key={info.label} 
                className={`p-4 rounded-xl transition-all duration-700 transform hover:scale-105 hover:shadow-xl`} 
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`${info.color} font-semibold text-sm sm:text-base mb-1`}>{info.label}</div>
                {info.href ? (
                  <a href={info.href} className="text-slate-300 hover:text-white text-sm sm:text-base transition-colors">
                    {info.value}
                  </a>
                ) : (
                  <div className="text-slate-300 text-sm sm:text-base">{info.value}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <Modal modalType={modalType} closeModal={closeModal} submitted={submitted} setSubmitted={setSubmitted} />
      )}
    </section>
  );
}
