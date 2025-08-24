
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatIsCDS } from './components/WhatIsCDS';
import { Products, Product } from './components/Products';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/BackToTopButton';
import { ProductModal } from './components/ProductModal';
import { Nosotros } from './components/Nosotros';
import { MMS2 } from './components/MMS2';

function App(): React.ReactNode {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'unset';
  };


  return (
    <div className="bg-brand-light dark:bg-brand-dark font-sans text-brand-dark">
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <Hero />
        <WhatIsCDS />
        <MMS2 />
        <Nosotros />
        <Products onProductSelect={handleProductSelect} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      {selectedProduct && <ProductModal product={selectedProduct} onClose={handleCloseModal} />}
    </div>
  );
}

export default App;
