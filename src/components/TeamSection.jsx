const TeamSection = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full py-16">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Notre équipes
          </h2>
          <p className="text-base text-gray-600">
            Développeurs, designers, experts marketing... Chaque membre de notre équipe contribue à faire de Stardust une plateforme humaine, fiable et tournée vers l'avenir.
          </p>
        </div>

        <div className="bg-indigo-950 text-white rounded-3xl p-12 max-w-3xl mx-auto">
          <p className="text-lg mb-8 leading-relaxed">
            "Je contribue chaque jour à créer une plateforme fluide, sécurisée et performante. Notre objectif ? Permettre à chacun de collaborer facilement, avec des outils fiables et modernes."
          </p>
          <div>
            <p className="font-bold text-xl">Mickel Jornda</p>
            <p className="text-indigo-300">Développeur Back-End</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;