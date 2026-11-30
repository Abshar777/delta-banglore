import PageHeader from "@/components/global/page-header";
import GalleryGrid from "@/components/page-sections/galleryGrid";
import { Metadata } from "next";
import React from "react";


export const metadata: Metadata = {
  alternates: {
    canonical: "/gallery",
  },
  title: "Photos – Delta Trading Academy Bangalore Classes & Events",
  description:
      "Photos of Delta Trading Academy Bangalore: our Residency Road classroom, live trading sessions, seminars, the Guinness World Record and student certificates.",
  keywords: [
    "trading academy",
    "trading academy bangalore",
  ],
  openGraph: {
    title: "Photos – Delta Trading Academy Bangalore Classes & Events",
    description:
      "Photos of Delta Trading Academy Bangalore: our Residency Road classroom, live trading sessions, seminars, the Guinness World Record and student certificates.",
    images: ["/images/logo.png"],
  },
};

const page = () => {
  return (
    <div id="tt-page-content">
      <PageHeader
        description1="Gallery"
        description2="A glimpse into our trading sessions, events, and community."
        firstTitle="Gallery"
        secondTitle="Gallery"
        maskTitle="Gallery"
      />
      <GalleryGrid />
    </div>
  );
};

export default page;
