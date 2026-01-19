'use client'

import { useState } from 'react'

export const Header = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState({ name: '', phone: '' })
    const [errors, setErrors] = useState({ name: '', phone: '' })
    const [showSuccess, setShowSuccess] = useState(false)

    const validateForm = () => {
        const newErrors = { name: '', phone: '' }
        let isValid = true

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
            isValid = false
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required'
            isValid = false
        } else if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
            newErrors.phone = 'Please enter a valid 10-digit phone number'
            isValid = false
        }

        setErrors(newErrors)
        return isValid
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        if (validateForm()) {
            // Handle form submission here (API call)
            console.log('Form submitted:', formData)
            
            setShowSuccess(true)
            setTimeout(() => {
                setShowSuccess(false)
                setIsModalOpen(false)
                setFormData({ name: '', phone: '' })
            }, 2000)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setFormData({ name: '', phone: '' })
        setErrors({ name: '', phone: '' })
        setShowSuccess(false)
    }

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-border-light bg-bg-main/95 backdrop-blur-md">
                <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-primary text-xs font-semibold tracking-tight text-bg-main">
                            YNS
                        </div>
                        <div>
                            <p className="text-sm font-semibold leading-tight">YNS Infratech</p>
                            <p className="text-[11px] text-text-secondary leading-tight">
                                Indraprastha, Ghaziabad
                            </p>
                        </div>
                    </div>

                    <div className="hidden items-center gap-6 text-sm md:flex">
                        <a href="#highlights" className="text-text-secondary hover:text-text-primary">
                            Highlights
                        </a>
                        <a href="#gallery" className="text-text-secondary hover:text-text-primary">
                            Gallery
                        </a>
                        <a href="#amenities" className="text-text-secondary hover:text-text-primary">
                            Amenities
                        </a>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="rounded-full bg-accent-primary px-3 py-2 text-xs font-medium text-bg-main shadow-sm hover:bg-accent-primary/90 md:px-4 md:text-sm"
                    >
                        Request call back
                    </button>
                </nav>
            </header>

            {/* Modal */}
            {isModalOpen && (
                <div 
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
                    onClick={closeModal}
                >
                    <div 
                        className="relative w-full max-w-md rounded-lg bg-bg-main shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            onClick={closeModal}
                            className="absolute right-4 top-4 text-text-secondary hover:text-text-primary"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {!showSuccess ? (
                            <>
                                {/* Modal Header */}
                                <div className="border-b border-border-light px-6 py-4">
                                    <h2 className="text-xl font-semibold">Request a Call Back</h2>
                                    <p className="mt-1 text-sm text-text-secondary">
                                        Fill in your details and we'll get back to you
                                    </p>
                                </div>

                                {/* Modal Body */}
                                <form onSubmit={handleSubmit} className="p-6">
                                    <div className="space-y-4">
                                        {/* Name Input */}
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium mb-2">
                                                Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className={`w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                                                    errors.name 
                                                        ? 'border-red-500 focus:ring-red-500/20' 
                                                        : 'border-border-light focus:ring-accent-primary/20'
                                                }`}
                                                placeholder="Enter your name"
                                            />
                                            {errors.name && (
                                                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                                            )}
                                        </div>

                                        {/* Phone Input */}
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium mb-2">
                                                Phone Number <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className={`w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                                                    errors.phone 
                                                        ? 'border-red-500 focus:ring-red-500/20' 
                                                        : 'border-border-light focus:ring-accent-primary/20'
                                                }`}
                                                placeholder="Enter 10-digit phone number"
                                                maxLength={10}
                                            />
                                            {errors.phone && (
                                                <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Modal Footer */}
                                    <div className="mt-6 flex gap-3">
                                        <button
                                            type="button"
                                            onClick={closeModal}
                                            className="flex-1 rounded-lg border border-border-light px-4 py-2.5 text-sm font-medium hover:bg-gray-50"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 rounded-lg bg-accent-primary px-4 py-2.5 text-sm font-medium text-bg-main shadow-sm hover:bg-accent-primary/90"
                                        >
                                            Submit
                                        </button>
                                    </div>
                                </form>
                            </>
                        ) : (
                            /* Success Message */
                            <div className="p-8 text-center">
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                                    <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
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
    )
}
