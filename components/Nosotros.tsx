import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { HeartPulseIcon, ShieldCheckIcon, SparklesIcon, FlaskConicalIcon } from './Icons';

const benefits = [
  {
    icon: <SparklesIcon />,
    title: 'Potente Agente Purificador',
    description: 'El CDS es conocido por su capacidad de eliminar patógenos de manera efectiva, contribuyendo a la limpieza y equilibrio del organismo.',
  },
  {
    icon: <ShieldCheckIcon />,
    title: 'Apoyo al Sistema Inmunológico',
    description: 'Su acción oxidativa puede ayudar a fortalecer las defensas naturales del cuerpo, preparándolo para enfrentar amenazas externas.',
  },
  {
    icon: <FlaskConicalIcon />,
    title: 'Protocolo Científico',
    description: 'Desarrollado bajo los rigurosos protocolos de Andreas Kalcker, garantizando un producto de alta calidad y pureza.',
  },
  {
    icon: <HeartPulseIcon />,
    title: 'Bienestar General',
    description: 'Usuarios reportan una mejora en la energía y vitalidad, promoviendo un estado general de bienestar y salud.',
  },
];

export const Nosotros = (): React.ReactNode => {
  return (
    <AnimatedSection id="nosotros" className="bg-white dark:bg-slate-900/50">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-brand-light tracking-tight">
          Conoce a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">It-Life</span>
        </h2>
        <p className="text-lg text-brand-muted dark:text-gray-400 mt-4 max-w-3xl mx-auto">
          Somos más que distribuidores; somos pioneros en la promoción de un bienestar integral a través de soluciones naturales y efectivas.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column: About Us Text */}
        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 md:p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6 mb-6">
            <img src="https://i.imgur.com/jDceNzx.png" alt="It-Life Logo" className="h-24 w-24 sm:h-32 sm:w-32 object-contain" />
            <div>
              <h3 className="text-3xl font-bold text-brand-dark dark:text-white">Nuestra Misión</h3>
              <p className="text-brand-muted dark:text-gray-300 mt-2">
                Facilitar el acceso a la revolucionaria medicina de Andreas Kalcker.
              </p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            <strong>It-Life</strong> nació de la convicción de que la salud natural es un derecho fundamental. Fundada por un equipo de entusiastas del bienestar, nuestra misión es ser el puente entre los descubrimientos de Andreas Kalcker y las personas que buscan una alternativa real y efectiva para su salud.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Nos dedicamos a la distribución oficial de CDS y sus variantes, garantizando que cada producto cumpla con los más altos estándares de pureza y calidad. Creemos firmemente en la educación, por lo que ofrecemos asesoramiento y soporte para asegurar el uso correcto y seguro de nuestros productos.
          </p>
        </div>

        {/* Right Column: Benefits */}
        <div>
          <h3 className="text-3xl font-bold text-brand-dark dark:text-white mb-6 text-center lg:text-left">Beneficios Clave del CDS</h3>
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/50 p-4 rounded-xl mt-1">
                  {React.cloneElement(benefit.icon, { className: 'h-6 w-6 text-blue-600 dark:text-blue-300' })}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-brand-dark dark:text-gray-200">{benefit.title}</h4>
                  <p className="text-brand-muted dark:text-gray-400">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};