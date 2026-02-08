"use client";

import { useState } from "react";

const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL!;

export const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (!formData.name.trim()) {
      alert("Enter your name");
      return false;
    }

    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      alert("Enter valid 10 digit phone");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setIsSubmitting(true);

      await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          time: new Date().toLocaleString(),
        }),
      });

      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        setFormData({ name: "", phone: "" });
      }, 2000);
    } catch (error) {
      alert("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="enquiry" className="flex-1">
      <div className="mx-md w-full rounded-2xl border border-border-light bg-amber-50 p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-text-primary">
          Request a call back
        </h2>

        {!showSuccess ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Full name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-lg border px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-accent-primary/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Phone number
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                placeholder="WhatsApp / mobile"
                maxLength={10}
                className="w-full rounded-lg border px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-accent-primary/20"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex w-full items-center justify-center rounded-lg bg-accent-primary px-4 py-3.5 text-sm font-semibold text-bg-main shadow-lg hover:bg-accent-primary/90 disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Request a call back"}
            </button>
          </form>
        ) : (
          <div className="py-6 text-center">
            <p className="font-semibold text-green-600">
              Thank you! We will call you shortly.
            </p>
          </div>
        )}

        <p className="pt-3 text-[11px] text-text-secondary">
          Your contact details are safe with us.
        </p>
      </div>
    </div>
  );
};
