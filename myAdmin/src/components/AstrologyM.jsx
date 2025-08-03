import React, { useState } from 'react';

// Main Astrology component for the Astrology Interface
const Astrology = () => {
  // State to manage the search term entered by the user
  const [searchTerm, setSearchTerm] = useState('');
  // State to manage the filter status (true for active profiles only, false for all)
  const [filterActive, setFilterActive] = useState(false);

  // Dummy data representing astrology profiles
  // Added 'rating' property to each profile
  const profiles = [
    {
      id: 1,
      name: 'Astro Jane',
      mail: 'jane@astro.com',
      phone: '123-456-7890',
      isActive: true, // Represents the "Active Sign"
      designation: 'Vedic Astrologer',
      avatar: 'https://placehold.co/50x50/AEC6CF/FFFFFF?text=AJ', // Placeholder avatar
      rating: 4.5 // Rating out of 5
    },
    {
      id: 2,
      name: 'Cosmic Carl',
      mail: 'carl@cosmic.net',
      phone: '098-765-4321',
      isActive: false, // Represents the "Inactive Sign"
      designation: 'Western Astrologer',
      avatar: 'https://placehold.co/50x50/FFDDC1/FFFFFF?text=CC', // Placeholder avatar
      rating: 3.0
    },
    {
      id: 3,
      name: 'Star Sarah',
      mail: 'sarah@stars.org',
      phone: '111-222-3333',
      isActive: true,
      designation: 'Tarot Reader',
      avatar: 'https://placehold.co/50x50/CBAACB/FFFFFF?text=SS', // Placeholder avatar
      rating: 5.0
    },
    {
      id: 4,
      name: 'Mystic Mike',
      mail: 'mike@mystic.dev',
      phone: '444-555-6666',
      isActive: false,
      designation: 'Numerologist',
      avatar: 'https://placehold.co/50x50/B5EAD7/FFFFFF?text=MM', // Placeholder avatar
      rating: 2.5
    },
    // Adding more dummy data to demonstrate scrollability
    {
      id: 5,
      name: 'Luna Lovegood',
      mail: 'luna@magic.com',
      phone: '222-333-4444',
      isActive: true,
      designation: 'Dream Interpreter',
      avatar: 'https://placehold.co/50x50/D4A5A5/FFFFFF?text=LL',
      rating: 4.0
    },
    {
      id: 6,
      name: 'Solar Sam',
      mail: 'sam@solar.net',
      phone: '777-888-9999',
      isActive: false,
      designation: 'Planetary Analyst',
      avatar: 'https://placehold.co/50x50/F0E68C/FFFFFF?text=SS',
      rating: 3.8
    },
    {
      id: 7,
      name: 'Galaxy Gail',
      mail: 'gail@galaxy.org',
      phone: '101-202-3030',
      isActive: true,
      designation: 'Cosmic Guide',
      avatar: 'https://placehold.co/50x50/87CEEB/FFFFFF?text=GG',
      rating: 4.9
    },
    {
      id: 8,
      name: 'Nebula Nick',
      mail: 'nick@nebula.dev',
      phone: '505-606-7070',
      isActive: false,
      designation: 'Astral Projector',
      avatar: 'https://placehold.co/50x50/ADD8E6/FFFFFF?text=NN',
      rating: 3.2
    },
    {
      id: 9,
      name: 'Comet Chris',
      mail: 'chris@comet.xyz',
      phone: '919-818-7171',
      isActive: true,
      designation: 'Celestial Navigator',
      avatar: 'https://placehold.co/50x50/FFB6C1/FFFFFF?text=CC',
      rating: 4.7
    },
    {
      id: 10,
      name: 'Zodiac Zoe',
      mail: 'zoe@zodiac.com',
      phone: '321-654-9870',
      isActive: true,
      designation: 'Birth Chart Reader',
      avatar: 'https://placehold.co/50x50/F08080/FFFFFF?text=ZZ',
      rating: 4.3
    },
  ];

  // Filter the profiles based on the search term and filter status
  const filteredProfiles = profiles.filter(profile => {
    // Check if the profile's name, mail, or phone includes the search term (case-insensitive)
    const matchesSearch = profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          profile.mail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          profile.phone.toLowerCase().includes(searchTerm.toLowerCase());

    // Check if the profile matches the active filter status
    // If filterActive is true, only show profiles where isActive is true
    // If filterActive is false, show all profiles (active or inactive)
    const matchesFilter = !filterActive || profile.isActive;

    return matchesSearch && matchesFilter;
  });

  // Function to render star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Render full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={`full-${i}`} className="h-4 w-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.92 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
        </svg>
      );
    }

    // Render half star if applicable
    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="h-4 w-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.92 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
          <path fill="url(#half-gradient)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.92 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
          <defs>
            <linearGradient id="half-gradient" x1="0" x2="1" y1="0" y2="0">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      );
    }

    // Render empty stars
    const emptyStars = 5 - Math.ceil(rating); // Calculate remaining empty stars
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="h-4 w-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.92 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
        </svg>
      );
    }

    return <div className="flex items-center gap-0.5">{stars}</div>;
  };
