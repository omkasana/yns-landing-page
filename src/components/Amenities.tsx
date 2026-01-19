// Restructured Amenities Component - Top: Image Left + Facilities Right | Bottom: Text Left + Image Right
import Image from "next/image";

export const AmenitiesSection = () => {
    return (
        <>
            {/* Section 1: Image LEFT + Nearby Facilities RIGHT */}
            <section className="bg-bg-main py-16">
                <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
                    {/* Title with underline */}
                    <div className="flex flex-col items-center mb-12">
                        <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                            Nearby Facilities
                        </h2>
                        <Image
                            src="/text-underline.svg"
                            width={300}
                            height={80}
                            alt="Decorative underline"
                            className="my-4"
                        />
                        <p className="mt-3 text-sm text-text-secondary sm:text-base text-center">
                            Everything you need within easy reach
                        </p>
                    </div>

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:gap-16 items-center">
                        {/* Left - Image */}
                        <div className="hidden md:block relative overflow-hidden rounded-2xl shadow-2xl h-[350px] md:h-[500px] lg:h-[550px] order-2 md:order-1">
                            <img
                                src="/images/main-image2.png"
                                alt="Nearby facilities and location"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Right - 8 Facility Cards Grid */}
                        <div className="order-1 md:order-2">
                            <div className="grid grid-cols-2 gap-4 sm:gap-5">
                                {[
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                        ),
                                        title: 'Schools',
                                        distance: 'Under 1 km',
                                        delay: '0ms'
                                    },
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                        ),
                                        title: 'Hospitals',
                                        distance: '3 km',
                                        delay: '100ms'
                                    },
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                            </svg>
                                        ),
                                        title: 'Shopping & D-Mart',
                                        distance: '2 km',
                                        delay: '200ms'
                                    },
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                            </svg>
                                        ),
                                        title: 'Metro Station',
                                        distance: 'Under 7 km',
                                        delay: '300ms'
                                    },
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                            </svg>
                                        ),
                                        title: 'Parks',
                                        distance: 'Walking distance',
                                        delay: '400ms'
                                    },
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        ),
                                        title: 'Restaurants',
                                        distance: 'Walking distance',
                                        delay: '500ms'
                                    },
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                                            </svg>
                                        ),
                                        title: 'Gym & Fitness',
                                        distance: 'Walking distance',
                                        delay: '600ms'
                                    },
                                    {
                                        icon: (
                                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        ),
                                        title: 'Local Facilities',
                                        distance: 'Nearby',
                                        delay: '700ms'
                                    },
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="group rounded-xl border border-border-light bg-bg-surface p-4 shadow-md transition-all duration-500 hover:shadow-xl hover:scale-105 hover:-translate-y-1 animate-slide-up opacity-0"
                                        style={{
                                            animationDelay: item.delay,
                                            animationFillMode: 'forwards'
                                        }}
                                    >
                                        <div className="flex flex-col items-center gap-2 text-center">
                                            {/* Larger Icon with gradient */}
                                            <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary/20 to-accent-gold/20 text-accent-primary transition-all duration-300 group-hover:from-accent-primary/30 group-hover:to-accent-gold/30 group-hover:scale-110 group-hover:rotate-6">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-text-primary text-xs sm:text-sm">
                                                    {item.title}
                                                </p>
                                                <p className="mt-1 text-[10px] sm:text-xs text-text-secondary">
                                                    {item.distance}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Amenities Text LEFT + Image RIGHT */}
            <section className="bg-bg-surface py-16">
                <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:gap-16 items-center">
                        {/* Left - Amenities List */}
                        {/* <div className="order-2 md:order-1">
                            <h3 className="text-xl font-semibold text-text-primary sm:text-2xl mb-6">
                                World-Class Amenities
                            </h3>

                            <div className="space-y-3">
                                {[
                                    'Premium clubhouse with modern architecture',
                                    'Landscaped gardens and green open spaces',
                                    '24/7 security with CCTV surveillance',
                                    'State-of-the-art fitness center',
                                    'Swimming pool and wellness facilities',
                                    'Children\'s play area and activity zones',
                                    'Power backup and water supply systems',
                                    'Ample parking with visitor spaces',
                                    'Jogging track and outdoor sports courts',
                                    'Community hall for social gatherings',
                                ].map((amenity, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 animate-fade-in"
                                        style={{ animationDelay: `${index * 80}ms` }}
                                    >
                                        <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent-primary">
                                            <svg className="h-3 w-3 text-bg-main" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <p className="text-sm text-text-secondary leading-relaxed sm:text-base">
                                            {amenity}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div> */}

                        {/* Right - Image */}
                        {/* <div className="relative overflow-hidden rounded-2xl shadow-2xl h-[350px] md:h-[500px] lg:h-[550px] order-1 md:order-2">
                            <img
                                src="/images/lifestyle-benefits.webp"
                                alt="Premium amenities and lifestyle"
                                className="h-full w-full object-cover"
                            />
                        </div> */}
                    </div>
                </div>
            </section>

            {/* Animations */}
            <style jsx>{`
                @keyframes slide-up {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateX(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .animate-slide-up {
                    animation: slide-up 0.6s ease-out;
                }

                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                    opacity: 0;
                }
            `}</style>
        </>
    );
};
