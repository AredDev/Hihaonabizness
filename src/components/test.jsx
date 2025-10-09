import { ArrowUpRight, PhoneCall, TrendingUp } from "lucide-react";
import img from "../assets/images/profile_svg.svg";

const Accueil = () => {
  return (
    <section className="bg-[#0A0A12] text-white flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 md:px-20 h-full gap-6 md:gap-16 overflow-hidden">
      
      {/* --- Colonne gauche --- */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Trouvez l’influenceur <br />
          idéal pour votre marque <br />
          en quelques clics
        </h1>

        <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
          Une plateforme intelligente pour connecter marques et créateurs engagés.
        </p>

        {/* Boutons */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 pt-2">
          <button className="flex items-center gap-2 bg-[#6C2BD9] hover:bg-[#7B3AF3] transition-all duration-300 text-white px-4 sm:px-5 md:px-7 py-2 sm:py-3 rounded-full font-medium text-sm sm:text-base">
            Découvrir <ArrowUpRight className="w-4 h-4" />
          </button>

          <button className="flex items-center gap-2 border border-gray-400 text-gray-200 px-4 sm:px-5 md:px-7 py-2 sm:py-3 rounded-full hover:bg-white/10 transition-all duration-300 text-sm sm:text-base">
            Contact <PhoneCall className="w-4 h-4" />
          </button>
        </div>

        <p className="text-gray-500 text-xs sm:text-sm pt-4">
          Déjà adoptée par plus de{" "}
          <span className="text-white font-semibold">300 000</span> utilisateurs à travers le monde.
        </p>
      </div>

      {/* --- Colonne droite (image + cartes) --- */}
      <div className="flex-1 relative flex justify-center items-center mt-6 md:mt-0">
        {/* Image principale */}
        <div className="form"></div>
        
        <div className="relative">
          <img
            src={img}
            alt="Influenceuse"
            className="rounded-2xl w-[220px] sm:w-[280px] md:w-[500px] h-auto object-cover relative z-10"
          />

          {/* --- Carte Instagram --- */}
          <div className="absolute top-[55%] sm:top-[370px] left-[-10px] sm:left-[-20px] md:left-[60px] bg-white/30 backdrop-blur-xl px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/10 shadow-lg w-[180px] sm:w-[250px] z-20 translate-y-2 hover:-translate-y-0 transition-all">
            <div className="flex justify-between items-center mb-1">
              <p className="text-xs sm:text-sm font-semibold text-white">Instagram</p>
              <span className="text-pink-500 text-xs sm:text-sm font-bold"></span>
            </div>
            <p className="text-sm sm:text-lg font-bold">10.230</p>
            <div className="flex items-center gap-1 text-xs text-red-400">
              <TrendingUp className="w-3 h-3 rotate-180" />
              <span>2% vs last month</span>
            </div>
          </div>

          {/* --- Carte TikTok --- */}
          <div className="absolute bottom-[15%] sm:bottom-[50px] left-[-15px] sm:left-[-45px] md:left-[250px] bg-white/30 backdrop-blur-md px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-white/10 shadow-lg w-[180px] sm:w-[250px] z-20 hover:-translate-y-1 transition-all">
            <div className="flex justify-between items-center mb-1">
              <p className="text-xs sm:text-sm font-semibold text-white">Tiktok</p>
              <span className="text-white text-xs sm:text-sm font-bold">🎵</span>
            </div>
            <p className="text-sm sm:text-lg font-bold">23.490</p>
            <div className="flex items-center gap-1 text-xs text-green-400">
              <TrendingUp className="w-3 h-3" />
              <span>10% vs last month</span>
            </div>
          </div>

          {/* --- Carte Facebook --- */}
          <div className="absolute top-[75%] sm:top-[57%] right-[-10px] sm:right-[-40px] md:right-[50px] bg-white/30 backdrop-blur-md px-3 sm:px-4 py-3 sm:py-6 rounded-xl border border-white/10 shadow-lg w-[180px] sm:w-[250px] z-20 hover:-translate-y-1 transition-all">
            <div className="flex justify-between items-center mb-1">
              <p className="text-xs sm:text-sm font-semibold text-blue-400">Facebook</p>
              <span className="text-blue-500 text-xs sm:text-sm font-bold">f</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-green-400 mt-2">
              <TrendingUp className="w-3 h-3" />
              <span>vs last month</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accueil;