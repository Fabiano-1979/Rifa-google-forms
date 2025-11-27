import React from 'react';
import { Ticket, TicketStatus } from '../types';

interface TicketNodeProps {
  ticket: Ticket;
  isSelected: boolean;
  onToggle: (number: number) => void;
}

const TicketNode: React.FC<TicketNodeProps> = ({ ticket, isSelected, onToggle }) => {
  const { number, status, buyerName } = ticket;

  // Determine styles based on status
  let baseClasses = "relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-lg text-sm font-bold shadow-sm transition-all duration-200 select-none";
  let statusClasses = "";
  let disabled = false;

  if (status === TicketStatus.SOLD) {
    statusClasses = "bg-red-100 text-red-800 border-2 border-red-200 cursor-not-allowed opacity-80";
    disabled = true;
  } else if (status === TicketStatus.BLOCKED) {
    statusClasses = "bg-gray-200 text-gray-500 border-2 border-gray-300 cursor-not-allowed";
    disabled = true;
  } else if (isSelected) {
    statusClasses = "bg-blue-600 text-white border-2 border-blue-700 shadow-md scale-105 transform cursor-pointer ring-2 ring-blue-300 ring-offset-1";
  } else {
    // AVAILABLE
    statusClasses = "bg-white text-gray-700 border-2 border-emerald-400 hover:border-emerald-600 hover:bg-emerald-50 cursor-pointer";
  }

  return (
    <div className="relative group">
      <button
        onClick={() => !disabled && onToggle(number)}
        disabled={disabled}
        className={`${baseClasses} ${statusClasses}`}
        aria-label={`Número ${number} - ${status === TicketStatus.AVAILABLE ? 'Disponível' : status}`}
      >
        {number}
      </button>

      {/* Tooltip for Sold Items */}
      {status === TicketStatus.SOLD && buyerName && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-max max-w-[150px] px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
          {buyerName}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
        </div>
      )}
    </div>
  );
};

export default React.memo(TicketNode);