import { MessageCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold text-white">
              Auto<span className="text-purple-400">matika</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection('automations')} className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Automações
              </button>
              <button onClick={() => scrollToSection('solutions')} className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Soluções
              </button>
              <button onClick={() => scrollToSection('benefits')} className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Benefícios
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Como Funciona
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Contato
              </button>
            </div>
          </div>

          {/* WhatsApp Button */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/5561998851318"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-900 border-t border-slate-700">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium w-full text-left">
              Início
            </button>
            <button onClick={() => scrollToSection('automations')} className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium w-full text-left">
              Automações
            </button>
            <button onClick={() => scrollToSection('solutions')} className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium w-full text-left">
              Soluções
            </button>
            <button onClick={() => scrollToSection('benefits')} className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium w-full text-left">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium w-full text-left">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium w-full text-left">
              Contato
            </button>
            <a
              href="https://wa.me/5561998851318"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg flex items-center space-x-2 mt-2 transition-colors"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}