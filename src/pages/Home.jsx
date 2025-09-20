import AboutSection from "../components/home/AboutUsSec";
import ApproachSection from "../components/home/Approach";
import ContactSection from "../components/home/ContactSec";
import Hero from "../components/home/Hero";
import IndustriesSection from "../components/home/Industries";
import ServicesSection from "../components/home/ServicesSec";
import TechnologySection from "../components/home/Tech";
import TestimonialSection from "../components/home/Testi";
import WhyChooseUsSection from "../components/home/Why";


export const Home = () => {
  return (
    <main className="flex flex-col">
      <Hero />
      <AboutSection />
      <ServicesSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <ApproachSection />
      <TechnologySection />
      <TestimonialSection />
      <ContactSection />
    </main>
  );
};