"use client";

import React from "react";
import useLocomotiveScroll from "@/hooks/useLocomotiveScroll";
import LandingSection from "@/components/ui/LandingSection";
import Marquee from "@/components/ui/Marquee";
import AboutUs from "@/components/ui/AboutUs";
import Services from "@/components/ui/Services";
import Portfolio from "@/components/ui/Portfolio";
import Footer from "@/components/Footer";
import Testimonials from "@/components/ui/Testimonials";

export default function Home() {

  // Initialize Locomotive Scroll
  useLocomotiveScroll();

  return (
    <div>
      {/* Hero Section */}
      <LandingSection/>     
      {/* Marquee Section (Overlapping Hero) */}
      <Marquee />
      {/* about us section */}
      <AboutUs/>
      {/* Services section */}
      <Services/>
      {/* Portfolio section */}
      <Portfolio/>
      {/* testimonials section */}
      <Testimonials/>
      {/* footer */}
      <Footer/>
    </div>
  );
}
