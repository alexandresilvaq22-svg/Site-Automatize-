
import React, { useState, useEffect } from 'react';
import { navLinks, WHATSAPP_LINK } from '../constants';

const Logo: React.FC = () => (
  <div className="flex items-center space-x-3">
    <div className="relative">
        <img src="https://i.postimg.cc/2yjv2dyv/Posts-Sorte-Nordeste-(1).png" alt="Automatize+ Logo" className="h-20 w-20 object-contain relative z-10" />
        {/* Logo Glow Effect */}
        <div className="absolute inset-0 bg-blue-500 opacity-20 blur-xl rounded-full"></div>
    </div>
    <div className="hidden sm:block">
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">AUTOMATIZE<span className="text-accent">+</span></h1>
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
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-slate-200/50' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <a href="#inicio" aria-label="Página Inicial" onClick={(e) => handleNavClick(e, '#inicio')}>
            <Logo />
          </a>
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)} 
                className={`font-medium text-sm uppercase tracking-wide transition-colors duration-300 ${isScrolled ? 'text-slate-600 hover:text-accent' : 'text-slate-700 hover:text-accent'}`}
              >
                {link.label}
              </a>
            ))}
            <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-5 py-2 rounded-md font-medium text-sm hover:bg-slate-800 transition-colors shadow-lg shadow-blue-900/10"
            >
                Falar com Especialista
            </a>
          </nav>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-700 focus:outline-none p-2" aria-label="Abrir menu">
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
