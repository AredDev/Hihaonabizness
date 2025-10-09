import { useState } from 'react';
import { MapPin, Home, Building2, Hotel } from 'lucide-react';

export default function PropertyMap() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [hoveredProperty, setHoveredProperty] = useState(null);

  // Liste des logements avec coordonnées (position sur la carte)
  const properties = [
    {
      id: 1,
      name: "Maison d'Hôtes Three Palms",
      type: "Guesthouse",
      address: "Ambatolahikosoa, Antananarivo",
      position: { top: '42%', left: '23%' },
      price: "45€/nuit",
      rooms: 5,
      icon: "home"
    },
    {
      id: 2,
      name: "Tsara Guest House",
      type: "Guesthouse", 
      address: "Ambonivaratra, Antananarivo",
      position: { top: '48%', left: '28%' },
      price: "38€/nuit",
      rooms: 4,
      icon: "home"
    },
    {
      id: 3,
      name: "Vanille Hotel",
      type: "Hotel",
      address: "Ambatomena, Antananarivo",
      position: { top: '12%', left: '48%' },
      price: "65€/nuit",
      rooms: 12,
      icon: "hotel"
    },
    {
      id: 4,
      name: "La Riziere",
      type: "Villa",
      address: "Ambozontany, Antananarivo",
      position: { top: '65%', left: '22%' },
      price: "55€/nuit",
      rooms: 3,
      icon: "building"
    },
    {
      id: 5,
      name: "Autochris",
      type: "Apartment",
      address: "Ampitakely, Antananarivo",
      position: { top: '60%', left: '54%' },
      price: "42€/nuit",
      rooms: 2,
      icon: "building"
    }
  ];

  const getIcon = (iconType) => {
    switch(iconType) {
      case 'hotel':
        return <Hotel className="w-4 h-4" />;
      case 'building':
        return <Building2 className="w-4 h-4" />;
      default:
        return <Home className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full h-screen bg-gray-100 relative overflow-hidden">
      {/* Carte full screen */}
      <div className="w-full h-full relative">
        {/* Image de fond de la carte - Simulation */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-gray-100">
          {/* Simulation de routes et zones */}
          <svg className="absolute inset-0 w-full h-full opacity-30">
            {/* Routes principales */}
            <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#64748b" strokeWidth="4" />
            <line x1="30%" y1="10%" x2="30%" y2="90%" stroke="#64748b" strokeWidth="4" />
            <line x1="50%" y1="15%" x2="50%" y2="85%" stroke="#64748b" strokeWidth="3" />
            <line x1="70%" y1="20%" x2="70%" y2="80%" stroke="#64748b" strokeWidth="2" />
            
            {/* Routes secondaires */}
            <line x1="15%" y1="30%" x2="85%" y2="35%" stroke="#94a3b8" strokeWidth="2" />
            <line x1="20%" y1="65%" x2="80%" y2="70%" stroke="#94a3b8" strokeWidth="2" />
          </svg>

          {/* Zones de quartiers en fond */}
          <div className="absolute top-10 left-10 w-64 h-48 bg-green-100 opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-64 bg-blue-100 opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-50 opacity-20 rounded-full blur-3xl"></div>
        </div>

        {/* Marqueurs des logements */}
        {properties.map((property) => (
          <div
            key={property.id}
            style={{
              position: 'absolute',
              top: property.position.top,
              left: property.position.left,
              transform: 'translate(-50%, -50%)',
              zIndex: selectedProperty?.id === property.id ? 50 : 10
            }}
            onClick={() => setSelectedProperty(selectedProperty?.id === property.id ? null : property)}
            onMouseEnter={() => setHoveredProperty(property.id)}
            onMouseLeave={() => setHoveredProperty(null)}
            className="cursor-pointer"
          >
            {/* Marqueur */}
            <div
              className={`relative transition-all duration-200 ${
                hoveredProperty === property.id || selectedProperty?.id === property.id
                  ? 'scale-125'
                  : 'scale-100'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all ${
                  selectedProperty?.id === property.id
                    ? 'bg-blue-600 text-white ring-4 ring-blue-300'
                    : hoveredProperty === property.id
                    ? 'bg-blue-500 text-white ring-2 ring-blue-200'
                    : 'bg-white text-blue-600 border-3 border-blue-500'
                }`}
              >
                {getIcon(property.icon)}
              </div>
              
              {/* Point de marquage */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-blue-400 rounded-full animate-ping opacity-50"></div>
              </div>
            </div>

            {/* Popup détaillée */}
            {selectedProperty?.id === property.id && (
              <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-80 bg-white rounded-xl shadow-2xl p-5 z-50 border border-gray-200 animate-in fade-in slide-in-from-top-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProperty(null);
                  }}
                  className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </button>
                
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                    {getIcon(property.icon)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">
                      {property.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 font-medium">
                      {property.type}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-start gap-2 text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span>{property.address}</span>
                  </div>
                  
                  <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div>
                      <p className="text-xs text-gray-500">À partir de</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {property.price}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Chambres</p>
                      <p className="text-xl font-semibold text-gray-900">
                        {property.rooms}
                      </p>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-blue-600 text-white text-sm font-medium py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                  Réserver maintenant
                </button>
              </div>
            )}

            {/* Mini label au survol */}
            {hoveredProperty === property.id && selectedProperty?.id !== property.id && (
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                {property.name}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            )}
          </div>
        ))}

        {/* Légende */}
        <div className="absolute top-6 right-6 bg-white rounded-xl shadow-xl p-5 backdrop-blur-sm bg-opacity-95">
          <h4 className="text-sm font-bold text-gray-900 mb-3">
            Types de logements
          </h4>
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                <Home className="w-4 h-4" />
              </div>
              <span className="text-sm text-gray-700">Maison d'hôtes</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                <Hotel className="w-4 h-4" />
              </div>
              <span className="text-sm text-gray-700">Hôtel</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="text-sm text-gray-700">Villa/Appartement</span>
            </div>
          </div>
        </div>

        {/* Titre de la carte */}
        <div className="absolute top-6 left-6 bg-white rounded-xl shadow-xl px-6 py-4 backdrop-blur-sm bg-opacity-95">
          <h3 className="text-xl font-bold text-gray-900">
            Antananarivo, Madagascar
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {properties.length} logements disponibles
          </p>
        </div>
      </div>
    </div>
  );
}