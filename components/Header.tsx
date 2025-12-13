
import React, { useState, useEffect } from 'react';
import { navLinks, WHATSAPP_LINK } from '../constants';

interface LogoProps {
  isScrolled: boolean;
}

const Logo: React.FC<LogoProps> = ({ isScrolled }) => (
  <div className="flex items-center space-x-2">
    <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center justify-center h-10 w-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-xl ring-1 ring-white/10">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
                <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436h.684a2.25 2.25 0 110 4.5h-.92a4.502 4.502 0 01-6.18-6.18v-.92a2.25 2.25 0 114.5 0v.684zM16.5 16.875a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                <path d="M9.018 10.354c.642-1.378 1.488-2.653 2.502-3.778a30.824 30.824 0 00-6.402-1.854 2.251 2.251 0 00-2.433 3.036l.206.516c.307.768.995 1.263 1.765 1.503 1.228.384 2.664.58 4.362.577z" />
                <path d="M3.75 16.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
        </div>
    </div>
    <div className="block">
      <h1 className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
        AUTOMATIZE<span className="text-accent">+</span>
      </h1>
    </div>
  </div>
);

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }

    if (isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-slate-200/50 py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#inicio" aria-label="Página Inicial" onClick={(e) => handleNavClick(e, '#inicio')}>
            <Logo isScrolled={isScrolled} />
          </a>
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)} 
                className={`font-medium text-sm uppercase tracking-wide transition-colors duration-300 ${isScrolled ? 'text-slate-600 hover:text-accent' : 'text-slate-300 hover:text-white'}`}
              >
                {link.label}
              </a>
            ))}
            <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-2 rounded-md font-medium text-sm transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${isScrolled ? 'bg-primary text-white hover:bg-slate-800 shadow-blue-900/10' : 'bg-accent text-white hover:bg-accent-hover shadow-blue-500/20'}`}
            >
                Falar com Especialista
            </a>
          </nav>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`${isScrolled ? 'text-slate-700' : 'text-white'} focus:outline-none p-2 transition-colors`} aria-label="Abrir menu">
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl absolute w-full`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="block px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-accent transition-all">{link.label}</a>
          ))}
        </div>
      </div>
    </header>
  );
};
