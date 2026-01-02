import React from 'react';

const RenovationRemodeling = () => (
  <div className="min-h-screen bg-white pb-12">
    <section className="py-20 relative" style={{ background: `linear-gradient(135deg, #083418e6 0%, #065f46 100%)` }}>
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Renovation & Remodeling"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#083418e6]/90"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block bg-gradient-to-r from-[#083418e6] to-[#065f46]/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'Conthrax, sans-serif' }}>
            Renovation & <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">Remodeling</span>
          </h1>
        </div>
        <div className="bg-gradient-to-r from-green-600/80 to-green-900/80 backdrop-blur-sm rounded-xl p-6 border border-white/10 mt-6 max-w-3xl mx-auto shadow-xl">
          <p className="text-lg text-white mb-2">
            Revitalize your property with expert renovation and remodeling services for homes and offices.
          </p>
          <p className="text-lg text-white/80">
            We modernize, upgrade, and transform spaces to match your evolving needs and style.
          </p>
        </div>
      </div>
    </section>
    {/* Add more sections as needed */}
  </div>
);

export default RenovationRemodeling;