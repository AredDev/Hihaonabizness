import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, PhoneCall, TrendingUp } from "lucide-react";
import img from "../assets/images/profile_svg.svg";
import ScrollReveal from "scrollreveal";

const Accueil = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation d'entrée des textes
      gsap.from(".fade-in", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
      });

      // Apparition de l'image principale
      gsap.from(".main-image", {
        opacity: 0,
        x: 100,
        duration: 1.2,
        ease: "power2.out",
        delay: 0.5,
      });

      // Animation continue des cartes (flottement doux)
      cardsRef.current.forEach((card, i) => {
        gsap.to(card, {
          y: "+=10",
          duration: 2 + i,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll reveal animation pour les trois cardes :: puisqu'ils sont des élement qui flottent, ils veulent pas être animé
  // useEffect(() => {
  //   const sr = ScrollReveal({
  //     duration: 1200,
  //     distance: "60px",
  //     easing: "ease-in-out",
  //     reset: false,
  //   });

  //   sr.reveal(".card-instagram", { origin: "left", delay: 200 });
  //   sr.reveal(".card-tiktok", { origin: "bottom", delay: 400 });
  //   sr.reveal(".card-facebook", { origin: "right", delay: 600 });
  // }, []);

  return (  
    <section
      ref={sectionRef}
      className="bg-[#0A0A12] text-white flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 md:px-20 h-full gap-6 md:gap-16 overflow-hidden"
    >
      {/* --- Colonne gauche --- */}
      <div className="flex-1 space-y-6 text-center md:text-left mt-20">
        <h1 className="fade-in text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Trouvez l’influenceur <br />
          idéal pour votre marque <br />
          en quelques clics
        </h1>

        <p className="fade-in text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
          Une plateforme intelligente pour connecter marques et créateurs
          engagés.
        </p>

        <div className="fade-in flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 pt-2">
          <button className="flex items-center gap-2 bg-[#6C2BD9] hover:bg-[#7B3AF3] transition-all duration-300 text-white px-4 sm:px-5 md:px-7 py-2 sm:py-3 rounded-full font-medium text-sm sm:text-base">
            Découvrir <ArrowUpRight className="w-4 h-4" />
          </button>

          <button className="flex items-center gap-2 border border-gray-400 text-gray-200 px-4 sm:px-5 md:px-7 py-2 sm:py-3 rounded-full hover:bg-white/10 transition-all duration-300 text-sm sm:text-base">
            Contact <PhoneCall className="w-4 h-4" />
          </button>
        </div>

        <p className="fade-in text-gray-500 text-xs sm:text-sm pt-4">
          Déjà adoptée par plus de{" "}
          <span className="text-white font-semibold">300 000</span> utilisateurs
          à travers le monde.
        </p>
      </div>

      {/* --- Colonne droite --- */}
      <div className="flex-1 relative hidden md:flex justify-center items-center mt-6 md:mt-20">
        <img
          src={img}
          alt="Influenceuse"
          className="main-image rounded-2xl w-[220px] sm:w-[280px] md:w-[500px] h-full object-cover relative z-10"
        />

        {/* --- Carte Instagram --- */}
        <div
          ref={(el) => (cardsRef.current[0] = el)}
          className="absolute top-[122px] md:top-[370px] left-[-55px] xs:left-[-75px] md:left-[-20px] bg-white/30 backdrop-blur-xl px-4 py-1 md:py-3 rounded-xl border border-white/10 shadow-lg w-[150px] md:w-[250px] z-20 translate-y-2 transition-all card-instagram"
        >
          <div className="flex justify-between items-center mb-1">
            <p className="text-xs md:text-sm font-semibold text-white">
              Instagram
            </p>
            <span className="text-pink-500 text-sm font-bold"></span>
          </div>
          <p className="text-xs md:text-lg font-bold">10.230</p>
          <div className="flex items-center gap-1 text-xs text-red-400">
            <TrendingUp className="hidden md:w-3 h-3 rotate-180" />
            <span>2% vs last month</span>
          </div>
        </div>

        {/* --- Carte TikTok --- */}
        <div
          ref={(el) => (cardsRef.current[1] = el)}
          className="absolute bottom-[5px] md:bottom-[50px] left-[30px] md:left-[240px] bg-white/30 backdrop-blur-md px-4 py-1 md:py-3 rounded-xl border border-white/10 shadow-lg w-[150px] md:w-[250px] z-20 transition-all card-tiktok
        "
        >
          <div className="flex justify-between items-center mb-1">
            <p className="text-xs md:text-sm font-semibold text-white">
              TikTok
            </p>
            <span className="text-white text-sm font-bold">🎵</span>
          </div>
          <p className="text-sm md:text-lg font-bold">23.490</p>
          <div className="md:flex items-center gap-1 text-xs text-green-400">
            <TrendingUp className="hidden sm:w-2 md:w-3 h-2 md:h-3" />
            <span>10% vs last month</span>
          </div>
        </div>

        {/* --- Carte Facebook --- */}
        <div
          ref={(el) => (cardsRef.current[2] = el)}
          className="absolute top-[45%] md:top-[57%] right-[-50px] xs:right-[-70px] md:right-[-25px] bg-white/30 backdrop-blur-md px-4 py-3 md:py-6 rounded-xl border border-white/10 shadow-lg w-[150px] md:w-[250px] z-20 transition-all card-facebook"
        >
          <div className="flex justify-between items-center mb-1">
            <p className="text-xs md:text-sm font-semibold text-blue-400">
              Facebook
            </p>
            <span className="text-blue-500 text-sm font-bold">f</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-green-400 mt-2">
            <TrendingUp className="w-3 h-3" />
            <span>vs last month</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accueil;
