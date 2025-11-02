import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-4 left-3 right-3 w-[90%] md:w-[98%] z-50 rounded-3xl transition-all duration-500 backdrop-blur-md ${
        scrolled
          ? "bg-[#006ec2]/90 shadow-lg text-white"
          : "bg-white/10 text-white"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="flex justify-between items-center px-8 py-4">
        <h1 className="text-2xl font-bold tracking-wide">SMTP</h1>

        <ul className="flex gap-8 font-medium">
          <li><a href="#hero" className="hover:text-gray-200 transition">Accueil</a></li>
          <li><a href="#features" className="hover:text-gray-200 transition">Services</a></li>
          <li><a href="#about" className="hover:text-gray-200 transition">À propos</a></li>
          <li><a href="#contact" className="hover:text-gray-200 transition">Contact</a></li>
        </ul>
      </nav>
    </motion.header>
  );
}
