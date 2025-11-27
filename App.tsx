import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import RaffleGrid from './components/RaffleGrid';
import CheckoutBar from './components/CheckoutBar';
import { Ticket } from './types';
import { fetchTickets } from './services/raffleService';

const App: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedNumbers, setSelectedNumbers] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState<boolean>(true);

  // Initial Data Fetch
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchTickets();
        setTickets(data);
      } catch (error) {
        console.error("Failed to fetch raffle data", error);
        // In a real app, handle error UI here
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleToggleTicket = useCallback((number: number) => {
    setSelectedNumbers((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(number)) {
        newSet.delete(number);
      } else {
        newSet.add(number);
      }
      return newSet;
    });
  }, []);

  // Convert Set to Array for the CheckoutBar
  const selectedArray = Array.from(selectedNumbers).sort((a, b) => a - b);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-32">
      <Header />
      
      <main className="flex-grow z-10 -mt-6">
        <div className="bg-white rounded-t-3xl shadow-xl border-t border-gray-100 min-h-[500px]">
             <RaffleGrid 
                tickets={tickets} 
                selectedNumbers={selectedNumbers}
                onToggleTicket={handleToggleTicket}
                isLoading={loading}
            />
        </div>
      </main>

      <CheckoutBar selectedNumbers={selectedArray} />
      
      <div className="text-center text-gray-400 text-xs p-4 mb-20">
         <p>Desenvolvido para Rifa MVP - Integração Google Workspace</p>
      </div>
    </div>
  );
};

export default App;