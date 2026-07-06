import React, { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from './CartContext';

const Header: React.FC = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleScrollTo = (id: string) => {
    setIsMenuOpen(false);
    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-outline-variant/30">
      <div className="max-w-container-max mx-auto px-gutter flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
          <img src="https://allvity.com.br/wp-content/uploads/sites/7470/2025/07/logo-allvity.png" alt="Allvity Logo" className="h-8 w-auto" />
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center space-x-10">
          <Link 
            to="/nossa-historia" 
            className="font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors"
          >
            História
          </Link>
          <button 
            onClick={() => handleScrollTo('clube')} 
            className="font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors"
          >
            Clube de Assinatura
          </button>
          <button 
            onClick={() => handleScrollTo('clinicas')} 
            className="font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors"
          >
            Clínicas
          </button>
          <button 
            onClick={() => handleScrollTo('blog')} 
            className="font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors"
          >
            Blog
          </button>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-6">
          {/* Cart Icon */}
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-primary hover:text-secondary transition-colors focus:outline-none flex items-center"
          >
            <span className="material-symbols-outlined text-3xl">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          {/* Member Login */}
          <Link 
            to="/login" 
            className="hidden lg:inline-block bg-primary text-on-primary px-6 py-2.5 rounded-full font-label-bold text-label-bold uppercase hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
          >
            Minha Conta
          </Link>

          {/* Menu Mobile Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-primary hover:text-secondary transition-colors focus:outline-none"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-outline-variant/30 px-gutter py-6 space-y-4 shadow-inner flex flex-col">
          <Link 
            to="/nossa-historia" 
            onClick={() => setIsMenuOpen(false)}
            className="text-left font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors py-2"
          >
            História
          </Link>
          <button 
            onClick={() => handleScrollTo('clube')} 
            className="text-left font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors py-2"
          >
            Clube de Assinatura
          </button>
          <button 
            onClick={() => handleScrollTo('clinicas')} 
            className="text-left font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors py-2"
          >
            Clínicas
          </button>
          <button 
            onClick={() => handleScrollTo('blog')} 
            className="text-left font-label-bold text-label-bold uppercase text-on-surface-variant hover:text-secondary transition-colors py-2"
          >
            Blog
          </button>
          <Link 
            to="/login" 
            onClick={() => setIsMenuOpen(false)} 
            className="block text-center bg-primary text-on-primary px-6 py-3 rounded-full font-label-bold text-label-bold uppercase hover:shadow-lg hover:shadow-primary/20 transition-all"
          >
            Minha Conta
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
