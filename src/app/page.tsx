// app/page.tsx
"use client";
import { AmenitiesSection } from "@/components/Amenities";
import { Banner } from "@/components/Banner";
import { ComponentTab } from "@/components/componentTab";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import { OtherProjectsCarousel } from "@/components/OtherProjects";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {

  return (
    <div className="min-h-screen bg-bg-main text-text-primary">
      {/* Navbar - mobile optimized */}


      <Header />
      {/* <Banner /> */}
      <main className="pt-16">

        <section className="relative overflow-hidden bg-bg-main min-h-[calc(100vh-200px)]">
          {/* Background image */}
          <div className="pointer-events-none absolute inset-0 bg-[url('/images/main-image3.png')] bg-cover bg-center bg-no-repeat" />

          {/* Gray overlay */}
          <div className="pointer-events-none absolute inset-0 bg-black/30" />

          {/* Content */}
          <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-12 pt-8 md:flex-row md:gap-14 md:px-6 md:pb-16 lg:px-8 lg:pt-12">
            {/* Left content */}
            <div className="flex flex-1 flex-col justify-center space-y-5 text-white">
              <p className="max-w-xl text-sm leading-relaxed sm:text-base">
                Live in a thoughtfully planned residential community by YNS Infratech at
                Indraprastha, Ghaziabad with secure access, open green areas, and excellent
                connectivity to NCR.
              </p>

              {/* Quick highlights */}
              <div className="grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="rounded-md border border-border-light bg-amber-50 p-4 shadow-sm ">
                  <p className="text-sm font-medium text-text-primary">Prime location</p>
                  <p className="mt-1 text-xs text-text-secondary sm:text-sm">
                    Easy access to schools, hospitals &amp; major roads.
                  </p>
                </div>

                <div className="rounded-md border border-border-light bg-amber-50 p-4 shadow-sm">
                  <p className="text-sm font-medium text-text-primary">
                    Smart 2 &amp; 3 BHK layouts
                  </p>
                  <p className="mt-1 text-xs text-text-secondary sm:text-sm">
                    Planned for light, ventilation and usable space.
                  </p>
                </div>

                <div className="rounded-md border border-border-light bg-amber-50 p-4 shadow-sm">
                  <p className="text-sm font-medium text-text-primary">Gated &amp; secure</p>
                  <p className="mt-1 text-xs text-text-secondary sm:text-sm">
                    Controlled entry, CCTV and peaceful surroundings.
                  </p>
                </div>

                <div className="rounded-md border border-border-light bg-amber-50 p-4 shadow-sm">
                  <p className="text-sm font-medium text-text-primary">Loan assistance</p>
                  <p className="mt-1 text-xs text-text-secondary sm:text-sm">
                    Support from enquiry to registration &amp; possession.
                  </p>
                </div>
              </div>

              {/* Steps */}
              <div className="flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-primary text-[11px] font-semibold text-white">
                    1
                  </span>
                  <p className="text-text-white">
                    Share your details in the form.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-primary text-[11px] font-semibold text-white">
                    2
                  </span>
                  <p className="text-white">
                    Get a call with pricing, floor plans &amp; availability.
                  </p>
                </div>
              </div>
            </div>

            {/* Right form */}

            <LeadForm />

          </div>
        </section>



        {/* Hero Form & Content */}


        {/* NEW: Building Exterior Section (Image + Title + Description) */}
        <section className="bg-bg-surface py-12">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">

            <div className="mt-6 flex flex-col items-center md:mt-8">
              <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                Overview
              </h2>

              <Image
                src="/text-underline.svg"
                width={300}
                height={80}
                alt="Overview underline"
                className="my-4"
              />

              <p className="mx-auto mt-3 max-w-4xl text-center text-sm leading-relaxed text-text-secondary sm:text-base">
                Our contemporary residential towers feature elegant facades, optimized natural
                lighting, and premium finishes. Each apartment is designed to offer spacious
                living with modern amenities, perfect for families seeking quality homes in
                Ghaziabad's prime location.   Our contemporary residential towers feature elegant facades, optimized natural
                lighting, and premium finishes. Each apartment is designed to offer spacious
                living with modern amenities, perfect for families seeking quality homes in
                Ghaziabad's prime location.  Our contemporary residential towers feature elegant facades, optimized natural
                lighting, and premium finishes. Each apartment is designed to offer spacious
                living with modern amenities, perfect for families seeking quality homes in
                Ghaziabad's prime location.
              </p>
            </div>


          </div>
        </section>



        <ComponentTab />

        <AmenitiesSection />



        {/* Interior Gallery Section */}
        <section className="bg-bg-surface py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            {/* Title with underline */}
            <div className="flex flex-col items-center mb-12">
              <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                Interior Showcase
              </h2>
              <Image
                src="/text-underline.svg"
                width={300}
                height={80}
                alt="Decorative underline"
                className="my-4"
              />
              <p className="mt-3 text-sm text-text-secondary sm:text-base text-center max-w-2xl">
                Experience thoughtfully designed interiors with premium finishes and modern aesthetics
              </p>
            </div>

            {/* Responsive Grid: Smaller images - 1→2→4 columns */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
              {/* Top Row - 4 Images */}
              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior018.jpg"
                    alt="Modern living room"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior019.jpg"
                    alt="Spacious bedroom"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior020.jpg"
                    alt="Contemporary kitchen"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior017.jpg"
                    alt="Luxury bathroom"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Bottom Row - 4 Images */}
              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior022.jpg"
                    alt="Private balcony"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior023.jpg"
                    alt="Elegant dining area"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior024.jpg"
                    alt="Modern study room"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-500 hover:shadow-xl hover:scale-102">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-48 xl:h-52 overflow-hidden">
                  <img
                    src="/interior/interior025.jpg"
                    alt="Grand entrance foyer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <p className="text-sm text-text-secondary mb-4">
                Schedule a site visit to experience these interiors in person
              </p>
              <button className="px-6 py-3 bg-accent-primary text-white font-semibold rounded-lg shadow-md hover:bg-accent-primary/90 hover:shadow-xl transition-all duration-300 hover:scale-105">
                Book a Visit
              </button>
            </div>
          </div>
        </section>







        {/* Image Carousel */}
        {/* <OtherProjectsCarousel /> */}

        {/* Highlights */}
        <section id="highlights" className="border-t border-border-light bg-bg-main">
          <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8">
            <h2 className="text-center text-xl font-semibold tracking-tight sm:text-2xl">
              Project highlights
            </h2>
            <p className="mt-2 text-center text-sm text-text-secondary max-w-xl mx-auto">
              Everything you need for comfortable, daily living in a well-connected part of Ghaziabad.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-border-light bg-bg-surface p-5">
                <p className="text-sm font-semibold text-text-primary">
                  Thoughtful planning
                </p>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  Efficient floor plans for 2 &amp; 3 BHK units with proper light,
                  ventilation and usable balconies.
                </p>
              </div>
              <div className="rounded-2xl border border-border-light bg-bg-surface p-5">
                <p className="text-sm font-semibold text-text-primary">
                  Everyday convenience
                </p>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  Close to schools, daily markets, healthcare and public transport.
                </p>
              </div>
              <div className="rounded-2xl border border-border-light bg-bg-surface p-5">
                <p className="text-sm font-semibold text-text-primary">
                  Reliable developer
                </p>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  YNS Infratech is focused on delivering value homes with clear
                  communication and support.
                </p>
              </div>
            </div>
          </div>
        </section>




<ContactSection/>


        {/* Location */}
        <section id="location" className="border-t border-border-light bg-bg-main">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
            <div>
              <h3 className="text-base font-semibold text-text-primary sm:text-lg">
                Well-connected Indraprastha, Ghaziabad
              </h3>
              <p className="mt-1 text-sm text-text-secondary max-w-xl leading-relaxed">
                Convenient access to Ghaziabad and NCR with proximity to key roads, schools and
                everyday facilities makes it a practical choice for families.
              </p>
            </div>
            <a
              href="#enquiry"
              className="inline-flex w-full items-center justify-center rounded-full border border-accent-primary bg-transparent px-5 py-3 text-sm font-medium text-accent-primary hover:bg-accent-primary hover:text-white transition-all md:w-auto"
            >
              Talk to our team
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
