
import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { CartIcon, StarIcon } from './Icons';

// Simple checkmark icon for the feature list
const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);


export interface Product {
  name: string;
  tag?: string;
  tagColor?: string;
  description: string;
  longDescription: string;
  image: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  features: string[];
}

const products: Product[] = [
  {
    name: 'Clorito de Sodio + Activador',
    tag: 'Esencial',
    tagColor: 'bg-blue-500',
    description: 'Frasco de 128 ML. Rinde para 12 envases de CDS de medio litro.',
    image: 'https://i.imgur.com/oCUDtmR.png',
    price: 150.00,
    originalPrice: 170.00,
    rating: 5,
    reviews: 180,
    features: ['Frasco de 128 ML', 'Clorito de Sodio 28%', 'Activador HCL 4%', 'Rinde para 12 envases'],
    longDescription: 'Kit esencial para la elaboración de CDS en casa. Incluye un frasco de Clorito de Sodio al 28% y un activador de Ácido Clorhídrico al 4%, ambos de 128 ML. Con este kit, puedes preparar hasta 12 envases de medio litro de Dióxido de Cloro, siguiendo los protocolos de Andreas Kalcker.',
  },
  {
    name: 'MMS2 Cápsulas',
    tag: 'Complemento',
    tagColor: 'bg-green-500',
    description: 'Ácido hipocloroso en frasco de 120 unidades. Protocolo Jim Humble.',
    image: 'https://i.imgur.com/oCUDtmR.png',
    price: 145.00,
    originalPrice: 160.00,
    rating: 5,
    reviews: 152,
    features: ['Frasco de 120 cápsulas', 'Ácido Hipocloroso', 'Protocolo Jim Humble', 'Fácil de dosificar'],
    longDescription: 'MMS2 en cápsulas, formulado con Ácido Hipocloroso según las indicaciones de Jim Humble. Este frasco contiene 120 unidades, ideales como complemento al tratamiento con CDS o para situaciones donde MMS1 no está disponible. Su formato en cápsulas facilita su dosificación y transporte.',
  },
  {
    name: 'Kit Completo It-Life',
    tag: 'Más Vendido',
    tagColor: 'bg-red-500',
    description: 'Todo lo que necesitas para tu protocolo. Incluye elaboración, envasado y aplicación.',
    image: 'https://i.imgur.com/oCUDtmR.png',
    price: 389.00,
    originalPrice: 420.00,
    rating: 5,
    reviews: 256,
    features: ['Kit Clorito + Activador', 'MMS2 (120 cápsulas)', 'Botella, Jarra e Irrigador', 'Delivery Incluido'],
    longDescription: 'El paquete definitivo para tu bienestar. Este kit integral incluye el Clorito de Sodio + Activador para preparar CDS, un frasco de 120 cápsulas de MMS2, una botella de medio litro, una jarra hermética de vidrio y un irrigador para enemas. Además, el costo del delivery está incluido. ¡Todo lo necesario para iniciar tu protocolo de salud de manera completa y segura!',
  },
  {
    name: 'Accesorios Esenciales',
    tag: 'Adicionales',
    tagColor: 'bg-purple-500',
    description: 'Complementa tu kit con nuestros accesorios de alta calidad.',
    image: 'https://i.imgur.com/oCUDtmR.png',
    price: 12.00,
    originalPrice: 0, // Use 0 to indicate no discount shown
    rating: 4,
    reviews: 98,
    features: ['Botella 1/2 Litro: S/12', 'Jarra de Vidrio 1L: S/35', 'Irrigador de Enemas: S/35', 'Delivery a Domicilio: S/12'],
    longDescription: 'Asegura la correcta preparación y aplicación de tu CDS con nuestros accesorios seleccionados. Ofrecemos botellas de medio litro, jarras herméticas de vidrio de un litro, irrigadores para enemas y servicio de delivery. Contacta con nosotros para armar tu pedido personalizado.',
  },
];


const Rating = ({ rating, reviews }: { rating: number; reviews: number }) => (
  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <StarIcon key={i} className={`h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500'}`} />
      ))}
    </div>
    <span>({reviews})</span>
  </div>
);

