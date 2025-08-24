import React from 'react';
import { FacebookIcon, PhoneIcon, EnvelopeIcon, MapPinIcon } from './Icons';

const InstagramIcon = (): React.ReactNode => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664 4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.442c-3.116 0-3.483.01-4.71.068-2.76.126-3.953 1.319-4.08 4.08-.057 1.226-.067 1.593-.067 4.71s.01 3.484.067 4.71c.127 2.76 1.319 3.953 4.08 4.08 1.227.057 1.594.067 4.71.067s3.483-.01 4.71-.067c2.76-.126 3.953-1.319 4.08-4.08.057-1.226.067-1.593-.067-4.71s-.01-3.484-.067-4.71c-.127-2.76-1.319-3.953-4.08-4.08-1.227-.058-1.594-.068-4.71-.068zm0 3.192a5.201 5.201 0 100 10.402 5.201 5.201 0 000-10.402zm0 8.529a3.328 3.328 0 110-6.656 3.328 3.328 0 010 6.656zm4.958-9.22a1.24 1.24 0 100-2.48 1.24 1.24 0 000 2.48z" />
    </svg>
);

const TwitterIcon = (): React.ReactNode => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
    </svg>
);

const YoutubeIcon = (): React.ReactNode => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

const navLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: '¿Qué es el CDS?', href: '#que-es' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Productos', href: '#productos' },
  { name: 'Contacto', href: '#contacto' },
];

const productLinks = [
    { name: 'Clorito + Activador', href: '#productos' },
    { name: 'MMS2 Cápsulas', href: '#productos' },
    { name: 'Kit Completo', href: '#productos' },
    { name: 'Accesorios', href: '#productos' },
];

export const Footer = (): React.ReactNode => {
    
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (!href || href === '#') return;
        
        if (href === '#inicio') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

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
        <footer className="bg-slate-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Column 1: About */}
                    <div className="md:col-span-2 lg:col-span-1">
                        <a href="#inicio" onClick={handleNavClick} className="flex items-center gap-4 mb-4">
                           <img src="https://i.imgur.com/Vvn2qsg.png" alt="It-Life Logo" className="h-20 w-auto" />
                            <div>
                                <span className="text-4xl font-bold text-white">It-Life</span>
                                <p className="text-sm text-gray-400">CDS: Dioxido de cloro</p>
                            </div>
                        </a>
                        <p className="text-gray-400 text-sm mb-6 text-justify">
                            Somos los principales distribuidores del CDS y sus variantes, comprometidos con tu bienestar y salud natural.
                        </p>
                        <div className="flex space-x-4">
                            <span aria-label="Facebook" className="text-gray-400 hover:text-white transition-colors duration-300"><FacebookIcon /></span>
                            <span aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors duration-300"><InstagramIcon /></span>
                            <span aria-label="Twitter" className="text-gray-400 hover:text-white transition-colors duration-300"><TwitterIcon /></span>
                            <span aria-label="YouTube" className="text-gray-400 hover:text-white transition-colors duration-300"><YoutubeIcon /></span>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="font-bold text-white mb-4 tracking-wide">Enlaces Rápidos</h4>
                        <ul className="space-y-3">
                            {navLinks.map(link => (
                                <li key={link.name}>
                                    <a href={link.href} onClick={handleNavClick} className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Products */}
                    <div>
                        <h4 className="font-bold text-white mb-4 tracking-wide">Productos</h4>
                        <ul className="space-y-3">
                           {productLinks.map(link => (
                                <li key={link.name}>
                                    <a href={link.href} onClick={handleNavClick} className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">{link.name}</a>
                                </li>
                           ))}
                        </ul>
                    </div>
                    
                    {/* Column 4: Contact */}
                    <div>
                        <h4 className="font-bold text-white mb-4 tracking-wide">Contacto</h4>
                         <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <PhoneIcon className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                                <a href="tel:+51936302429" className="text-gray-400 hover:text-white transition-colors duration-300">+51 936 302 429</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <EnvelopeIcon className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                                <a href="mailto:info@it-life.com" className="text-gray-400 hover:text-white transition-colors duration-300">info@it-life.com</a>
                            </li>
                             <li className="flex items-start gap-3">
                                <MapPinIcon className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-400">Lima, Perú</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-sm">
                    <p className="text-gray-500 text-center sm:text-left mb-4 sm:mb-0">
                        &copy; 2025 It-Life. Todos los derechos reservados.
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors duration-300">Política de Privacidad</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors duration-300">Términos de Servicio</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors duration-300">Política de Envíos</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};