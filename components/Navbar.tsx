import React from 'react';

const Navbar: React.FC = () => {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex items-center justify-between w-full max-w-5xl px-6 py-3 bg-black/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-purple-900/10">
        <div className="flex items-center gap-2">
          <img src="/logo-boltify.png" alt="Boltify Logo" className="h-8 w-auto mix-blend-screen" />
        </div>

        <div className="hidden md:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
          <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Início</a>
          <a href="#como-funciona" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Como Funciona</a>
          <a href="#planos" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Planos</a>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="hidden sm:block text-gray-400 hover:text-white transition-colors text-sm font-medium">Login</a>
          <a href="#planos" className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm hover:bg-gray-200 transition-colors">
            Assinar agora
          </a>
        </div>
      </nav>
    </div>
  );
};

export default React.memo(Navbar);
