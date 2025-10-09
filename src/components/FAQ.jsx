import { useState } from "react";
import { Plus, X } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(1); // par défaut, 2e question ouverte

  const faqs = [
    {
      question: "Comment fonctionne Starduste ?",
      answer:
        "Starduste connecte les marques avec les créateurs pour des collaborations efficaces et mesurables.",
    },
    {
      question: "Quels sont les avantages pour une marque ?",
      answer:
        "La tarification dynamique adapte vos prix en fonction de la demande, des saisons et des événements. Chez Superhost, on veille à maximiser vos revenus en temps réel.",
    },
    {
      question: "Que comprend le service pour les influenceurs ?",
      answer:
        "Un espace dédié pour gérer les collaborations, suivre les paiements et accéder à vos statistiques.",
    },
    {
      question: "Puis-je suivre mes performances en direct ?",
      answer:
        "Oui, vous pouvez suivre vos statistiques et indicateurs de performance en temps réel sur le tableau de bord.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12 px-5 sm:px-10 md:px-16">
      {/* Titre */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 text-gray-900 leading-snug">
        Questions fréquentes
      </h2>

      {/* Liste des FAQ */}
      <div className="divide-y divide-gray-200">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="py-4 sm:py-5 px-3 sm:px-6 flex flex-col cursor-pointer transition-all"
          >
            <div
              className="flex justify-between items-center gap-4"
              onClick={() => toggleFAQ(index)}
            >
              <h3
                className={`font-semibold text-base sm:text-lg text-gray-900 ${
                  openIndex === index ? "text-indigo-700" : ""
                }`}
              >
                {faq.question}
              </h3>
              {openIndex === index ? (
                <X size={20} className="text-indigo-600 flex-shrink-0" />
              ) : (
                <Plus size={20} className="text-gray-600 flex-shrink-0" />
              )}
            </div>

            {/* Réponse */}
            {openIndex === index && (
              <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
