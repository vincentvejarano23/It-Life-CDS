
import React, { useState, useEffect } from 'react';
import { MenuIcon, XIcon, SunIcon, MoonIcon } from './Icons';

const navLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: '¿Qué es el CDS?', href: '#que-es' },
  { name: 'Sobre MMS 2', href: '#mms2' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Productos', href: '#productos' },
  { name: 'Contacto', href: '#contacto' },
];

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const Header = ({ isDarkMode, toggleDarkMode }: HeaderProps): React.ReactNode => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      // Active section logic
      const scrollPosition = window.scrollY + 100; // Offset for header height + threshold
      let currentSectionId = 'inicio';

      for (const link of navLinks) {
        const sectionId = link.href.substring(1);
        const section = document.getElementById(sectionId);
        if (section && section.offsetTop <= scrollPosition) {
          currentSectionId = sectionId;
        }
      }
      setActiveSection(currentSectionId);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;

    const targetId = href.substring(1);
    setActiveSection(targetId);

    if (href === '#inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80; // h-20 from Tailwind is 5rem = 80px
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  
  const headerClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-200 dark:bg-brand-dark/95 dark:border-gray-800' : 'bg-white dark:bg-brand-dark'
  }`;

  return (
    <>
      <header className={headerClasses}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#inicio" onClick={handleNavClick} className="flex items-center gap-2">
              <img src="https://i.imgur.com/Vvn2qsg.png" alt="It-Life Logo" className="h-12 sm:h-14 w-auto" />
              <div>
                <span className="text-3xl sm:text-[34px] font-extrabold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  It-Life
                </span>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">CDS: Dioxido de cloro</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <nav className="hidden lg:flex items-center space-x-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={handleNavClick}
                      className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                        isActive 
                        ? 'text-blue-600 dark:text-cyan-300 font-semibold bg-blue-100 dark:bg-gray-800' 
                        : 'text-brand-muted dark:text-gray-300 hover:text-blue-500 dark:hover:text-cyan-400'
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </nav>
               <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green dark:focus:ring-offset-brand-dark"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <SunIcon /> : <MoonIcon />}
              </button>
              <div className="lg:hidden">
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-green"
                  aria-label="Abrir menú"
                >
                  <MenuIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* --- New Fullscreen Mobile Menu --- */}
      <div 
        className={`fixed inset-0 z-[100] transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        aria-hidden={!isMenuOpen}
      >
        <div 
          className="absolute inset-0 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-md"
          onClick={() => setIsMenuOpen(false)}
        ></div>
        
        <div className={`relative z-10 flex flex-col h-full p-6 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex justify-end items-center">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Cerrar menú"
            >
              <XIcon />
            </button>
          </div>

          <nav className="flex-grow flex items-center justify-center -mt-16">
            <ul className="space-y-6 text-center">
              {navLinks.map((link, index) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className={`block py-2 text-3xl font-semibold text-brand-dark dark:text-gray-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-all duration-500 ease-out ${
                        isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}
                    style={{ transitionDelay: `${100 + index * 75}ms` }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex justify-center pb-4">
             <div className={`flex items-center gap-4 p-2 border border-gray-200 dark:border-gray-700 rounded-full transition-all duration-500 ease-out ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '400ms'}}>
                <SunIcon />
                <button
                    onClick={toggleDarkMode}
                    type="button"
                    className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-brand-dark bg-gray-200 dark:bg-gray-700"
                    aria-label="Toggle Dark Mode"
                >
                    <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        isDarkMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                    />
                </button>
                <MoonIcon />
             </div>
          </div>
        </div>
      </div>
    </>
  );
};
