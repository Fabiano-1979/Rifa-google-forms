import React from 'react';
import { Ticket } from '../types';
import TicketNode from './TicketNode';

interface RaffleGridProps {
  tickets: Ticket[];
  selectedNumbers: Set<number>;
  onToggleTicket: (number: number) => void;
  isLoading: boolean;
}

const RaffleGrid: React.FC<RaffleGridProps> = ({ tickets, selectedNumbers, onToggleTicket, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-gray-500">Carregando rifa...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3 sm:gap-4 justify-items-center">
        {tickets.map((ticket) => (
          <TicketNode
            key={ticket.number}
            ticket={ticket}
            isSelected={selectedNumbers.has(ticket.number)}
            onToggle={onToggleTicket}
          />
        ))}
      </div>
    </div>
  );
};

export default RaffleGrid;