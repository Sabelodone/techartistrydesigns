"use client";

import { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, Building } from "lucide-react";
import { Button } from "./ui/button";

interface ScheduleFormProps {
  setSubmitted: (submitted: boolean) => void;
}

export function ScheduleForm({ setSubmitted }: ScheduleFormProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    meetingType: "consultation",
    notes: ""
  });
  const [popup, setPopup] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const timeSlots: string[] = [];
  for (let hour = 9; hour <= 17; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      timeSlots.push(`${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`);
    }
  }

  const today = new Date();
  const dates: string[] = [];
  for (let i = 1; i <= 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    if (date.getDay() !== 0 && date.getDay() !== 6) dates.push(date.toISOString().split("T")[0]);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      setPopup({ message: "Please select both a date and time for your meeting", type: "error" });
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "",
          company: formData.company || "",
          meetingType: formData.meetingType || "",
          date: selectedDate,
          time: selectedTime,
          notes: formData.notes || "",
          subject: `Meeting Request from ${formData.name}`
        }),
      });

      const result = await res.json();

      if (result.success) {
        setPopup({ message: "Meeting request sent successfully!", type: "success" });
        setFormData({ name: "", email: "", phone: "", company: "", meetingType: "consultation", notes: "" });
        setSelectedDate(null);
        setSelectedTime("");
        setSubmitted(true);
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
        <div className="rounded-full p-3 mr-3 bg-purple-500/20">
          <Calendar className="h-6 w-6 text-purple-400" />
        </div>
        <h3 className="text-xl font-bold text-white">Schedule a Call</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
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
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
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
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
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
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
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
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Your company name"
            />
          </div>
        </div>

        {/* Meeting type */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Meeting Type</label>
          <select
            name="meetingType"
            value={formData.meetingType}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="consultation">Initial Consultation</option>
            <option value="project-discussion">Project Discussion</option>
            <option value="quote-review">Quote Review</option>
            <option value="technical">Technical Discussion</option>
          </select>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center">
              <Calendar className="h-4 w-4 mr-1" /> Select Date *
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
              {dates.map(date => {
                const dateObj = new Date(date);
                const day = dateObj.getDate();
                const month = dateObj.toLocaleString("default", { month: "short" });
                const weekday = dateObj.toLocaleString("default", { weekday: "short" });
                return (
                  <div
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`p-2 border rounded-md text-center cursor-pointer transition-colors ${
                      selectedDate === date
                        ? "bg-purple-600 border-purple-500 text-white"
                        : "bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    <div className="text-xs">{weekday}</div>
                    <div className="font-medium">{day} {month}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center">
              <Clock className="h-4 w-4 mr-1" /> Select Time *
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
              {timeSlots.map(time => (
                <div
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-2 border rounded-md text-center cursor-pointer transition-colors ${
                    selectedTime === time
                      ? "bg-purple-600 border-purple-500 text-white"
                      : "bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600"
                  }`}
                >
                  {time}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Additional Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Any additional information..."
          />
        </div>

        <div className="flex justify-end pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700"
          >
            {isSubmitting ? "Submitting..." : "Schedule Call"}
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
            <Button onClick={() => setPopup(null)} className="mt-4 bg-purple-500 text-white hover:bg-purple-600">
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
