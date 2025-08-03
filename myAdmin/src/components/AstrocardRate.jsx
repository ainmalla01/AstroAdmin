import React from 'react';
import { Award } from 'lucide-react';

const topAstrologers = [
  { id: 1, name: 'Stella Luna', rating: 5.0 },
  { id: 2, name: 'Cosmo Vega', rating: 4.8 },
  { id: 3, name: 'Celeste Astra', rating: 4.7 },
  { id: 4, name: 'Nova Orion', rating: 4.5 },
];

const AstroCardRate = () => (
  <div className="bg-white p-6 rounded-xl shadow-md">
    <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
      <Award className="mr-2 text-yellow-500" size={24} />
      Top Rated Astrologers
    </h3>
    <ul className="divide-y divide-gray-200">
      {topAstrologers.map((astrologer) => (
        <li key={astrologer.id} className="py-3 flex justify-between items-center">
          <span className="text-gray-700">{astrologer.name}</span>
          <div className="flex items-center">
            <span className="text-yellow-400 mr-1">
              {'⭐'.repeat(Math.round(astrologer.rating))}
            </span>
            <span className="text-gray-500 text-sm">({astrologer.rating.toFixed(1)})</span>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default AstroCardRate;
