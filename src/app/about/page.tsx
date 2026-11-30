import PageHeader from "@/components/global/page-header";
import ScrollingExperienceSection from "@/components/global/ScrollingExperienceSection";
import Benifits from "@/components/page-sections/benifits";
import ContactForm from "@/components/page-sections/contactForm";
import ContactSection from "@/components/page-sections/contactSection";
import CourseSection from "@/components/page-sections/courses";
import Features from "@/components/page-sections/features";
import WhyChoosUs from "@/components/page-sections/whyChooseUs";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/about",
  },
  title: "About Delta International Institute Bangalore | Delta",
  description:
      "Delta International Institute is a Dubai-based trading academy and Guinness World Record holder, now teaching forex & crypto trading in Bangalore.",
  keywords: [
    "trading academy",
    "trading academy bangalore",
    "trading academy bangalore",
    "trading academy bangalore",
    "trading academy bangalore",
    "Delta International trading",
    "Delta International trading academy",
    "Delta International trading academy bangalore",
    "Delta International trading academy bangalore",
    "Delta International trading academy bangalore",
    "Delta International trading academy bangalore",
  ],
  openGraph: {
    title: "About Delta International Institute Bangalore | Delta",
    description:
      "Delta International Institute is a Dubai-based trading academy and Guinness World Record holder, now teaching forex & crypto trading in Bangalore.",
    images: ["/images/logo.png"],
  },
};

const page = () => {
  return (
    <div id="tt-page-content">
      <PageHeader
        description1="About Us"
        description2="We are a team of experienced traders and analysts who are dedicated to helping you achieve your trading goals."
        firstTitle="About Us"
        secondTitle="About Us"
        maskTitle="Who We Are"
      />
      <div id="tt-page-content">
        <WhyChoosUs />

        <ScrollingExperienceSection />
        <Features />
        <Benifits />
        <CourseSection />

        {/* <VideoPopup /> */}

        <ContactSection />
      </div>
    </div>
  );
};

export default page;
