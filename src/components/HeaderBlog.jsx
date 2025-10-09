

import { useEffect, useRef } from "react";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { gsap } from "gsap";

const HeaderBlog = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const elements = containerRef.current.querySelectorAll(".fade-up");

    gsap.fromTo(
      elements,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <div className="bg-gray-950 text-white flex items-center justify-center overflow-hidden px-5 sm:px-10 md:px-16">
      <div
        ref={containerRef}
        className="max-w-4xl w-full text-center mt-20 sm:mt-28 md:mt-32"
      >
        {/* === Titre === */}
        <h1 className="fade-up text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
         Lancer une collaboration
          <br className="hidden sm:block" />
           marque-influenceur efficace
        </h1>

        {/* === Paragraphe === */}
        <p className="fade-up text-base sm:text-lg text-gray-300 mb-10 px-2 sm:px-6 md:px-0">
          Découvrez les meilleures pratiques pour créer des partenariats
         durables avec les influenceurs, aligner vos objectifs marketing et
         maximiser l’impact de vos campagnes.
        </p>

        {/* === Boutons === */}
        <div className="fade-up flex flex-col sm:flex-row gap-4 justify-center mb-24 sm:mb-28 md:mb-36 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 bg-[#6C2BD9] hover:bg-[#7B3AF3] transition-all duration-300 text-white px-6 sm:px-7 py-3 rounded-full font-medium shadow-md text-sm sm:text-base w-full sm:w-auto">
            Découvrir <ArrowUpRight className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center gap-2 border border-gray-400 text-gray-200 px-6 sm:px-7 py-3 rounded-full hover:bg-white/10 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto">
            Contact <PhoneCall className="w-4 h-4" />
          </button>
        </div>

        {/* === Bas de page === */}
        <p className="fade-up text-xs sm:text-sm text-gray-400 mb-6">
          Déjà adoptée par plus de 300 000 utilisateurs dans le monde
        </p>
      </div>
    </div>
  );
};

export default HeaderBlog;
