import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { Zones } from "@/components/sections/zones";
import { FeaturedTreatments } from "@/components/sections/featured-treatments";
import { Testimonials } from "@/components/sections/testimonials";
import { Location } from "@/components/sections/location";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Zones />
        <FeaturedTreatments />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </>
  );
}
