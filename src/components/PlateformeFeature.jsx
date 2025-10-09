import {
  ArrowRight,
  MessageCircle,
  TrendingUp,
  Lightbulb,
  Users,
} from "lucide-react";

const PlatformFeatures = () => {
  return (
    <div className="bg-white p-4 sm:p-8">
      <div className="py-12 sm:py-16 px-4 sm:px-14">
        {/* Section du haut */}
        <div className="mb-12 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Une plateforme pensée
            <br />
            pour l'échange et la croissance
          </h2>

          <div className="space-y-8 mt-8 flex flex-col lg:flex-row lg:gap-8">
            {/* Element à gauche */}
            <div className="lg:flex-1">
              <p className="text-gray-600 max-w-2xl mb-8 sm:mb-12 text-sm sm:text-base">
                Découvrez un espace où créateurs et marques peuvent interagir
                librement, partager leurs visions et collaborer dans un cadre
                respectueux, sécurisé et stimulant.
              </p>

              <div className="flex gap-4">
                <MessageCircle className="w-12 h-12 sm:w-14 sm:h-14 text-gray-900 flex-shrink-0 mt-1 bg-[#f8f8f8] p-3 rounded-md" />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    Communication directe
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Discutez simplement avec les influenceurs grâce à notre
                    messagerie intégrée. Envoyez vos briefs.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 mt-6 sm:mt-8">
                <TrendingUp className="w-12 h-12 sm:w-14 sm:h-14 text-gray-900 flex-shrink-0 mt-1 bg-[#f8f8f8] p-3 rounded-md" />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    Suivi des performances
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Analysez les résultats de vos campagnes en temps réel.
                    Accédez à des données clés comme l'engagement.
                  </p>
                </div>
              </div>
            </div>

            {/* Div image */}
            <div className="bg-gray-100 rounded-3xl h-[20rem] sm:h-[25rem] w-full lg:w-[40rem] mt-8 lg:mt-0">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop"
                alt="Business meeting"
                className="w-full h-[20rem] sm:h-[25rem] object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Section du bas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="bg-gray-100 rounded-3xl h-[20rem] sm:h-[28rem] w-full md:w-[40rem]">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop"
              alt="Team collaboration"
              className="w-full h-[20rem] sm:h-[28rem] object-cover rounded-2xl"
            />
          </div>

          <div className="mt-8 sm:mt-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Une communauté
              <br />
              active et inspirante
            </h2>
            <p className="text-gray-600 mb-8 sm:mb-12 text-sm sm:text-base">
              Rejoignez un espace d'échange ouvert où les marques et les
              influenceurs partagent leurs idées, cocréent ensemble et créent
              des collaborations durables.
            </p>

            <div className="space-y-6 sm:space-y-8">
              <div className="flex gap-4">
                <Lightbulb className="w-12 h-12 sm:w-14 sm:h-14 text-gray-900 flex-shrink-0 mt-1 bg-[#f8f8f8] p-3 rounded-md" />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    Événements & ateliers
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Participez à des sessions en ligne ou en présentiel pour
                    échanger et maîtriser les autres du marketing d'influence.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Users className="w-12 h-12 sm:w-14 sm:h-14 text-gray-900 flex-shrink-0 mt-1 bg-[#f8f8f8] p-3 rounded-md" />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    Outils collaboratifs
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Gérez vos projets à plusieurs en toute simplicité : partage
                    de fichiers, planning intégré et validations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformFeatures;