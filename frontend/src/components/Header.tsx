import React from 'react';
import { Building2 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-black sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center h-16">
          <div className="flex items-center gap-2.5 cursor-pointer select-none">
            <div className="bg-[#00ff84] p-1.5 rounded-lg flex items-center justify-center">
              <Building2 className="h-5 w-5 text-black" strokeWidth={2.5} />
            </div>
            <span className="font-black text-xl text-white tracking-tight">
              RateMy<span className="text-[#00ff84]">Facilities</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
