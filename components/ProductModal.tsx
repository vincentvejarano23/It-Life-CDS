
import React, { useState, useEffect } from 'react';
import { Product } from './Products';
import { XIcon, StarIcon, WhatsAppIconSimple } from './Icons';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const Rating = ({ rating }: { rating: number }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, i) => (
      <StarIcon key={i} className={`h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
    ))}
  </div>
);

export const ProductModal = ({ product, onClose }: ProductModalProps): React.ReactNode => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300); // Match animation duration
  };

  const modalAnimation = isClosing ? 'opacity-0' : 'opacity-100';
  const panelAnimation = isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100';

  const phoneNumber = '51936302429';
  const message = encodeURIComponent(`¡Hola! Estoy interesado/a en el producto "${product.name}". Me gustaría hacer un pedido.`);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${modalAnimation}`}
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose}></div>

      {/* Modal Panel */}
      <div 
        className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto transform transition-all duration-300 ease-in-out ${panelAnimation}`}
      >
        <div className="p-6 md:p-8">
          <button 
            onClick={handleClose} 
            className="absolute top-4 right-4 p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition"
            aria-label="Cerrar modal"
          >
            <XIcon />
          </button>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Image Column */}
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center p-4">
              <img src={product.image} alt={product.name} className="max-h-64 md:max-h-80 object-contain"/>
            </div>

            {/* Details Column */}
            <div className="flex flex-col">
              <h2 id="modal-title" className="text-3xl font-bold text-brand-dark dark:text-white mb-2">{product.name}</h2>
              <div className="flex items-center gap-4 mb-4">
                 <p className="text-3xl font-bold text-blue-600 dark:text-cyan-400">S/ {product.price}</p>
                 <Rating rating={product.rating} />
              </div>
              <p className="text-brand-muted dark:text-gray-300 mb-6 flex-grow">{product.longDescription}</p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <WhatsAppIconSimple className="h-5 w-5" />
                Hacer Pedido
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
