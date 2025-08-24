import React from 'react';
import { BookOpenIcon, GlobeAltIcon, ShieldCheckIcon, TrophyIcon, HeartPulseIcon, TruckIcon } from './Icons';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const features = [
  {
    icon: <ShieldCheckIcon className="h-7 w-7 text-white" />,
    title: 'Calidad Garantizada',
    description: 'Todos nuestros productos siguen estrictamente los protocolos de Andreas Kalcker con certificaciones de pureza.',
  },
  {
    icon: <TrophyIcon className="h-7 w-7 text-white" />,
    title: 'Experiencia Comprobada',
    description: 'Más de 5 años distribuyendo CDS con miles de clientes satisfechos en toda Latinoamérica.',
  },
  {
    icon: <HeartPulseIcon className="h-7 w-7 text-white" />,
    title: 'Compromiso con la Salud',
    description: 'Creemos en el poder de la medicina natural y alternativa para mejorar la calidad de vida.',
  },
  {
    icon: <BookOpenIcon className="h-7 w-7 text-white" />,
    title: 'Educación Continua',
    description: 'Proporcionamos información completa y educación sobre el uso correcto del CDS.',
  },
  {
    icon: <GlobeAltIcon className="h-7 w-7 text-white" />,
    title: 'Comunidad Global',
    description: 'Formamos parte de una comunidad mundial comprometida con la salud natural.',
  },
  {
    icon: <TruckIcon className="h-7 w-7 text-white" />,
    title: 'Envíos Internacionales',
    description: 'Llevamos nuestros productos a cualquier parte del mundo con envío seguro y refrigerado.',
  },
];

const FeatureCard = ({ icon, title, description, delay }: (typeof features[0] & { delay: string })) => {
    const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

    return (
        <div 
            ref={ref}
            className={`bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-transparent text-left transition-all duration-500 hover:shadow-blue-500/20 hover:border-blue-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: delay }}
        >
            <div className="inline-block bg-gradient-to-br from-blue-500 to-cyan-400 p-4 rounded-xl mb-5 shadow-lg">
              {icon}
            </div>
            <h3 className="text-xl font-bold mb-2 text-brand-dark dark:text-gray-100">{title}</h3>
            <p className="text-brand-muted dark:text-gray-400">{description}</p>
        </div>
    )
}


const AnimatedCard = ({ children, delay }: { children: React.ReactNode, delay: string }) => {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
};

export const WhatIsCDS = (): React.ReactNode => {
  return (
    <section id="que-es" className="py-20 md:py-28 bg-gray-50 dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark dark:text-brand-light tracking-tight">Sobre el <span className="text-cyan-400">CDS</span></h2>
          <p className="mt-6 text-lg text-brand-muted dark:text-gray-400">
            El Dióxido de Cloro (CDS) es una solución revolucionaria desarrollada por Andreas Kalcker, reconocida mundialmente por sus propiedades únicas y beneficios para la salud.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatedCard delay="0ms">
            <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-xl h-full border border-gray-200 dark:border-transparent">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                  <BookOpenIcon className="h-7 w-7 text-blue-500 dark:text-blue-300" />
                </div>
                <h3 className="text-2xl font-bold text-brand-dark dark:text-white">¿Qué es el CDS?</h3>
              </div>
              <p className="text-brand-muted dark:text-gray-400 mb-4">
                El CDS (Chlorine Dioxide Solution) es una solución acuosa de dióxido de cloro desarrollada por el investigador Andreas Kalcker. Esta solución ha ganado reconocimiento mundial por sus propiedades oxidativas y su potencial en el campo de la medicina alternativa.
              </p>
              <ul className="space-y-2 text-brand-muted dark:text-gray-400">
                <li className="flex items-start gap-3"><span className="text-blue-500 mt-1">&#8226;</span><span>Desarrollado siguiendo protocolos científicos rigurosos</span></li>
                <li className="flex items-start gap-3"><span className="text-blue-500 mt-1">&#8226;</span><span>Pureza garantizada del 99.9% en todos nuestros productos</span></li>
                <li className="flex items-start gap-3"><span className="text-blue-500 mt-1">&#8226;</span><span>Respaldado por años de investigación y desarrollo</span></li>
              </ul>
            </div>
          </AnimatedCard>

          <AnimatedCard delay="200ms">
            <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-xl h-full flex flex-col border border-gray-200 dark:border-transparent">
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src="https://i.imgur.com/l0QylXe.png" 
                  alt="Andreas Kalcker" 
                  className="h-14 w-14 rounded-full object-cover border-2 border-blue-200 dark:border-blue-700"
                />
                <h3 className="text-2xl font-bold text-brand-dark dark:text-white">Andreas Kalcker</h3>
              </div>
              <p className="text-brand-muted dark:text-gray-400 flex-grow">
                Investigador y biofísico reconocido internacionalmente, Andreas Kalcker ha dedicado años al desarrollo y perfeccionamiento del CDS. Su trabajo ha sido fundamental para establecer los protocolos de uso y las aplicaciones de esta innovadora solución.
              </p>
              <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700/50 border-l-4 border-blue-500 rounded-r-lg">
                <blockquote className="text-gray-600 dark:text-gray-300 italic">
                  "El CDS representa un avance significativo en el campo de la medicina alternativa, ofreciendo nuevas posibilidades para el bienestar y la salud natural."
                  <cite className="block text-right not-italic mt-2 text-sm font-semibold text-blue-500 dark:text-blue-300">- Andreas Kalcker</cite>
                </blockquote>
              </div>
            </div>
          </AnimatedCard>
        </div>

        <div className="mt-24 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark dark:text-brand-light">Por Qué Elegir It-Life</h2>
            <p className="text-lg text-brand-muted dark:text-gray-400 mt-4 max-w-3xl mx-auto">
                Nuestro compromiso es con tu salud, ofreciendo productos de la más alta calidad y un servicio excepcional.
            </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
                <FeatureCard
                    key={index}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    delay={`${index * 100}ms`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};