"use client";

import { useState } from "react";
import { MessageCircle, User, Mail, Phone, Building, DollarSign, Calendar, FileText } from "lucide-react";
import { Button } from "./ui/button";

export function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: ""
  });

  const [popup, setPopup] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.name || !formData.email || !formData.description) {
      setPopup({ message: "Please fill in all required fields (name, email, project description)", type: "error" });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "",
          company: formData.company || "",
          projectType: formData.projectType || "",
          budget: formData.budget || "",
          timeline: formData.timeline || "",
          description: formData.description || "",
          subject: `New Quote from ${formData.name}`
        }),
      });

      const result = await res.json();

      if (result.success) {
        setPopup({ message: "Quote request submitted successfully!", type: "success" });
        setFormData({ name: "", email: "", phone: "", company: "", projectType: "", budget: "", timeline: "", description: "" });
      } else {
        setPopup({ message: result.error || "Something went wrong", type: "error" });
      }
    } catch (error) {
      console.error(error);
      setPopup({ message: "Something went wrong. Please try again.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div>
      <div className="flex items-center mb-6">
        <div className="rounded-full p-3 mr-3 bg-yellow-500/20">
          <MessageCircle className="h-6 w-6 text-yellow-500" />
        </div>
        <h3 className="text-xl font-bold text-white">Get Free Quote</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center">
              <User className="h-4 w-4 mr-1" /> Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="Your full name"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center">
              <Mail className="h-4 w-4 mr-1" /> Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        {/* Phone & Company */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center">
              <Phone className="h-4 w-4 mr-1" /> Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="+27 (87) 265-9485"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center">
              <Building className="h-4 w-4 mr-1" /> Company
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="Your company name"
            />
          </div>
        </div>

        {/* Project Type & Budget */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Project Type *</label>
            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="">Select project type</option>
              <option value="website">Website Development</option>
              <option value="ecommerce">E-commerce Store</option>
              <option value="web-app">Web Application</option>
              <option value="mobile-app">Mobile Application</option>
              <option value="ui-ux">UI/UX Design</option>
              <option value="branding">Branding & Identity</option>
              <option value="seo">SEO Optimization</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center">
              <DollarSign className="h-4 w-4 mr-1" /> Budget Range
            </label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="">Select budget range</option>
              <option value="under-5k">Under R5,000</option>
              <option value="5k-10k">R5,000 - R10,000</option>
              <option value="10k-25k">R10,000 - R25,000</option>
              <option value="25k-50k">R25,000 - R50,000</option>
              <option value="50k-100k">R50,000 - R100,000</option>
              <option value="over-100k">Over R100,000</option>
              <option value="not-sure">Not sure yet</option>
            </select>
          </div>
        </div>

        {/* Timeline & Description */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300 flex items-center">
            <Calendar className="h-4 w-4 mr-1" /> Estimated Timeline
          </label>
          <input
            type="text"
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            placeholder="E.g., 1 month, 3-6 weeks"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300 flex items-center">
            <FileText className="h-4 w-4 mr-1" /> Project Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            placeholder="Describe your project, goals, and requirements..."
          />
        </div>

        <div className="flex justify-end pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white hover:from-yellow-600 hover:to-yellow-700"
          >
            {isSubmitting ? "Submitting..." : "Request Quote"}
          </Button>
        </div>
      </form>

      {popup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-slate-800 p-6 rounded-lg shadow-lg max-w-sm w-full text-center">
            <h4 className={`text-lg font-bold mb-2 ${popup.type === "success" ? "text-green-400" : "text-red-400"}`}>
              {popup.type === "success" ? "Success!" : "Error!"}
            </h4>
            <p className="text-white">{popup.message}</p>
            <Button onClick={() => setPopup(null)} className="mt-4 bg-yellow-500 text-white hover:bg-yellow-600">
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
