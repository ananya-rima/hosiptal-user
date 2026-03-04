import Navbar from "../layout/navbar";
import Hero from "../layout/hero";
import Services from "../layout/services";
import Doctors from "../layout/doctors";
import Stats from "../layout/stats";
import Testimonials from "../layout/testimonial";
import EmergencyCTA from "../layout/emergencyCTA";
import Footer from "../layout/footer";
import Gallery from "../layout/gallery";
import Awards from "../layout/award";
import AboutSection from "../layout/abouthospital";
import Facilities from "../layout/facilities";

export default function HomePage() {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Sections */}
      <Hero />
       <AboutSection />
      <Services />
       <Facilities />
      <Doctors />
        {/* <Gallery /> */}
      <Stats />
      <Awards />
      <Testimonials />
      <EmergencyCTA />
      <Footer />
    </div>
  );
}