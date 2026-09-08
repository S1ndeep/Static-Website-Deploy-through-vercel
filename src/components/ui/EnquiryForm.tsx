"use client";

import { useState } from "react";
import Button from "./Button";
import { submitEnquiry } from "@/lib/services";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface EnquiryFormProps {
  type?: "admission" | "contact";
  className?: string;
}

export default function EnquiryForm({
  type = "admission",
  className = "",
}: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    phone: "",
    email: "",
    grade: "Primary (Class 1-5)",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    // Basic validation
    if (!formData.parentName.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in your name and a valid phone number.");
      return;
    }

    try {
      const res = await submitEnquiry(formData);
      if (res.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again later.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 mb-4" />
        <h3 className="text-xl font-bold text-slate-900 mb-2">Enquiry Received</h3>
        <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base">
          Thank you for reaching out to Sri Chanukya School. Our admissions counsellor will get in touch with you shortly.
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setFormData({
              parentName: "",
              studentName: "",
              phone: "",
              email: "",
              grade: "Primary (Class 1-5)",
              message: "",
            });
          }}
          className="mt-6 text-sm font-semibold text-blue-900 hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {status === "error" && (
        <div className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="parentName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            {type === "admission" ? "Parent / Guardian Name *" : "Your Name *"}
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            required
            value={formData.parentName}
            onChange={handleChange}
            placeholder="e.g. Ramesh V."
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-colors"
          />
        </div>

        {type === "admission" && (
          <div>
            <label
              htmlFor="studentName"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Student Name
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="e.g. Ananya V."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-colors"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. +91 98765 43210"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. parent@example.com"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-colors"
          />
        </div>
      </div>

      {type === "admission" && (
        <div>
          <label
            htmlFor="grade"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Grade / Class of Interest
          </label>
          <select
            id="grade"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 bg-white transition-colors"
          >
            <option value="Pre-Primary / Kindergarten">Pre-Primary / Kindergarten</option>
            <option value="Primary (Class 1-5)">Primary (Class 1 - 5)</option>
            <option value="Middle School (Class 6-8)">Middle School (Class 6 - 8)</option>
            <option value="Secondary (Class 9-10)">Secondary (Class 9 - 10)</option>
            <option value="Senior Secondary">Senior Secondary</option>
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
        >
          {type === "admission" ? "Questions or Comments" : "Message *"}
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Feel free to share any specific queries or preferences..."
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-colors resize-none"
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : type === "admission" ? (
            "Submit Admissions Enquiry"
          ) : (
            "Send Message"
          )}
        </Button>
      </div>

      <p className="text-[11px] text-slate-400 text-center">
        Your information is kept confidential and used solely for admission communication.
      </p>
    </form>
  );
}
