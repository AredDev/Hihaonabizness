import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const AuthenticConnections = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current.querySelectorAll(".fade-up");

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
    <div className="min-h-screen bg-white flex items-center justify-center px-5 sm:px-10 md:px-16 py-16">
      <div ref={sectionRef} className="w-full ">
        {/* === Titre et description === */}
        <div className="fade-up text-center space-y-4 mb-12 px-2 sm:px-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Des connexions authentiques
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Rejoignez un écosystème inspirant où les talents se rencontrent, partagent leurs expériences et co-créent des campagnes qui ont du sens.
          </p>
        </div>

        {/* === Cartes === */}
        <div className="fade-up grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12 sm:mt-16">
          <div className="bg-gray-100 rounded-3xl h-64 sm:h-80 md:h-96 transition-all duration-500 hover:scale-105 hover:shadow-2xl"></div>
          <div className="bg-gray-100 rounded-3xl h-64 sm:h-80 md:h-96 transition-all duration-500 hover:scale-105 hover:shadow-2xl"></div>
          <div className="bg-gray-100 rounded-3xl h-64 sm:h-80 md:h-96 transition-all duration-500 hover:scale-105 hover:shadow-2xl"></div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticConnections;
