import { FileText, Lightbulb, Users } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <FileText className="w-7 h-7 text-indigo-600" />,
      title: "Création de profil",
      description: "Configurez votre profil marque ou influenceur",
    },
    {
      icon: <Lightbulb className="w-7 h-7 text-indigo-600" />,
      title: "Opportunités",
      description: "Publiez, postulez ou recherchez en un seul clic",
    },
    {
      icon: <Users className="w-7 h-7 text-indigo-600" />,
      title: "Collaboration",
      description: "Discutez et gérez vos campagnes facilement.",
    },
  ];

  return (
    <section className="bg-white flex items-center justify-center py-14 px-6 sm:px-10 md:px-16">
      <div className="w-full max-w-7xl">
        {/* Titre */}
        <div className="text-center space-y-3 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Comment ça marche ?
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Découvrez les fonctionnalités clés de Starduste pour améliorer vos campagnes.
          </p>
        </div>

        {/* Cartes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                group p-6 sm:p-8 rounded-3xl border border-gray-100 bg-gray-50
                transition-all duration-500 ease-out transform
                hover:-rotate-1 hover:-translate-y-3 hover:border-indigo-600 hover:shadow-2xl hover:bg-white
                flex flex-col items-start text-left
              "
            >
              {/* Icône */}
              <div
                className="
                  w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-4 sm:mb-5
                  bg-white shadow-sm transition-all group-hover:bg-indigo-50
                "
              >
                {feature.icon}
              </div>

              {/* Titre */}
              <h3
                className="
                  text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-gray-900
                  transition-colors group-hover:text-indigo-600
                "
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
