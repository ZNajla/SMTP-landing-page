import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section 
    id="hero"
    className="relative h-screen flex items-center justify-center text-white text-center px-4 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/nicolas-j-leclercq-WJg2bynUWOk-unsplash.jpg')",
        }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#006ec2] to-[#3399ff] opacity-70"></div>

      {/* Animated Blobs */}
      <motion.div
        className="absolute w-72 h-72 bg-[#005bb5] rounded-full opacity-30 top-10 left-10"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-[#3388ff] rounded-full opacity-20 bottom-0 right-0"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl">
        <motion.h1
          className="text-6xl md:text-7xl font-bold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Bienvenue chez SMTP
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Votre partenaire en maintenance et installation industrielle
        </motion.p>
        <motion.a
          href="#features"
          className="bg-indigo-600 hover:bg-indigo-500 text-white py-3 px-6 rounded-lg transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          En savoir plus
        </motion.a>
      </div>
    </section>
  );
}