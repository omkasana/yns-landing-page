"use client";

import { useState } from "react";

const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL!;

export const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [errors, setErrors] = useState({ name: "", phone: "" });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = { name: "", phone: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("FORM SUBMIT TRIGGERED");

    console.log("Submitting form:", formData);

    if (!validateForm()) return;

    try {
      setIsSubmitting(true);

      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
        }),
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        setIsModalOpen(false);
        setFormData({ name: "", phone: "" });
      }, 2000);
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: "", phone: "" });
    setErrors({ name: "", phone: "" });
    setShowSuccess(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border-light bg-bg-main/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-primary text-xs font-semibold tracking-tight text-bg-main">
              YNS
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">
                YNS Infratech
              </p>
              <p className="text-[11px] text-text-secondary leading-tight">
                Indraprastha, Ghaziabad
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="rounded-full bg-accent-primary px-3 py-2 text-xs font-medium text-bg-main shadow-sm hover:bg-accent-primary/90 md:px-4 md:text-sm"
          >
            Request call back
          </button>
        </nav>
      </header>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-md rounded-lg bg-bg-main shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 text-text-secondary hover:text-text-primary"
            >
              ✕
            </button>

            {!showSuccess ? (
              <>
                <div className="border-b border-border-light px-6 py-4">
                  <h2 className="text-xl font-semibold">Request a Call Back</h2>
                  <p className="mt-1 text-sm text-text-secondary">
                    Fill in your details and we'll get back to you
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-lg border px-4 py-2.5 text-sm"
                        placeholder="Enter your name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border px-4 py-2.5 text-sm"
                        placeholder="Enter 10-digit phone number"
                        maxLength={10}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 rounded-lg border px-4 py-2.5 text-sm"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 rounded-lg bg-accent-primary px-4 py-2.5 text-sm text-white disabled:opacity-60"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="p-8 text-center">
                <h3 className="text-lg font-semibold">Request Submitted!</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  We'll call you back shortly
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
