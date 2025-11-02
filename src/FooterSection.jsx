import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Facebook } from "lucide-react";

export default function FooterSection() {
    return (
        <footer className="relative bg-[#006ec2] text-white pt-20 pb-10 px-6 overflow-hidden">

            <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
                {/* Company Info */}
                <div>
                    <h3 className="text-2xl font-bold mb-4">SMTP</h3>
                    <p className="text-gray-100">
                        Spécialistes en maintenance et installation industrielle, nous
                        garantissons performance, fiabilité et durabilité pour vos
                        équipements.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-xl font-semibold mb-4">Liens rapides</h4>
                    <ul className="space-y-2">
                        <li><a href="#hero" className="hover:underline">Accueil</a></li>
                        <li><a href="#features" className="hover:underline">Services</a></li>
                        <li><a href="#about" className="hover:underline">À propos</a></li>
                        <li><a href="#contact" className="hover:underline">Contact</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-xl font-semibold mb-4">Contact</h4>
                    <p>📞 +216 40 621 014</p>
                    <p>✉️ smtp.maintenance2@gmail.com</p>
                    <p>🏢 Av. Bourg. Moureddine M'saken Sousse</p>
                    {/* Facebook Link */}
                    <a
                        href="https://www.facebook.com/share/1AGZ2NHWuP/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center gap-2 hover:text-gray-200 transition"
                    >
                        <Facebook className="w-5 h-5" />
                    </a>
                </div>
            </div>

            {/* Bottom Line */}
            <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-gray-200">
                © {new Date().getFullYear()} SMTP. Tous droits réservés.
            </div>
        </footer>
    );
}
