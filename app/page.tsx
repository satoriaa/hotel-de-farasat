import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Rooms from "@/components/Rooms";
import Facilities from "@/components/Facilities";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import FloatingWA from "@/components/FloatingWa";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Rooms />
      <Facilities />
      <Location />
      <Footer />
      <FloatingWA />
    </main>
  );
}