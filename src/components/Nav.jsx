import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import ScrollReveal from "scrollreveal";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    { name: "Accueil", path: "/" },
    { name: "À propos", path: "/apropos" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  // --- ScrollReveal animation
  useEffect(() => {
    if (typeof ScrollReveal !== "undefined") {
      const sr = ScrollReveal({
        reset: false,
        distance: "60px",
        duration: 800,
        delay: 0,
        easing: "cubic-bezier(0.5, 0, 0, 1)",
        mobile: true,
      });

      sr.reveal(".nav-logo", { origin: "left", distance: "100px", delay: 100 });
      sr.reveal(".nav-links", { origin: "top", distance: "50px", delay: 300 });
      sr.reveal(".nav-btn", { origin: "right", distance: "80px", delay: 400 });
      sr.reveal(".nav-toggle", { origin: "right", distance: "40px", delay: 350 });
    }
  }, []);

  // --- Effet pour cacher le navbar au scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-black border-b border-gray-800 transition-transform duration-500 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="flex justify-between items-center py-4 px-6 md:px-20 text-white relative">
        {/* === Logo === */}
        <div className="text-2xl md:text-3xl font-bold nav-logo">
          <Link to="/">Starduste</Link>
        </div>

        {/* === Liens Desktop === */}
        <ul className="hidden lg:flex items-center gap-10 text-sm nav-links relative">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`relative group transition-all ${
                  currentPath === item.path ? "text-[#7B3AF3]" : ""
                }`}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#7B3AF3] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}

          {/* === Dropdown Inscription === */}
          <li className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`flex items-center gap-1 transition-all ${
                currentPath.includes("/inscription") ? "text-[#7B3AF3]" : ""
              }`}
            >
              Inscription
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  isDropdownOpen ? "rotate-180 text-[#7B3AF3]" : ""
                }`}
              />
            </button>

            {/* Sous-menu Desktop - ✅ ROUTES CORRECTES */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 bg-black border border-gray-800 rounded-lg shadow-lg w-40 py-2 z-50 animate-fadeIn">
                <Link
                  to="/inscription/influenceur"
                  className="block px-4 py-2 text-sm text-white hover:bg-gray-900 hover:text-[#7B3AF3] transition"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Influenceur
                </Link>
                <Link
                  to="/inscription/entreprise"
                  className="block px-4 py-2 text-sm text-white hover:bg-gray-900 hover:text-[#7B3AF3] transition"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Entreprise
                </Link>
              </div>
            )}
          </li>
        </ul>

        {/* === Bouton Connexion Desktop === */}
        <div className="nav-btn">
            <Link to="/connexion" className="hidden lg:flex items-center space-x-2 bg-white px-4 py-2 rounded-full cursor-pointer hover:bg-gray-200 transition">
          <p className="text-black font-medium">Connexion</p>
          <ArrowUpRight className="w-4 h-4 text-black" />
        </Link>
        </div>
        

        {/* === Menu Mobile === */}
        <div className="flex items-center gap-4 lg:hidden">
          <button
            className="text-white hover:text-[#7B3AF3] nav-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className={`w-7 h-7 transform transition-transform duration-300 ${
                isMenuOpen ? "rotate-90" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* === Menu déroulant Mobile === */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden bg-black border-t border-gray-800 ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col py-4 space-y-2 text-sm">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-6 py-3 transition-all duration-300 rounded-lg ${
                  currentPath === item.path
                    ? "text-[#7B3AF3] bg-[#7B3AF3]/10 border-l-4 border-[#7B3AF3]"
                    : "text-white hover:bg-gray-900 hover:text-[#7B3AF3]"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}

          {/* Dropdown Mobile - ✅ ROUTES CORRECTES */}
          <li className="px-6">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between py-3 text-white hover:text-[#7B3AF3] transition"
            >
              Inscription
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isDropdownOpen ? "rotate-180 text-[#7B3AF3]" : ""
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="flex flex-col bg-black border-l border-gray-800 ml-4 pl-2 space-y-2">
                <Link
                  to="/inscription/influenceur"
                  className="text-white hover:text-[#7B3AF3] text-sm py-1"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsMenuOpen(false);
                  }}
                >
                  Influenceur
                </Link>
                <Link
                  to="/inscription/entreprise"
                  className="text-white hover:text-[#7B3AF3] text-sm py-1"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsMenuOpen(false);
                  }}
                >
                  Entreprise
                </Link>
              </div>
            )}
          </li>

          <li className="px-6 pt-2">
            <Link
              to="/connexion"
              onClick={() => setIsMenuOpen(false)}
              className="w-full inline-flex items-center justify-center bg-white text-black font-semibold px-4 py-3 rounded-full hover:bg-gray-200 transition nav-btn"
            >
              Connexion
              <ArrowUpRight className="w-4 h-4 ml-2 text-black" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default NavBar;