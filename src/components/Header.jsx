import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // ✅ React Router location

  // Navigation menu items
  const menuItems = [
    { label: "About", id: "about" },
    { label: "Contact Us", id: "contact" },
    { label: "FAQ", id: "FAQ-section" },
    { label: "Ghee-Benefits", id: "benefits" },
  ];

  // Header scroll effect (hide on scroll down)
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);
      setHidden(currentScrollY > lastScrollY && currentScrollY > 100);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll helper
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  // ✅ Scroll to top of hero section if already home, else navigate home
  const handleLogoClick = (e) => {
    if (location.pathname === "/") {
      e.preventDefault();
      handleScrollTo("hero");
    } else {
      e.preventDefault();
      navigate("/");
      // wait for navigation before scrolling
      setTimeout(() => handleScrollTo("hero"), 300);
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 transform ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* ✅ Logo */}
        <Link to="/" onClick={handleLogoClick}>
          <img
            src="/logo.webp"
            alt="Logo"
            className="h-[50px] rounded-[10px]"
          />
        </Link>

        {/* ✅ Desktop Menu */}
        <nav className="hidden sm:flex items-center gap-6">
          {menuItems.map((item) => (
            <a
              key={item.id}
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo(item.id);
              }}
              className="text-amber-800 hover:text-amber-600 font-medium cursor-pointer"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* ✅ Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden p-2 rounded-lg hover:bg-amber-100 text-amber-800 transition"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="sm:hidden bg-white/95 backdrop-blur-md shadow-lg border-t border-amber-100 animate-slide-down">
          <nav className="flex flex-col items-center gap-4 py-4">
            {menuItems.map((item) => (
              <a
                key={item.id}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(item.id);
                }}
                className="text-amber-800 hover:text-amber-600 font-medium cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* ✅ Animation for dropdown */}
      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.25s ease-out;
        }
      `}</style>
    </header>
  );
}
