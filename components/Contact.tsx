import React, { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { PhoneIcon, EnvelopeIcon, MapPinIcon, ClockIcon, ChatBubbleLeftEllipsisIcon, PaperAirplaneIcon } from './Icons';

export const Contact = (): React.ReactNode => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    subject: '',
    message: '' 
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Formulario decorativo para filmación. Gracias por tu mensaje.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };
  
  const contactInfo = [
    {
      icon: <PhoneIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: 'Teléfono',
      content: '+51 936 302 429',
      description: 'Lunes a Viernes 9:00 - 18:00'
    },
    {
      icon: <EnvelopeIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: 'Email',
      content: 'info@it-life.com',
      description: 'Respuesta en 24 horas'
    },
    {
      icon: <MapPinIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: 'Ubicación',
      content: 'Lima, Perú',
      description: 'Envíos a toda Latinoamérica'
    },
    {
      icon: <ClockIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: 'Horarios',
      content: '9:00 AM - 6:00 PM',
      description: 'Lunes a Viernes'
    }
  ];

  return (
    <AnimatedSection id="contacto" className="relative overflow-hidden">
        <video 
            src="https://cdn.pixabay.com/video/2020/07/30/45956-447087585_small.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
            Tu navegador no soporta el tag de video.
        </video>
        <div className="absolute inset-0 bg-white/80 dark:bg-brand-dark/90 backdrop-blur-sm z-10"></div>
      
      <div className="relative z-20 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
        {/* Left Column: Contact Info */}
        <div className="bg-sky-50/80 dark:bg-sky-900/30 p-8 rounded-2xl flex flex-col justify-between border border-white/50 dark:border-gray-700/50">
          <div>
            <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-8">
              Información de Contacto
            </h2>
            <div className="space-y-8">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 bg-sky-100/80 dark:bg-sky-800/80 p-4 rounded-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-brand-dark dark:text-gray-200">{item.title}</h3>
                    <p className="text-blue-600 dark:text-blue-400">{item.content}</p>
                    <p className="text-sm text-brand-muted dark:text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 bg-white/80 dark:bg-gray-800/60 p-6 rounded-xl border border-sky-200 dark:border-sky-800">
            <div className="flex items-start gap-4">
                <ChatBubbleLeftEllipsisIcon className="h-6 w-6 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <div>
                    <h3 className="text-lg font-bold text-brand-dark dark:text-white">¿Necesitas ayuda inmediata?</h3>
                    <p className="text-brand-muted dark:text-gray-400 mt-1 mb-4">
                        Nuestro equipo de soporte está disponible para resolver todas tus dudas sobre el CDS y nuestros productos.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <a 
                            href="https://wa.me/51936302429?text=%F0%9F%92%AC%20%C2%A1Hola!%20Tengo%20algunas%20dudas%20sobre%20los%20productos%20CDS%20y%20me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n.%20%C2%BFEst%C3%A1n%20disponibles%20para%20chatear%3F%20%F0%9F%98%8A"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <ChatBubbleLeftEllipsisIcon className="h-5 w-5" />
                            Chat en Vivo
                        </a>
                        <a 
                            href="tel:+51936302429"
                            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            <PhoneIcon className="h-5 w-5" />
                            Llamar Ahora
                        </a>
                    </div>
                </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="bg-white/90 dark:bg-gray-800/80 p-8 rounded-2xl shadow-lg border border-white/50 dark:border-gray-700/50">
          <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-6">
            Envíanos un Mensaje
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre Completo</label>
                <input type="text" name="name" id="name" placeholder="Tu nombre completo" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 border border-brand-line rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                <input type="email" name="email" id="email" placeholder="tu@email.com" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 border border-brand-line rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Teléfono</label>
                <input type="tel" name="phone" id="phone" placeholder="+51 936 302 429" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-brand-line rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Asunto</label>
                <select name="subject" id="subject" value={formData.subject} onChange={handleChange} className="w-full px-4 py-3 border border-brand-line rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                  <option value="">Selecciona un asunto</option>
                  <option value="consulta">Consulta de Producto</option>
                  <option value="pedido">Seguimiento de Pedido</option>
                  <option value="soporte">Soporte Técnico</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mensaje</label>
              <textarea name="message" id="message" placeholder="Cuéntanos cómo podemos ayudarte..." value={formData.message} onChange={handleChange} rows={5} required className="w-full px-4 py-3 border border-brand-line rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"></textarea>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-1 transition-all duration-300">
              <PaperAirplaneIcon className="h-5 w-5" />
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
};