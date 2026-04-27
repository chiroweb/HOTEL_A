import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Concept } from "@/components/sections/Concept";
import { Exterior } from "@/components/sections/Exterior";
import { Interior } from "@/components/sections/Interior";
import { Amenity } from "@/components/sections/Amenity";
import { Faq } from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Concept />
        <Exterior />
        <Interior />
        <Amenity />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
