import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "scrollreveal";

const TestimonialClient = () => {

  useEffect(() => {
  if(typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
      reset:  false,
      distance: '60px',
      duration: 800,
      delay: 0,
      easing: 'cubic-bezier(0.5, 0, 0, 1)',
      mobile: true
    });

    sr.reveal('.text-haut', {
      origin: 'left',
      distance: '50px',
      delay: 300
    });

    sr.reveal('.carousel', {
      origin: 'bottom',
      distance: '50px',
      delay: 300
    });
    
    
  }
}, []);
  // Données fictives pour les avis clients
  const testimonials = [
    {
      id: 1,
      name: "Mme Mariah",
      role: "Responsable formation, CERES",
      rating: 5,
      description:
        "Service exceptionnel et résultats concrets, une équipe très professionnelle et à l'écoute.",
    },
    {
      id: 2,
      name: "Damien",
      role: "Coach professionnel, JUUGAD",
      rating: 5,
      description:
        "Travail de qualité supérieure, délais respectés et excellente communication tout au long du projet.",
    },
    {
      id: 3,
      name: "Dr Dan Shiaou",
      role: "Radiologue Viry-Chatillon",
      rating: 5,
      description:
        "Une collaboration fluide et efficace, ils ont su capturer parfaitement notre vision.",
    },
    {
      id: 4,
      name: "Mme Mariah",
      role: "Responsable formation, CERES",
      rating: 5,
      description:
        "Leur expertise en design moderne a transformé notre présence en ligne, très satisfait.",
    },
    {
      id: 5,
      name: "Damien",
      role: "Coach professionnel, JUUGAD",
      rating: 5,
      description:
        "Je recommande vivement leurs services pour tout projet numérique.",
    },
    {
      id: 6,
      name: "Jean Dupont",
      role: "Entrepreneur, Alpha Solutions",
      rating: 4,
      description:
        "Des solutions innovantes et une écoute attentive, un partenaire fiable pour l'avenir.",
    },
    {
      id: 7,
      name: "Sophie Leblanc",
      role: "Designer UX/UI, PixelPerfect Studio",
      rating: 5,
      description:
        "Leur approche centrée utilisateur est remarquable, j'ai adoré travailler avec eux.",
    },
    {
      id: 8,
      name: "Marc Durand",
      role: "Développeur Senior, TechCorp",
      rating: 4,
      description:
        "Une équipe très compétente techniquement, capable de relever tous les défis.",
    },
    {
      id: 9,
      name: "Nathalie Moreau",
      role: "Chef de projet, InnovCom",
      rating: 5,
      description:
        "Communication fluide, suivi rigoureux, un vrai plaisir de collaborer.",
    },
    {
      id: 10,
      name: "Paul Martin",
      role: "Consultant IT, Global Insights",
      rating: 4,
      description:
        "Leurs conseils ont été précieux pour optimiser notre stratégie digitale.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  // Fonction pour déterminer le nombre d'éléments par page selon la taille d'écran
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth >= 1280) {
        setItemsPerPage(5); // xl: 5 cartes
      } else if (window.innerWidth >= 1024) {
        setItemsPerPage(4); // lg: 4 cartes
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(3); // md: 3 cartes
      } else if (window.innerWidth >= 640) {
        setItemsPerPage(2); // sm: 2 cartes
      } else {
        setItemsPerPage(1); // mobile: 1 carte
      }
    };

    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  const renderStars = (rating) => {
    return (
      <div className="flex justify-center text-yellow-400 mb-2">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`h-4 w-4 sm:h-5 sm:w-5 ${
              i < rating ? "fill-current" : "text-gray-300"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.92 8.725c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  const nextSlide = () => {
    if (currentIndex + itemsPerPage < testimonials.length) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  const getCardWidth = () => {
    if (itemsPerPage === 1) return 'w-full max-w-sm';
    if (itemsPerPage === 2) return 'w-full sm:w-[calc(50%-0.75rem)]';
    if (itemsPerPage === 3) return 'w-full sm:w-[calc(33.333%-1rem)] md:w-[calc(33.333%-1rem)]';
    if (itemsPerPage === 4) return 'w-full sm:w-[calc(25%-1.125rem)] md:w-[calc(25%-1.125rem)] lg:w-[calc(25%-1.125rem)]';
    return 'w-full sm:w-[calc(20%-1.2rem)] md:w-[calc(20%-1.2rem)] lg:w-[calc(20%-1.2rem)] xl:w-[calc(20%-1.2rem)]';
  };

  return (
    <div className="bg-white w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-none mx-auto text-center">
        {/* Titre */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 inline-block relative text-haut">
          Avis
          <svg
            className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-2 sm:h-3"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
          >
            <path
              d="M0,8 Q50,2 100,8"
              stroke="#FDE047"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          </svg>
        </h2>


        {/* Carrousel */}
        <div className="w-full relative carousel">
          {/* Boutons de navigation - cachés sur mobile */}
          <div className="hidden sm:flex items-center justify-between absolute top-1/2 transform -translate-y-1/2 w-full z-10 px-4 lg:px-8">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-2 lg:p-3 rounded-full shadow-lg transition-all duration-300 ${
                currentIndex === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-black hover:bg-purple-50 hover:shadow-xl"
              }`}
            >
              <ChevronLeft size={20} className="lg:w-6 lg:h-6" />
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex + itemsPerPage >= testimonials.length}
              className={`p-2 lg:p-3 rounded-full shadow-lg transition-all duration-300 ${
                currentIndex + itemsPerPage >= testimonials.length
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-black hover:bg-purple-50 hover:shadow-xl"
              }`}
            >
              <ChevronRight size={20} className="lg:w-6 lg:h-6" />
            </button>
          </div>

          {/* Container des cartes */}
          <div className="overflow-hidden px-4 sm:px-12 lg:px-16 py-4 sm:py-8">
            <div
              className="flex transition-transform duration-500 ease-in-out gap-3 sm:gap-4 lg:gap-6"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
              }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className={`${getCardWidth()} flex-shrink-0 bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 
                             flex flex-col items-center text-center transition-all duration-300 ease-in-out
                             hover:scale-105 hover:shadow-lg hover:border-yellow-400 min-h-[180px] sm:min-h-[200px] lg:min-h-[220px]`}
                >
                  {renderStars(testimonial.rating)}
                  <h3 className="font-bold text-gray-800 text-sm sm:text-base lg:text-lg mb-1 sm:mb-2">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm lg:text-base leading-relaxed">
                    {testimonial.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Boutons de navigation mobile */}
          <div className="flex sm:hidden items-center justify-center space-x-4 mt-6">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-3 rounded-full shadow-md transition-colors duration-300 ${
                currentIndex === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-purple-100 text-black hover:bg-purple-200"
              }`}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex + itemsPerPage >= testimonials.length}
              className={`p-3 rounded-full shadow-md transition-colors duration-300 ${
                currentIndex + itemsPerPage >= testimonials.length
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-purple-100 text-black"
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Indicateurs de pagination */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
            {Array.from({ length: Math.ceil(testimonials.length / itemsPerPage) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors duration-300 ${
                  Math.floor(currentIndex / itemsPerPage) === index
                    ? "bg-black"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialClient;