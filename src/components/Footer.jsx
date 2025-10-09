import React from "react";
import { ArrowUpRight, ChevronDown, Facebook, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="lg:px-20 mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Section gauche */}
          <div>
            <h1 className="text-4xl font-bold mb-6">Starduste</h1>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Optimisez votre location courte durée avec une <br />
              gestion clé en main et un <span className="font-semibold">service 5 étoiles</span>.
            </p>

            {/* Newsletter */}
            <div className="text-white py-2 rounded-md w-full max-w-md">
              <div className="flex items-center justify-between border-b border-gray-600 pb-1">
                <label htmlFor="email" className="text-2xl font-medium tracking-wide">
                  Adresse Email
                </label>
                <ArrowUpRight className="w-6 h-6 text-gray-300" />
              </div>
              <input
                type="email"
                id="email"
                placeholder="Entrez votre adresse email"
                className="bg-transparent w-full text-sm mt-2 outline-none placeholder-gray-500"
              />
            </div>
          </div>

          {/* Section navigation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-6 text-blue-100">PAGES</h3>
              <nav className="space-y-4">
                <Link to="/" className="block text-blue-200 hover:text-white transition-colors text-lg">
                  Accueil
                </Link>
                <Link to="/apropos" className="block text-blue-200 hover:text-white transition-colors text-lg">
                  A propos
                </Link>
                <Link to="/blog" className="block text-blue-200 hover:text-white transition-colors text-lg">
                  Blog
                </Link>
                <Link to="/contact" className="block text-blue-200 hover:text-white transition-colors text-lg">
                  Contact
                </Link>
                <Link to="" className="block text-blue-200 hover:text-white transition-colors text-lg flex items-center space-x-2">
                  <p>Inscription</p> <ChevronDown className="w-4 h-4" />
                </Link>
              </nav>
            </div>

            {/* Section Corporate */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-blue-100">CORPORATE</h3>
              <nav className="space-y-4 mb-8">
                <Link to="/mentions-legales" className="block text-blue-200 hover:text-white transition-colors text-lg">
                  Mentions légales
                </Link>
                <Link to="/conditions-utilisation" className="block text-blue-200 hover:text-white transition-colors text-lg">
                  Conditions d'utilisation
                </Link>
                <Link to="/confidentialite" className="block text-blue-200 hover:text-white transition-colors text-lg">
                  Politique de confidentialité
                </Link>
              </nav>

              {/* Réseaux sociaux */}
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300">
                  <Facebook className="w-6 h-6 text-black" />
                </a>
                <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300">
                  <Linkedin className="w-6 h-6 text-black" />
                </a>
                <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300">
                  <MessageCircle className="w-6 h-6 text-black" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-blue-400 border-opacity-30 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-blue-200 text-sm text-center md:text-left">
            © 2025 Starduste. Tous droits réservés.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-6 text-blue-200 text-sm">
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <p>selena@starduste-services.com</p>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <p>42 rue Richer, 75009 Paris</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
