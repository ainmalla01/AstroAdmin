import React, { useState } from 'react';
import {
  Search,
  ChevronDown,
  User,
  Star,
  CheckCircle,
  XCircle,
  Mail,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ProfilePage from './Userprofile.jsx'; // Adjust path if needed


const allAstrologers = [
  { id: 1, name: 'Stella Luna', email: 'stella.luna@astro.com', isOnline: true, phone: '+1234567890' },
  { id: 2, name: 'Cosmo Vega', email: 'cosmo.vega@astro.com', isOnline: false, phone: '+1234567891' },
  { id: 3, name: 'Celeste Astra', email: 'celeste.astra@astro.com', isOnline: true, phone: '+1234567892' },
  { id: 4, name: 'Nova Orion', email: 'nova.orion@astro.com', isOnline: false, phone: '+1234567893' },
  { id: 5, name: 'Leo Zodiac', email: 'leo.zodiac@astro.com', isOnline: true, phone: '+1234567894' },
  { id: 6, name: 'Phoebe Star', email: 'phoebe.star@astro.com', isOnline: false, phone: '+1234567895' },
];

const topAstrologers = [
  { id: 1, name: 'Stella Luna', rating: 5.0 },
  { id: 2, name: 'Cosmo Vega', rating: 4.8 },
  { id: 3, name: 'Celeste Astra', rating: 4.7 },
  { id: 4, name: 'Nova Orion', rating: 4.5 },
];

const requestAstrologers = [
  { id: 1, name: 'Jane Doe', astrologyType: 'Natal Chart' },
  { id: 2, name: 'John Smith', astrologyType: 'Tarot Reading' },
  { id: 3, name: 'Emily White', astrologyType: 'Numerology' },
];

const MemberCard = ({ member }) => {
  const handleAction = (actionType, name, contact) => {
    console.log(`${actionType} action for ${name} (${contact})`);
  };

  return (
    <div className="flex items-center p-4 bg-gray-50 rounded-xl shadow-sm border border-gray-200">
      <Link
        to={`/userprofile/${member.id}`}
        className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4 hover:scale-105 transition-transform"
        title={`View profile of ${member.name}`}
      >
        {member.name.charAt(0)}
      </Link>
      <div className="flex-grow">
        <h4 className="font-semibold text-gray-800">{member.name}</h4>
        <p className="text-sm text-gray-500">{member.email}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleAction('Phone', member.name, member.phone)}
          className="p-2 text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200"
          title="Call Astrologer"
        >
          <Phone size={18} />
        </button>
        <button
          onClick={() => handleAction('Mail', member.name, member.email)}
          className="p-2 text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200"
          title="Email Astrologer"
        >
          <Mail size={18} />
        </button>
      </div>
      <div className={`p-2 rounded-full ml-4 ${member.isOnline ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        <div className="flex items-center text-sm">
          <span className={`w-2 h-2 rounded-full mr-2 ${member.isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          {member.isOnline ? 'Active' : 'Offline'}
        </div>
      </div>
    </div>
  );
};

const TopAstrologerCard = ({ astrologer }) => (
  <li className="py-3 flex justify-between items-center">
    <span className="text-gray-700">{astrologer.name}</span>
    <div className="flex items-center">
      <span className="text-yellow-400 mr-1">{'⭐'.repeat(Math.round(astrologer.rating))}</span>
      <span className="text-gray-500 text-sm">({astrologer.rating.toFixed(1)})</span>
    </div>
  </li>
);


const RequestCard = ({ request }) => (
  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl shadow-sm border border-gray-200 mb-2">
    <div className="flex items-center">
      <Link
        to={`/userprofile/${request.id}`} // ✅ Dynamic request ID
        className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4 hover:scale-105 transition-transform"
        title={`View profile of ${request.name}`}
      >
        {request.name.charAt(0)}
      </Link>
      <div>
        <h4 className="font-semibold text-gray-800">{request.name}</h4>
        <p className="text-sm text-gray-500">{request.astrologyType}</p>
      </div>
    </div>
    <div className="flex space-x-2">
      <button className="p-2 text-green-600 bg-green-100 rounded-full hover:bg-green-200 transition">
        <CheckCircle size={20} />
      </button>
      <button className="p-2 text-red-600 bg-red-100 rounded-full hover:bg-red-200 transition">
        <XCircle size={20} />
      </button>
    </div>
  </div>
);

const Astrologistmember = () => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAstrologers = allAstrologers
    .filter(member => {
      if (filter === 'Active') return member.isOnline;
      if (filter === 'Offline') return !member.isOnline;
      return true;
    })
    .filter(member =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-blue-50 p-6 font-inter flex flex-col">
      <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Member List */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md flex flex-col">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Astrologer Members</h2>
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
            <div className="relative w-full sm:w-1/2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name or email"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative w-full sm:w-auto">
              <select
                className="block w-full sm:w-48 bg-white text-black border border-gray-300 py-2 pl-4 pr-10 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Offline">Offline</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[70vh] pr-1">
            {filteredAstrologers.map(member => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="md:col-span-1 flex flex-col space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <Star className="mr-2 text-yellow-500" size={24} />
              Top Astrologers
            </h3>
            <ul className="divide-y divide-gray-200">
              {topAstrologers.map(astrologer => (
                <TopAstrologerCard key={astrologer.id} astrologer={astrologer} />
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <User className="mr-2 text-purple-500" size={24} />
              Astrologer Account Requests
            </h3>
            <div className="flex flex-col space-y-2">
              {requestAstrologers.map(request => (
                <RequestCard key={request.id} request={request} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Astrologistmember;
