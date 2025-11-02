import { Newspaper, Pipette, RulerDimensionLine, Settings, Speech, Wrench } from "lucide-react";
import { motion } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      icon: <Settings className="w-12 h-12 text-blue-500" />,
      desc: "Gestion de la maintenance des machines",
    },
    {
      icon: <Wrench className="w-12 h-12 text-green-500" />,
      desc: "Installation et montage d'équipements industriels",
    },
    {
      icon: <Newspaper className="w-12 h-12 text-yellow-500" />,
      desc: "Remise en état / rénovation des machines",
    },
    {
      icon: <Speech className="w-12 h-12 text-purple-500" />,
      desc: "Assistance technique et dépannage",
    },
  ];
  const features2 = [
    {
      icon: <RulerDimensionLine className="w-12 h-12 text-red-500" />,
      desc: "Confection de pieces mecano-soudées",
    },
    {
      icon: <Pipette className="w-12 h-12 text-orange-500" />,
      desc: "Pose de tuyauteries et circuit vapeur",
    },
    {
      icon: <Newspaper className="w-12 h-12 text-pink-500" />,
      desc: "Installation et cablage electrique",
    },
    {
      icon: <Speech className="w-12 h-12 text-black-500" />,
      desc: "Supervision de chantier",
    },
  ];

  return (
    <section
      id="features"
      className="min-h-screen bg-gray-100 py-20 px-6 flex flex-col items-center"
      
    >
      <h2 className="text-4xl font-bold mb-12 text-indigo-600">Nos Services</h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center space-y-4 hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3, duration: 0.8 }}
          >
            <motion.div
              className="mb-4"
              whileHover={{ rotate: 360, transition: { duration: 1, ease: "easeInOut" } }}
            >
              {f.icon}
            </motion.div>

            <p className="text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-4 gap-8 py-8 max-w-6xl mx-auto">
        {features2.map((f, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center space-y-4 hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3, duration: 0.8 }}
          >
            <motion.div
              className="mb-4"
              whileHover={{ rotate: 360, transition: { duration: 1, ease: "easeInOut" } }}
            >
              {f.icon}
            </motion.div>

            <p className="text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}