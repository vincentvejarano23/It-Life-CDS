
import React from 'react';
import { WhatsAppIcon } from './Icons';

export const WhatsAppButton = (): React.ReactNode => {
    const phoneNumber = '51936302429';
    const message = encodeURIComponent('Hola, he visto su página web y estoy interesado/a en adquirir un producto. Me gustaría recibir más información.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <div className="fixed bottom-8 right-8 z-50 group">
             <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-brand-dark rounded-full transition-all duration-300 transform hover:scale-110"
                aria-label="Chatea con nosotros en WhatsApp"
            >
                <WhatsAppIcon className="h-14 w-14 md:h-16 md:w-16 [filter:drop-shadow(0_4px_6px_rgba(0,0,0,0.15))]" />
            </a>
            <div className="absolute bottom-1/2 translate-y-1/2 right-full mr-3 px-3 py-1.5 bg-gray-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                Chatea con nosotros
            </div>
        </div>
    );
};
