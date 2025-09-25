import React, { useState } from 'react';
import { MenuIcon, XIcon } from './IconComponents';

const AILogo = () => (
  <svg width="40" height="40" viewBox="0 0 100 100" className="text-white">
    <path d="M50 10 L90 80 H10 Z" stroke="currentColor" strokeWidth="8" fill="none" />
    <path d="M25 60 H75" stroke="currentColor" strokeWidth="8" />
  </svg>
);

const NavLink: React.FC<{ href: string, isActive?: boolean, children: React.ReactNode }> = ({ href, isActive, children }) => (
  <a href={href} className={`block md:inline-block px-4 py-2 text-sm font-bold uppercase tracking-wider relative ${isActive ? 'text-white' : 'text-gray-400'} hover:text-white transition-colors duration-300`}>
    {children}
    {isActive && <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-white"></span>}
  </a>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <AILogo />
            <span className="text-2xl font-display text-white">AIX</span>
          </div>

          <nav className="hidden md:flex items-center">
            <NavLink href="#" isActive>Home</NavLink>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
              {isOpen ? <XIcon className="w-8 h-8" /> : <MenuIcon className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black pb-4">
          <nav className="flex flex-col items-center">
            <NavLink href="#" isActive>Home</NavLink>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;