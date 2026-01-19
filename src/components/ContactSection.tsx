'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface ContactFormData {
    name: string;
    mobile: string;
    email: string;
    message: string;
    interest?: string;
    propertyType?: string;
}

export const ContactSection = () => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        mobile: '',
        email: '',
        message: '',
        interest: '',
        propertyType: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // POST API ready - Replace with your routes/api/contact/route.ts
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setShowSuccess(true);
                setFormData({ name: '', mobile: '', email: '', message: '', interest: '', propertyType: '' });
            }
        } catch (error) {
            console.error('Form submission error:', error);
        } finally {
            setIsSubmitting(false);
            // Auto hide popup after 4 seconds
            timeoutRef.current = setTimeout(() => {
                setShowSuccess(false);
            }, 4000);
        }
    };

    const handleCall = () => {
        const number = formData.mobile.replace(/[^0-9]/g, '') || '9810854387';
        window.location.href = `tel:+91${number}`;
    };

    const handleWhatsApp = () => {
        const number = formData.mobile.replace(/[^0-9]/g, '') || '9810854387';
        const message = encodeURIComponent(
            `Hi, I'm ${formData.name || 'interested'} in your property.\n` +
            `Interest: ${formData.interest || 'General Enquiry'}\n` +
            `Property: ${formData.propertyType || 'Not specified'}`
        );
        window.open(`https://wa.me/91${number}?text=${message}`, '_blank');
    };

    const handleEmail = () => {
        const subject = encodeURIComponent('Property Enquiry - YNS Infratech');
        const body = encodeURIComponent(
            `Hi,\n\nI'm ${formData.name || 'interested'} in your property.\n\n` +
            `Mobile: ${formData.mobile || 'Not provided'}\n` +
            `Email: ${formData.email || 'Not provided'}\n` +
            `Interested in: ${formData.interest || 'General Enquiry'}\n` +
            `Property Type: ${formData.propertyType || 'Not specified'}\n\n` +
            `Message: ${formData.message || 'Interested in learning more'}\n\n` +
            `Please contact me at your earliest convenience.`
        );
        window.location.href = `mailto:sales@ynsinfratech.com?subject=${subject}&body=${body}`;
    };

    return (
        <>
            {/* Main Contact Section - Map LEFT, Form RIGHT on Desktop */}
            <section className="py-16 bg-bg-main scale-95">
                <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                        {/* Map + Address Section - LEFT on Desktop */}
                        <div className="order-2 lg:order-1 space-y-6">
                            <div className="relative rounded-2xl shadow-2xl overflow-hidden h-[300px] md:h-[400px] lg:h-[450px] bg-gray-200">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3097.7871509774086!2d77.33005767497622!3d28.729189875612143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf900689a1527%3A0x8d42e0c2a0bc79b2!2sSHUBH%20BUILDERS!5e1!3m2!1sen!2sin!4v1767942921954!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="w-full h-full"
                                />

                            </div>

                            <div className="bg-bg-surface p-6 rounded-xl shadow-lg border border-border-light">
                                <h3 className="text-xl font-semibold text-text-primary mb-3">Our Office</h3>
                                <div className="space-y-2 text-sm text-text-secondary">
                                    <p><strong>YNS Infratech</strong></p>
                                    <p>Indraprastha Awasiya Yojna</p>
                                    <p>Loni Bhopura Rd</p>
                                    <p>Ghaziabad, Uttar Pradesh 201102</p>
                                    <p className="text-accent-primary font-semibold">9 AM - 7 PM (7 Days Open)</p>
                                </div>
                            </div>
                        </div>

                        {/* Form Section - RIGHT on Desktop */}
                        <div className="order-1 lg:order-2 space-y-6 ">
                            <div className="text-center lg:text-left">
                                <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl mb-4">
                                    Get In Touch
                                </h2>
                                <p className="text-sm text-text-secondary">
                                    Fill the form or contact us directly
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Basic Fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-border-light bg-bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-0 focus:border-accent-primary transition-all duration-300 shadow-sm"

                                            placeholder="Enter your name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">Mobile Number *</label>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            required
                                            value={formData.mobile}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-border-light bg-bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-0 focus:border-accent-primary transition-all duration-300 shadow-sm"

                                            placeholder="Enter mobile number"
                                        />
                                    </div>
                                </div>

                                {/* <div>
                                    <label className="block text-sm font-medium text-text-primary mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-xl border border-border-light bg-bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-0 focus:border-accent-primary transition-all duration-300 shadow-sm"

                                        placeholder="Enter your email"
                                    />
                                </div> */}

                                {/* Optional Fields - 2 Rows */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">Interested In</label>
                                        <select
                                            name="interest"
                                            value={formData.interest}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-border-light bg-bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-0 focus:border-accent-primary transition-all duration-300 shadow-sm"

                                        >
                                            <option value="">Select...</option>
                                            <option value="Buy">Buy</option>
                                            <option value="Sell">Sell</option>
                                            <option value="Rent">Rent</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">Property Type</label>
                                        <select
                                            name="propertyType"
                                            value={formData.propertyType}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-border-light bg-bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-0 focus:border-accent-primary transition-all duration-300 shadow-sm"

                                        >
                                            <option value="">Select...</option>
                                            <option value="2BHK">2BHK</option>
                                            <option value="3BHK">3BHK</option>
                                            <option value="4BHK">4BHK</option>
                                            <option value="Indipendent Floor">Indipendent Floor</option>
                                            <option value="Land">Land</option>
                                            <option value="Plots">Plots</option>
                                        </select>
                                    </div>
                                </div>

                                {/* <div>
                                    <label className="block text-sm font-medium text-text-primary mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        rows={4}
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-xl border border-border-light bg-bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-0 focus:border-accent-primary transition-all duration-300 shadow-sm"

                                        placeholder="Tell us about your requirements"
                                    />
                                </div> */}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 px-6 bg-accent-primary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:bg-accent-primary/90 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-accent-primary/50"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                                </button>
                            </form>

                            {/* Compact Quick Contact Buttons */}
                            <div className="pt-8 border-t border-border-light">
                                <p className="text-center text-sm text-text-secondary mb-6">Or contact us directly</p>
                                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                    <button
                                        onClick={handleCall}
                                        className="flex items-center justify-center gap-3 flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm font-semibold"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                                        </svg>
                                        Call Now
                                    </button>

                                    <button
                                        onClick={handleWhatsApp}
                                        className="flex items-center justify-center gap-3 flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm font-semibold"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.004a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98.998-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 6.99c-.003 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.86 11.86 0 0012.47 0C5.74.01-.52 5.77-.44 12.53c.09 6.74 5.65 12.2 12.5 12.12a11.88 11.88 0 007.97-3.09c.29-.28.5-.78.58-1.31.09-.54.04-1.12-.21-1.61-.26-.6-.67-1.1-1.16-1.42-.5-.33-1.08-.25-1.61-.09-.54.17-1.1.37-1.59.65-.49.28-1.1.54-1.74.8-.64.26-1.37.43-2.12.52-.75.09-1.53.11-2.33.05-1.01-.08-1.99-.43-2.86-.9-.87-.47-1.69-.99-2.42-1.58-.73-.59-1.4-1.28-1.99-2.08-.59-.8-.99-1.68-1.15-2.64-.16-.96-.05-1.9.29-2.74.34-.84.92-1.53 1.61-2 .69-.47 1.47-.79 2.33-.93.88-.14 1.78-.04 2.61.37.83.41 1.57.99 2.21 1.7.64.71 1.17 1.53 1.58 2.41.41.88.62 1.9.62 2.98 0 .85-.13 1.67-.38 2.47-.25.8-.62 1.52-1 2.17-.38.66-.76 1.24-1 1.77-.24.53-.38 1.06-.43 1.6-.05.54.04 1.07.24 1.56.2.49.52.91.92 1.27.4.36.88.65 1.42.86.54.21 1.11.33 1.69.36.58.03 1.17.01 1.76-.08.59-.07 1.17-.23 1.74-.47.57-.24 1.12-.55 1.64-.92.52-.37 1-.82 1.37-1.35.39-.53.72-1.12.98-1.77.26-.65.44-1.38.52-2.18.08-.8.02-1.61-.17-2.41-.19-.8-.52-1.57-.99-2.27-.47-.7-.99-1.35-1.58-1.91-.59-.56-1.25-1.02-1.97-1.38-.72-.36-1.48-.64-2.26-.84-.78-.2-1.56-.33-2.34-.38-.78-.05-1.56.02-2.33.16-.77.14-1.54.38-2.28.71-.74.33-1.46.76-2.15 1.27-.69.51-1.35 1.11-1.97 1.79-.62.68-1.15 1.45-1.58 2.31-.43.86-.75 1.79-.96 2.76-.21.97-.34 1.99-.38 3.04-.04 1.05.01 2.1.13 3.14.12.04 1.98 1.71 1.98 1.71z" />
                                        </svg>
                                        WhatsApp
                                    </button>

                                    <button
                                        onClick={handleEmail}
                                        className="flex items-center justify-center gap-3 flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm font-semibold"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                        </svg>
                                        Email
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Success Popup */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-bg-surface rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border-4 border-accent-primary/20 animate-bounce-in">
                        <div className="flex items-center justify-center w-20 h-20 bg-accent-primary/10 rounded-2xl mx-auto mb-6 border-4 border-accent-primary">
                            <svg className="w-12 h-12 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-text-primary text-center mb-4">Thank You!</h3>
                        <p className="text-text-secondary text-center mb-8 leading-relaxed">
                            Your enquiry has been sent successfully. Our team will contact you within 24 hours.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={handleWhatsApp}
                                className="flex-1 py-3 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                            >
                                WhatsApp
                            </button>
                            <button
                                onClick={handleCall}
                                className="flex-1 py-3 px-4 bg-accent-primary hover:bg-accent-primary/90 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                            >
                                Call Now
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes bounce-in {
                    0% { transform: scale(0.3); opacity: 0; }
                    50% { transform: scale(1.05); }
                    70% { transform: scale(0.9); }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.3s ease-out; }
                .animate-bounce-in { animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55); }
            `}</style>
        </>
    );
};
