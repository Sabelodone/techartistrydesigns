"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation, useParallaxScroll } from "@/hooks/use-scroll-animation";
import Image from "next/image";

interface HeroSectionProps {
  onSectionClick: (sectionId: string) => void;
}

export function HeroSection({ onSectionClick }: HeroSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const scrollY = useParallaxScroll();

  return (
    <section
      ref={ref}
      id="home"
      className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-yellow-50/30 relative overflow-hidden flex items-center"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-yellow-200/30 to-transparent rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-purple-200/30 to-transparent rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/3 w-20 h-20 bg-gradient-to-br from-yellow-200/30 to-transparent rounded-full animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"
            }`}
          >
            <div className="space-y-4">
              

              <Badge className="bg-gradient-to-r from-yellow-500/20 to-purple-600/20 text-purple-700 border-purple-500/30 animate-pulse text-xs">
                WEB & APP DEVELOPMENT
              </Badge>

              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Transform Your Ideas into
                <span className="block bg-gradient-to-r from-yellow-600 to-purple-600 bg-clip-text text-transparent animate-gradient text-4xl md:text-5xl">
                  Modern Digital Solutions
                </span>
              </h1>

              <p className="text-black max-w-md">
                We create stunning, high-performance websites and applications that drive engagement and deliver results
                for your business.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white hover:from-yellow-600 hover:to-purple-700 px-6 py-3 text-base transition-all duration-300 transform hover:scale-105 hover:shadow-2xl group rounded-full"
                onClick={() => onSectionClick("contact")}
              >
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-400 text-slate-700 hover:bg-slate-100 hover:border-purple-500 px-6 py-3 text-base transition-all duration-300 rounded-full"
                onClick={() => onSectionClick("services")}
              >
                Our Services
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">50+</div>
                <div className="text-sm text-black">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">98%</div>
                <div className="text-sm text-black">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">5+</div>
                <div className="text-sm text-black">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right content - Hero Image */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"
            }`}
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 group">
              <div className="w-full h-[500px] relative">
                <Image
                  src="/IMG_1992.jpg"
                  alt="Professional developer working"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 rounded-2xl"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>

            {/* Accents */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-500 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-yellow-500 rounded-full opacity-30 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
