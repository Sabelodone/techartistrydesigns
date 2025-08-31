"use client";

import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Zap, Users, CheckCircle } from "lucide-react";
import { useScrollAnimation } from "../hooks/use-scroll-animation";

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for speed and performance. Your users will love the seamless experience we create.",
      gradient: "from-yellow-500 to-purple-600",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "Your success is our priority. We work closely with you throughout the entire development process.",
      gradient: "from-purple-600 to-yellow-500",
    },
    {
      icon: CheckCircle,
      title: "Quality Assured",
      description: "Rigorous testing and quality assurance ensure your project meets the highest standards.",
      gradient: "from-yellow-500 to-purple-600",
    },
  ];

  return (
    <section ref={ref} id="about" className="py-16 sm:py-20 bg-gradient-to-br from-slate-50 to-purple-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-br from-yellow-100/50 to-transparent rounded-full -translate-y-36 -translate-x-36"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tl from-purple-100/50 to-transparent rounded-full translate-y-36 translate-x-36"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}>
          <Badge className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white mb-4 text-xs sm:text-sm py-1 px-2">Why Choose Us</Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
            Crafting Digital
            <span className="block bg-gradient-to-r from-yellow-500 to-purple-600 bg-clip-text text-transparent">Masterpieces</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We combine technical expertise with creative vision to deliver exceptional digital solutions that drive business growth and user engagement.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className={`group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-white hover:-translate-y-1 sm:hover:-translate-y-2 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-6 sm:p-8 text-center">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${feature.gradient} rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  <feature.icon className="h-6 w-6 sm:h-10 sm:w-10 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 sm:mb-4 group-hover:text-purple-600 transition-colors">{feature.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}