import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

function Footer() {

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleScrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false); // close menu after click
    };

    // ✅ Define your quick links here
    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "FAQ", path: "/faq" },
        { name: "Contact", path: "/contact" },
        { name: "Blog", path: "/blog" }
    ];

    const policiesLinks = [
        { name: "Terms & Conditions", path: "/terms-condition" },
        { name: "Shipping Policy", path: "/shiping-policy" },
        { name: "Return Policy", path: "/return-policy" },
        { name: "Privacy Policy", path: "/privacy-policy" },
    ]

    return (
        <footer className="bg-yellow-50 text-gray-800 border-t border-amber-200">
            <div className="max-w-7xl mx-auto px-6 pt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand Intro */}
                <div>
                    <a href="/" onClick={(e) => { e.preventDefault(); if (location.pathname === "/") { handleScrollTo("hero"); } else { navigate("/"); } }}>
                        <img src="/logo.webp" alt="Logo" className=" h-[60px] rounded-[10px] mb-4" />
                    </a>
                    <p className="text-amber-700">
                        Gir Cow Ghee brings the ancient tradition of Vedic ghee-making
                        into your modern kitchen.
                        <br />
                        <span className="text-amber-800 font-medium">
                            Pure. Sacred. Golden.
                        </span>
                    </p>
                </div>

                {/*  Quick Links + Policies — side by side on mobile */}
                <div className="grid grid-cols-2 gap-6 md:col-span-2">
                    <div>
                        <h3 className="text-lg font-semibold text-amber-800 mb-3">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-amber-700 hover:text-amber-900 transition"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Policies */}
                    <div>
                        <h3 className="text-lg font-semibold text-amber-800 mb-3">
                            Policies
                        </h3>
                        <ul className="space-y-2">
                            {policiesLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-amber-700 hover:text-amber-900 transition"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold text-amber-800 mb-3">
                        Contact Info
                    </h3>
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex items-center gap-2">
                            <Phone className="w-5 h-5 text-amber-800" />
                            <span className="text-amber-700">+91-8850011652</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail className="w-5 h-5 text-amber-800" />
                            <span className="text-amber-700">gircowghee@storeview.in</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-amber-800" />
                            <span className="text-amber-700">
                                411, New Escon Plaza, <br />Chhaprabhatha Road, Amroli, <br /> Surat, Gujarat - 394107
                            </span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Decorative Image */}
            <div>
                <img src="/footer.webp" alt="Gir Cow Ghee Footer" className="w-full h-auto" />
            </div>

            {/* Copyright */}
            <div className="border-t border-amber-200 mb-4"></div>
            <div className="text-center text-amber-700 text-sm pb-6">
                © {new Date().getFullYear()}{" "}
                <span className="font-medium text-amber-800">gircowghee</span> All Rights Reserved. Powered by Megascale
            </div>
        </footer>

    );
}

export default Footer;
