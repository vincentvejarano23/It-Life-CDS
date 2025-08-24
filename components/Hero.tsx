
import React, { useRef } from 'react';
import { ShieldCheckIcon, UserGroupIcon, TrophyIcon } from './Icons';
import { useCounter } from '../hooks/useCounter';

const StatCard = ({ icon, end, label, plus, suffix }: { icon: React.ReactNode, end: number, label: string, plus?: boolean, suffix?: string }) => {
  const ref = useRef(null);
  const count = useCounter(ref, end);

  return (
    <div ref={ref} className="text-center transition-all duration-300 hover:scale-105">
      <div className="flex justify-center items-center mb-2">
        <div className="p-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-md">
          {icon}
        </div>
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white">
        {count.toLocaleString()}{plus ? '+' : ''}{suffix}
      </p>
      <p className="text-sm text-brand-muted dark:text-gray-400">{label}</p>
    </div>
  );
};


export const Hero = (): React.ReactNode => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    
    const targetId = href.substring(1);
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

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-24 md:pt-48 md:pb-40">
      <video 
          src="https://cdn.pixabay.com/video/2019/09/19/27019-361107952_small.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
          Tu navegador no soporta el tag de video.
      </video>
      <div className="absolute inset-0 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-sm z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              <ShieldCheckIcon className="h-4 w-4" />
              Distribuidor Oficial
            </span>
            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 lg:gap-4">
              <img src="https://i.imgur.com/Vvn2qsg.png" alt="It-Life Logo" className="h-28 w-auto md:h-36 flex-shrink-0 lg:-ml-8" />
              <div className="flex flex-col items-center lg:items-start lg:-ml-4">
                <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 leading-tight">
                  It-Life
                </h1>
                <p className="text-xl md:text-2xl font-semibold text-brand-dark dark:text-white mt-1 text-center lg:text-left">
                  CDS: Dióxido de Cloro
                </p>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark dark:text-white mt-4 mb-6">
              Medicina Revolucionaria
            </h2>
            <p className="text-base sm:text-lg text-brand-muted dark:text-gray-300 max-w-xl mx-auto lg:mx-0 mb-8 text-justify">
              Somos los principales distribuidores del CDS y sus variantes, la medicina revolucionaria creada por Andreas Kalcker. Siempre comprometidos con tu bienestar y salud natural cada día.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a
                href="#productos"
                onClick={handleNavClick}
                className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
              >
                Ver Productos &rarr;
              </a>
              <a
                href="#que-es"
                onClick={handleNavClick}
                className="inline-block bg-white dark:bg-gray-800 border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-300 font-bold px-8 py-3 rounded-lg shadow-md hover:shadow-lg hover:bg-blue-50 dark:hover:bg-gray-700 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
              >
                Más Información
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <StatCard icon={<UserGroupIcon className="h-7 w-7 text-blue-600" />} end={10000} label="Clientes Satisfechos" plus />
              <StatCard icon={<TrophyIcon className="h-7 w-7 text-blue-600" />} end={5} label="Años de Experiencia" plus />
              <StatCard icon={<ShieldCheckIcon className="h-7 w-7 text-blue-600" />} end={100} label="Productos Certificados" suffix="%" />
            </div>
          </div>
          
          {/* Right Column */}
          <div className="relative">
             <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-300/50 dark:bg-blue-500/20 rounded-full blur-2xl -z-10"></div>
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-white/50 dark:border-gray-700/50">
                <div className="bg-gradient-to-br from-cyan-100 to-blue-200 dark:from-cyan-800/50 dark:to-blue-900/50 rounded-2xl mb-6 overflow-hidden h-48 sm:h-64">
                    <video 
                        src="https://cdn.pixabay.com/video/2024/01/20/197483-905015011_small.mp4" 
                        autoPlay 
                        loop 
                        muted 
                        playsInline 
                        className="w-full h-full object-cover"
                    >
                        Tu navegador no soporta el tag de video.
                    </video>
                </div>
                <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-2">CDS - Dióxido de Cloro</h3>
                <p className="text-brand-muted dark:text-gray-300 mb-6">
                    Solución innovadora desarrollada por Andreas Kalcker, reconocida mundialmente por sus propiedades únicas y beneficios para la salud.
                </p>
                <div className="grid grid-cols-2 gap-4 bg-blue-50/70 dark:bg-gray-900/50 p-4 rounded-xl">
                    <div className="text-center">
                        <p className="text-sm text-blue-800 dark:text-blue-300 font-semibold">Pureza</p>
                        <p className="text-xl font-bold text-brand-dark dark:text-white">99.9%</p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-cyan-800 dark:text-cyan-300 font-semibold">Calidad</p>
                        <p className="text-xl font-bold text-brand-dark dark:text-white">Premium</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
