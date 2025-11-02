import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-white px-6 py-24"
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          className="text-gray-800"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-indigo-600">À propos</h2>
          <p className="text-lg text-gray-700 text-center">
            Votre partenaire de confiance pour vos projets industriels !<br />
            Spécialistes en maintenance et installation industrielle,  nous assurons la prise en charge de vos travaux neufs, la remise en état et l’entretien de vos équipements, afin de garantir leur fonctionnement optimal et durable.
            Des solutions sur mesure pour optimiser la performance et la durabilité de vos installations.
          </p>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/christina-hawkins-VDpYOvZm2Ok-unsplash.jpg"
            alt="About us"
            className="rounded-2xl shadow-xl object-cover w-full max-w-2xl"
            whilehover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </div>
    </section>
  );
}