import type { Metadata } from "next";
import Hero from "@/components/sections/home/Hero";
import Features from "@/components/sections/home/Features";
import Categories from "@/components/sections/home/Categories";
import FeaturedPets from "@/components/sections/home/FeaturedPets";
import HowItWorks from "@/components/sections/home/HowItWorks";
import Testimonials from "@/components/sections/home/Testimonials";
import CTA from "@/components/sections/home/CTA";
import Newsletter from "@/components/sections/home/Newsletter";

export const metadata: Metadata = {
  description:
    "PawGuard connects rescued animals with loving families. Adopt a pet, report lost animals, or support rescue efforts in your community.",
  openGraph: {
    title: "PawGuard — Find Your New Best Friend",
    description:
      "PawGuard connects rescued animals with loving families. Adopt a pet, report lost animals, or support rescue efforts.",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Categories />
      <FeaturedPets />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <Newsletter />
    </>
  );
}
