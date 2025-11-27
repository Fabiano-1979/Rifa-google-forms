import { Ticket, TicketStatus } from '../types';
import { RAFFLE_CONFIG, FORM_MAPPING } from '../constants';

/**
 * Simulates fetching data from the Google Apps Script Web App.
 * In production, this would be a fetch() call to the GAS exec URL.
 */
export const fetchTickets = async (): Promise<Ticket[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const tickets: Ticket[] = [];
  
  for (let i = 1; i <= RAFFLE_CONFIG.totalTickets; i++) {
    let status = TicketStatus.AVAILABLE;
    let buyerName = undefined;

    // Simulate some random state for demonstration
    const rand = Math.random();
    if (rand > 0.95) {
      status = TicketStatus.BLOCKED;
    } else if (rand > 0.85) {
      status = TicketStatus.SOLD;
      buyerName = "Comprador Exemplo";
    }

    tickets.push({
      number: i,
      status: status,
      buyerName: buyerName
    });
  }

  return tickets;
};

/**
 * Generates the Google Form URL with pre-filled data.
 */
export const generateCheckoutUrl = (selectedNumbers: number[], totalValue: number): string => {
  const numbersString = selectedNumbers.join(', ');
  const valueString = totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  
  const params = new URLSearchParams();
  
  // Google Forms uses specific 'entry.ID' parameters for pre-filling
  params.append(FORM_MAPPING.entryFieldNumbers, numbersString);
  params.append(FORM_MAPPING.entryFieldTotal, valueString);

  // Return the full URL. Note: We use string concatenation for the base because 
  // URLSearchParams encodes the '?' which might break the standard Form URL structure 
  // if not handled carefully depending on the provided base. 
  // The safest way is to check if base has query params already.
  
  const separator = FORM_MAPPING.formBaseUrl.includes('?') ? '&' : '?';
  return `${FORM_MAPPING.formBaseUrl}${separator}${params.toString()}`;
};