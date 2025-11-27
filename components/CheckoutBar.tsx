import React from 'react';
import { generateCheckoutUrl } from '../services/raffleService';
import { RAFFLE_CONFIG } from '../constants';

interface CheckoutBarProps {
  selectedNumbers: number[];
}

const CheckoutBar: React.FC<CheckoutBarProps> = ({ selectedNumbers }) => {
  const count = selectedNumbers.length;
  const total = count * RAFFLE_CONFIG.ticketPrice;
  const isDisabled = count === 0;

  const handleCheckout = () => {
    if (isDisabled) return;
    const url = generateCheckoutUrl(selectedNumbers, total);
    // Open in new tab
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] p-4 z-50">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="text-center sm:text-left">
          <p className="text-sm text-gray-500">
            {count === 0 ? 'Selecione seus números' : `${count} número${count > 1 ? 's' : ''} selecionado${count > 1 ? 's' : ''}`}
          </p>
          <div className="text-2xl font-bold text-gray-800">
            Total: {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </div>
        </div>

        <button
          onClick={handleCheckout}
          disabled={isDisabled}
          className={`w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-white shadow-md transition-all 
            ${isDisabled 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-green-600 hover:bg-green-700 active:scale-95 shadow-green-200'
            }`}
        >
          Finalizar Compra
        </button>
      </div>
    </div>
  );
};

export default CheckoutBar;