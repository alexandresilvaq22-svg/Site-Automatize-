
import React, { useState, useEffect } from 'react';
import { navLinks } from '../constants';

const Logo: React.FC = () => (
  <div className="flex items-center space-x-3">
    <img src="https://i.postimg.cc/2yjv2dyv/Posts-Sorte-Nordeste-(1).png" alt="Automatize+ Logo" className="h-24 w-24 object-contain" />
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-primary tracking-wide">AUTOMATIZE+</h1>
      <p className="text-sm text-secondary font-medium">MAIS TEMPO, MAIS VENDA, MAIS RESULTADO</p>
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
      // The `scroll-mt-20` class on the target section handles the offset for the fixed header.
      // `scrollIntoView` respects the `scroll-margin-top` property.
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }

    if (isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28">
          <a href="#inicio" aria-label="Página Inicial" onClick={(e) => handleNavClick(e, '#inicio')}>
            <Logo />
          </a>
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-primary font-semibold hover:text-accent transition-colors duration-300">{link.label}</a>
            ))}
          </nav>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary focus:outline-none" aria-label="Abrir menu">
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white shadow-lg`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="block px-3 py-2 rounded-md text-base font-semibold text-primary hover:bg-blue-50 transition-colors duration-300">{link.label}</a>
          ))}
        </div>
      </div>
    </header>
  );
};