interface ProductsProps {
  onProductSelect: (product: Product) => void;
}

export const Products = ({ onProductSelect }: ProductsProps): React.ReactNode => {
  return (
    <AnimatedSection id="productos" className="bg-gray-50 dark:bg-gray-900">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-brand-light tracking-tight">
          Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Productos</span>
        </h2>
        <p className="text-lg text-brand-muted dark:text-gray-400 mt-4 max-w-3xl mx-auto">
          Descubre nuestra gama completa de productos CDS, todos desarrollados siguiendo los protocolos de Andreas Kalcker con la más alta calidad y pureza.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => {
          const cardBorder = product.tag === 'Premium' 
            ? 'border-blue-500' 
            : 'border-gray-200 dark:border-gray-700';

          return (
            <div 
              key={product.name} 
              className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex flex-col group border ${cardBorder} hover:shadow-2xl hover:border-blue-500 dark:hover:border-cyan-400 transition-all duration-300`}
            >
              {product.tag && (
                <div className={`absolute top-4 left-[-1px] text-xs font-bold text-white ${product.tagColor} px-4 py-1 rounded-r-full shadow-md`}>
                  {product.tag}
                </div>
              )}
              <div className="p-6 pt-12 flex flex-col items-center text-center flex-grow">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-700/50 rounded-2xl mb-4 shadow-inner h-32 w-32 overflow-hidden">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                </div>
                <h3 className="text-xl font-bold mb-1 dark:text-gray-100">{product.name}</h3>
                <p className="text-sm text-brand-muted dark:text-gray-400 flex-grow mb-4 min-h-[40px]">{product.description}</p>
                <Rating rating={product.rating} reviews={product.reviews} />
              </div>

              <div className="px-6 pb-6 mt-auto">
                  <ul className="space-y-2 mb-6 text-left border-t border-gray-100 dark:border-gray-700 pt-4">
                      {product.features.map(feature => (
                          <li key={feature} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                              <CheckIcon />
                              <span>{feature}</span>
                          </li>
                      ))}
                  </ul>
                  <div className="text-center mb-4">
                    {product.originalPrice > 0 ? (
                        <>
                            <p className="text-3xl font-bold text-brand-dark dark:text-white">S/ {product.price.toFixed(2)}</p>
                            <p className="text-sm text-gray-400">
                                <span className="line-through">S/ {product.originalPrice.toFixed(2)}</span>
                                <span className="ml-2 font-semibold text-green-600 dark:text-green-400">Ahorra S/ {(product.originalPrice - product.price).toFixed(2)}</span>
                            </p>
                        </>
                    ) : (
                       <p className="text-3xl font-bold text-brand-dark dark:text-white">Desde S/ {product.price.toFixed(2)}</p>
                    )}
                  </div>
                   <button
                    onClick={() => onProductSelect(product)}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-1 transition-all duration-300"
                  >
                    <CartIcon className="h-5 w-5" />
                    Hacer Pedido
                  </button>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-20 text-center bg-blue-50 dark:bg-gray-800/50 p-6 md:p-8 rounded-2xl max-w-3xl mx-auto border border-blue-200 dark:border-gray-700">
        <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-3">
          ¿Necesitas ayuda para elegir?
        </h3>
        <p className="text-brand-muted dark:text-gray-400 mb-6">
          Nuestro equipo de expertos está aquí para ayudarte a encontrar el producto CDS perfecto para tus necesidades.
        </p>
        <a
          href="https://wa.me/51936302429?text=%F0%9F%91%8B%20%C2%A1Hola!%20Necesito%20ayuda%20para%20escoger%20el%20producto%20CDS%20ideal%20para%20m%C3%AD.%20%C2%BFPodr%C3%ADan%20asesorarme%3F%20%F0%9F%9B%8D%EF%B8%8F%E2%9C%A8"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white dark:bg-gray-700 border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-300 font-bold px-8 py-3 rounded-lg shadow-md hover:shadow-lg hover:bg-blue-100 dark:hover:bg-gray-600 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
        >
          Contactar con Especialista
        </a>
      </div>
    </AnimatedSection>
  );
};
