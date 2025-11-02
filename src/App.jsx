import { motion } from "framer-motion";
import FeaturesSection from "./FeaturesSection";
import AboutSection from "./AboutSection";
import HeroSection from "./HeroSection";
import ContactSection from "./ContactSection";
import HeaderSection from "./HeaderSection";
import FooterSection from "./FooterSection";

export default function App() {
  return (
    <div className="font-sans scroll-smooth">
      {/* Navigation */}
     <HeaderSection />

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* About Section */}
      <AboutSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <FooterSection />
    </div>
  );
}