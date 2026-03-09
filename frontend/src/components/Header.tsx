import React from 'react';
import { Building2 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-[#000000] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-white p-1.5 rounded-full flex items-center justify-center">
              <Building2 className="h-6 w-6 text-black" />
            </div>
            <span className="font-black text-2xl text-white tracking-tight">RateMy<span className="text-[#00ff84]">Facilities</span></span>
          </div>
          <nav className="flex items-center gap-6">
            <span className="text-sm font-bold text-white hover:text-gray-300 cursor-pointer transition-colors uppercase tracking-wide">Find a Facility</span>
            <span className="text-sm font-bold text-black bg-white hover:bg-gray-100 px-4 py-2 rounded-full cursor-pointer transition-colors uppercase tracking-wide">Log In</span>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
