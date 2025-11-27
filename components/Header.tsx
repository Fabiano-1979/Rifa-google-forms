import React from 'react';
import { RAFFLE_CONFIG } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white pt-10 pb-16 px-4 mb-[-2rem]">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
          {RAFFLE_CONFIG.raffleTitle}
        </h1>
        <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
          Escolha a sua sorte! Cada número custa apenas <span className="font-bold text-white">R$ {RAFFLE_CONFIG.ticketPrice.toFixed(2)}</span>.
        </p>
        
        <div className="mt-6 flex justify-center gap-6 text-sm font-medium">
            <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-emerald-400 bg-white block"></span>
                <span>Disponível</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-red-200 bg-red-100 block"></span>
                <span>Vendido</span>
            </div>
             <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-blue-700 bg-blue-600 block"></span>
                <span>Selecionado</span>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;