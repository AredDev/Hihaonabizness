import {
  ArrowRight,
  MessageCircle,
  TrendingUp,
  Lightbulb,
  Users,
  MapPin,
  Phone,
  Home,
  Facebook,
  Linkedin,
  Instagram,
  Mail,
} from "lucide-react";

const ContactSection = () => {
  return (
    <div className="bg-white p-4 sm:p-8">
      <div className="py-12 sm:py-16 px-4 sm:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-44">
          {/* Left: Form */}
          <div className="max-w-lg bg-[#f8f8f8] p-6 sm:p-10 rounded-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Envoyez-nous un message
            </h2>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
              Notre équipe est à votre écoute pour répondre à vos questions et
              vous accompagner dans vos projets.
            </p>

            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nom"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
                <input
                  type="text"
                  placeholder="Prenom"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />

              <input
                type="text"
                placeholder="Sujet"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />

              <textarea
                placeholder="Description"
                rows="5"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              ></textarea>

              <button className="w-full bg-indigo-950 text-white py-3 sm:py-4 rounded-lg font-semibold hover:bg-indigo-900 transition-colors">
                Envoyer message
              </button>
            </form>
          </div>

          {/* Right: Contact Info */}
          <div className="mt-8 sm:mt-10 md:ml-[-140px]">
            <p className="text-gray-500 text-lg sm:text-xl mb-2">Contactez-nous</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-indigo-950 mb-4">
              Un support réactif, humain
              <br />
              et disponible
            </h2>
            <p className="text-gray-600 mb-8 sm:mb-12 text-sm sm:text-base">
              Besoin d'aide ou d'informations ? Nous sommes là pour vous
              répondre rapidement, quel que soit votre profil.
            </p>

            <div className="px-4 sm:px-10 border-t border-gray-300" />

            <div className="space-y-6 sm:space-y-8 mt-10 sm:mt-14">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <div className="flex items-start gap-3 mb-6">
                    <MapPin className="w-12 h-12 sm:w-14 sm:h-14 text-gray-900 mt-1 flex-shrink-0 bg-[#f8f8f8] p-3 sm:p-4 rounded-full" />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">
                        Adresse principale
                      </h3>
                      <p className="text-sm text-gray-600">
                        42 rue Richer, 75009 Paris – France
                      </p>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3 h-3" />
                        <p className="text-sm">selena@Starduste-services.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-3 mb-6">
                    <Phone className="w-12 h-12 sm:w-14 sm:h-14 text-gray-900 mt-1 flex-shrink-0 bg-[#f8f8f8] p-3 sm:p-4 rounded-full" />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">
                        Téléphone
                      </h3>
                      <p className="text-sm text-indigo-600">
                        +33 (0)1 75 43 36 76
                      </p>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3 h-3" />
                        <p className="text-sm">selena@Starduste-services.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-40">
                <div>
                  <div className="flex items-start gap-3">
                    <Home className="w-12 h-12 sm:w-14 sm:h-14 text-gray-900 mt-1 flex-shrink-0 bg-[#f8f8f8] p-3 sm:p-4 rounded-full" />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">
                        Showroom
                      </h3>
                      <p className="text-sm text-gray-600">
                        4 rue de Berri, 75008 Paris
                      </p>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3 h-3" />
                        <p className="text-sm">selena@Starduste-services.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Réseaux sociaux */}
                <div className="flex space-x-4 items-start sm:items-center">
                  <a
                    href="#"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300"
                  >
                    <Facebook className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300"
                  >
                    <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;