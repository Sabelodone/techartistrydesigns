"use client";

import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "../hooks/use-scroll-animation";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export function PortfolioSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [isMobile, setIsMobile] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Update scroll buttons
  useEffect(() => {
    const carouselNode = carouselRef.current; // capture current node
    if (!carouselNode) return;

    const updateScrollButtons = () => {
      setCanScrollLeft(carouselNode.scrollLeft > 0);
      setCanScrollRight(
        carouselNode.scrollLeft + carouselNode.clientWidth < carouselNode.scrollWidth
      );
    };

    updateScrollButtons();
    carouselNode.addEventListener("scroll", updateScrollButtons);
    return () => carouselNode.removeEventListener("scroll", updateScrollButtons);
  }, [isMobile]);

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include user authentication, product management, and real-time inventory tracking.",
      image: "/Screenshot 2025-08-20 080437.png",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "https://online-store-drab.vercel.app/",
      codeUrl: "https://github.com/yourusername/ecommerce-project",
      gradient: "from-blue-500 to-purple-600",
    },
    {
      title: "Corporate Website",
      description:
        "A modern, responsive company website featuring secure login, company information, service overviews, and contact functionality. Built with React, Firebase, and TypeScript.",
      image: "/Screenshot 2025-08-20 075449.png",
      tags: ["React", "Firebase", "TypeScript"],
      liveUrl: "https://www.balact.co.za/",
      codeUrl: "https://github.com/yourusername/corporate-website",
      gradient: "from-green-500 to-teal-600",
    },
    {
      title: "Dashboard",
      description:
        "Analytics dashboard with machine learning insights, real-time data visualization, and predictive analytics for business intelligence.",
      image: "/Screenshot 2025-08-20 080746.png",
      tags: ["Next.js", "Python", "TensorFlow", "D3.js"],
      liveUrl: "https://cubenotes-system.vercel.app/",
      codeUrl: "https://github.com/yourusername/dashboard-project",
      gradient: "from-yellow-500 to-orange-600",
    },
    {
      title: "Edu-Website",
      description:
        "Educational platform with online courses, quizzes, and student management features. Built with React, Node.js, and MongoDB.",
      image: "/real-estate-platform.png",
      tags: ["React", "Node.js"],
      liveUrl: "https://www.cubenotes.co.za/",
      codeUrl: "https://github.com/yourusername/edu-website",
      gradient: "from-indigo-500 to-purple-600",
    },
  ];

  const handleLiveDemoClick = (url: string) => {
    if (url && url !== "#") window.open(url, "_blank", "noopener,noreferrer");
  };
  const handleCodeClick = (url: string) => {
    if (url && url !== "#") window.open(url, "_blank", "noopener,noreferrer");
  };

  const scrollCarousel = (direction: "left" | "right") => {
    const node = carouselRef.current;
    if (!node) return;
    const cardWidth = node.firstElementChild?.clientWidth || 0;
    node.scrollBy({ left: direction === "left" ? -cardWidth - 24 : cardWidth + 24, behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      id="portfolio"
      className="py-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-yellow-500/10 to-transparent rounded-full -translate-y-48 translate-x-48 animate-pulse-slow"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full translate-y-48 -translate-x-48 animate-pulse-slow"></div>
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full animate-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <Badge className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white mb-4 px-4 py-1 text-sm font-medium">
            Our Work
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured
            <span className="block bg-gradient-to-r from-yellow-500 to-purple-400 bg-clip-text text-transparent animate-gradient">
              Projects
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of successful projects that showcase our expertise in creating innovative digital
            solutions across various industries and technologies.
          </p>
        </div>

        <div className="relative">
          {isMobile && canScrollLeft && (
            <button
              aria-label="Scroll Left"
              onClick={() => scrollCarousel("left")}
              className="absolute top-1/2 -translate-y-1/2 left-2 z-20 p-2 bg-slate-700/50 rounded-full hover:bg-slate-600 text-white transition-colors duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          {isMobile && canScrollRight && (
            <button
              aria-label="Scroll Right"
              onClick={() => scrollCarousel("right")}
              className="absolute top-1/2 -translate-y-1/2 right-2 z-20 p-2 bg-slate-700/50 rounded-full hover:bg-slate-600 text-white transition-colors duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <div
            ref={carouselRef}
            className={`${
              isMobile
                ? "flex flex-nowrap gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            }`}
          >
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`group hover:shadow-2xl transition-all duration-700 border-0 shadow-lg bg-slate-800/50 backdrop-blur-sm hover:-translate-y-2 hover:scale-105 overflow-hidden flex flex-col ${
                  isMobile ? "min-w-[85vw] snap-center" : "h-full"
                } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: `${index * 150}ms`, animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden h-48">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  />
                </div>

                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-slate-700 text-slate-300 hover:bg-slate-600 text-xs transition-colors duration-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-auto">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white hover:from-yellow-600 hover:to-purple-700 flex-1 transition-all duration-300 transform hover:scale-105"
                      onClick={() => handleLiveDemoClick(project.liveUrl)}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    {project.codeUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700 transition-all duration-300"
                        onClick={() => handleCodeClick(project.codeUrl)}
                      >
                        <Github className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <Button
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-800/50 hover:text-white transition-colors duration-300"
            onClick={() => window.open("https://github.com/yourusername", "_blank")}
          >
            View All Projects
          </Button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.15; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-gradient { background-size: 200% 200%; animation: gradient 3s ease infinite; }
        .overflow-x-auto::-webkit-scrollbar { display: none; }
        .overflow-x-auto { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}
