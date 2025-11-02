import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { useState } from "react";

export default function ContactSection() {
    const [loading, setLoading] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .sendForm(
                "service_wll8xdg", // ✅ your Service ID
                "template_dx1f7ue", // ✅ your Template ID
                e.target,
                "NtjUl0UXYl4EYccYx" // ✅ your Public Key
            )
            .then(
                () => {
                    alert("✅ Message envoyé avec succès !");
                    e.target.reset();
                },
                (error) => {
                    console.error(error.text);
                    alert("❌ Échec de l’envoi. Veuillez réessayer.");
                }
            )
            .finally(() => setLoading(false));
    };

    return (

        <section id="contact" className="relative bg-[#006ec2] py-20 px-6 overflow-hidden opacity-70">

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
            {/* Content */}
            <div className="container mx-auto px-6 relative z-10">
                <motion.h2
                    className="text-4xl font-bold text-center mb-12"
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Contactez-nous
                </motion.h2>

                <motion.form
                    onSubmit={sendEmail}
                    className="max-w-lg mx-auto bg-white text-gray-800 rounded-2xl shadow-lg p-8 space-y-6"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div>
                        <label htmlFor="name" className="block font-medium mb-2">Nom</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                    </div>

                    <div>
                        <label htmlFor="from_email" className="block font-medium mb-2">Email</label>
                        <input
                            type="email"
                            name="from_email"
                            id="from_email"
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block font-medium mb-2">Message</label>
                        <textarea
                            name="message"
                            id="message"
                            rows="4"
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        ></textarea>
                    </div>

                    <motion.button
                        type="submit"
                        className={`w-full py-3 rounded-lg font-semibold text-white transition ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500"
                            }`}
                        whileHover={!loading ? { scale: 1.05 } : {}}
                        whileTap={!loading ? { scale: 0.95 } : {}}
                        disabled={loading}
                    >
                        {loading ? "Envoi en cours..." : "Envoyer le message"}
                    </motion.button>
                </motion.form>
            </div>
        </section>

    )
}