// from-purple-[55%] to-indigo-100

  return (
  <div className="h-screen w-full relative bg-transparent px-4 lg:px-6 font-inter flex flex-col">

        {/* Page Title */}
      <div className='mb-3  h-[10vh] w-[50%] p-5 rounded-xl shadow-xl'>
          <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 ">
          Members of Astrology Design
        </h1>
      </div>

        {/* Search and Filter Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          {/* Search Bar */}
          <div className="relative flex-grow w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-2 border border-gray-300 shadowd-black bg-white text-black rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </span>
          </div>

          {/* Filter Button */}
          <div className="relative">
            <button
              onClick={() => setFilterActive(!filterActive)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition duration-300 ease-in-out
                ${filterActive ? 'bg-green-600 text-white shadow-md hover:bg-green-700' : 'bg-indigo-500 text-white shadow-md hover:bg-indigo-600'}`}
            >
              Filter
              {filterActive && <span className="ml-1 text-sm">(Active Only)</span>}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {/* A small indicator for potential dropdown filter options */}
            <div className="absolute -right-2 -top-2 w-3 h-3 bg-gray-300 rounded-full border-2 border-white"></div>
          </div>
        </div>
    

        {/* Profile List Section */}
        {/* Added max-h-96 (max height) and overflow-y-auto (vertical scroll) */}
       
        <div className="grid grid-cols-2 gap-4 max-h-[29rem] overflow-y-auto pr-2 [scrollbar-width:thin]">
          {filteredProfiles.length > 0 ? (
            filteredProfiles.map(profile => (
              <div key={profile.id} className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-200 transition duration-200 hover:shadow-md">
                {/* Profile Avatar */}
                <div className="flex-shrink-0 w-14 h-14 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center mr-4">
                  <img
                    src={profile.avatar}
                    alt={`${profile.name}'s avatar`}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/50x50/CCCCCC/FFFFFF?text=P'; }} // Fallback image
                  />
                </div>

                {/* Profile Info */}
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-gray-800">{profile.name}</h3>
                  <p className="text-sm text-gray-600 flex items-center flex-wrap gap-x-3 mt-1">
                    {/* Mail Icon and Email */}
                    <span className="flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="font-medium">{profile.mail}</span>
                    </span>
                    {/* Phone Icon and Phone Number */}
                    <span className="flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>{profile.phone}</span>
                    </span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{profile.designation}</p>
                </div>

                {/* Profile Status and Rating */}
                <div className="flex flex-col items-end text-right ml-4">
                  {/* Star Rating */}
                  <div className="flex items-center mb-2">
                    {renderStars(profile.rating)}
                    <span className="ml-1 text-sm text-gray-600">{profile.rating.toFixed(1)}</span>
                  </div>

                  {/* Active/Inactive Symbol */}
                  {profile.isActive ? (
                    <span className="text-green-600 font-bold text-sm flex items-center gap-1">
                      <span role="img" aria-label="active">✅</span> {/* Active symbol */}
                    </span>
                  ) : (
                    <span className="text-red-500 font-bold text-sm flex items-center gap-1">
                      <span role="img" aria-label="inactive">❌</span> {/* Inactive symbol */}
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 text-lg mt-10">No astrology members found matching your criteria.</p>
          )}
        </div>
   
   
    </div>
  );
};

export default Astrology;
