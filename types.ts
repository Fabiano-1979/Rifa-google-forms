export enum TicketStatus {
  AVAILABLE = 'AVAILABLE',
  SELECTED = 'SELECTED',
  SOLD = 'SOLD',
  BLOCKED = 'BLOCKED'
}

export interface Ticket {
  number: number;
  status: TicketStatus;
  buyerName?: string; // Only present if SOLD
}

export interface RaffleConfig {
  ticketPrice: number;
  totalTickets: number;
  raffleTitle: string;
}

export interface FormFieldMapping {
  formBaseUrl: string;
  entryFieldNumbers: string; // The entry ID for the "Selected Numbers" field
  entryFieldTotal: string;   // The entry ID for the "Total Value" field
}