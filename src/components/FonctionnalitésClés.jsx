import { Search, BarChart3, MessageSquare } from "lucide-react";

const FonctionnalitesCles = () => {
  const features = [
    {
      icon: <Search size={28} className="text-purple-600" />,
      title: "Recherche avancée",
      description:
        "Trouvez les créateurs idéaux grâce à des filtres puissants, conçus pour affiner vos recherches par secteur, audience, localisation, taux d’engagement et bien plus.",
    },
    {
      icon: <BarChart3 size={28} className="text-purple-600" />,
      title: "Statistiques détaillées",
      description:
        "Suivez vos performances en temps réel avec des indicateurs précis : vues, clics, engagements, taux de conversion... Accédez à l’historique complet des campagnes.",
    },
    {
      icon: <MessageSquare size={28} className="text-purple-600" />,
      title: "Communication directe",
      description:
        "Échangez facilement avec les influenceurs via une messagerie intégrée pensée pour la collaboration. Envoyez des briefs, négociez les termes, suivez les retours.",
    },
  ];

  return (
    <section className="bg-white py-14 px-6 sm:px-10 md:px-20 text-center">
      {/* Titre principal */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
        Fonctionnalités Clés
      </h2>
      <p className="text-gray-600 mb-12 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
        Découvrez les fonctionnalités clés de Starduste pour améliorer vos campagnes.
      </p>

      {/* Liste des fonctionnalités */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="
              p-6 sm:p-8 bg-white rounded-2xl shadow-sm border border-gray-100
              transition-all duration-500 ease-out transform
              hover:-rotate-1 hover:-translate-y-2 hover:border-purple-500 hover:shadow-lg
              flex flex-col items-center text-center
            "
          >
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-purple-50">
                {feature.icon}
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FonctionnalitesCles;
