import React from "react";
import { ArrowRight } from "lucide-react";
import img from "../assets/images/profile_1.jpg";
import img1 from "../assets/images/profile_2.jpg";
import img2 from "../assets/images/profile_3.jpg";
import img3 from "../assets/images/profile_4.jpg";

const HeroSection = () => {
  return (
    <section className="bg-white py-10 px-6 sm:px-10 md:px-20 flex justify-center">
      <div className="w-full ">
        {/* Partie texte principale */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 pt-10">
          {/* Texte à gauche */}
          <div className="text-center md:text-left space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Développez votre activité <br className="hidden sm:block" />
              avec des outils puissants.
            </h1>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-md mx-auto md:mx-0">
              Partagez vos expériences, développez votre réseau et boostez votre visibilité.
            </p>

            <button
              className="
                bg-indigo-600 hover:bg-indigo-700 text-white
                px-6 sm:px-8 py-3 rounded-full font-semibold
                flex items-center gap-2 mx-auto md:mx-0
                transition-all shadow-lg
              "
            >
              Découvrir
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Images principales */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
          {/* Grande image à gauche */}
          <div className="md:col-span-7">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop"
              alt="Team collaboration"
              className="w-full h-72 sm:h-[30rem] md:h-[45rem] object-cover rounded-2xl shadow-md"
            />
          </div>

          {/* Deuxième colonne */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop"
              alt="Business meeting"
              className="w-full h-60 sm:h-[25rem] md:h-[36.4rem] object-cover rounded-2xl shadow-md"
            />

            {/* Bloc de profils */}
            <div
              className="
                bg-white rounded-2xl border p-4 sm:p-6
                flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-start gap-4 shadow-sm
              "
            >
              <div className="flex -space-x-3 sm:-space-x-4">
                {[img, img1, img3, img2].map((profile, i) => (
                  <img
                    key={i}
                    src={profile}
                    alt={`Profile ${i + 1}`}
                    className="
                      w-12 h-12 sm:w-16 sm:h-16 rounded-full
                      border-4 border-white object-cover shadow-md
                    "
                  />
                ))}
              </div>

              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-2xl font-bold text-gray-900">
                  +10.000
                </div>
                <div className="text-sm sm:text-base text-gray-500">
                  Rejoins une communauté
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
