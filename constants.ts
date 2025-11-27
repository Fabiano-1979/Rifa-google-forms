import { FormFieldMapping, RaffleConfig } from './types';

export const RAFFLE_CONFIG: RaffleConfig = {
  ticketPrice: 10.00,
  totalTickets: 200,
  raffleTitle: "Rifa Beneficente 2024"
};

// IMPORTANT: These IDs must be replaced with the actual Entry IDs from your Google Form.
// See INSTRUCTIONS_AND_ARCHITECTURE.md for how to get them.
export const FORM_MAPPING: FormFieldMapping = {
  // Example URL - Replace with your actual Google Form "Get pre-filled link" URL base
  formBaseUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfDummyFormID/viewform",
  entryFieldNumbers: "entry.123456789", // Field for "Números Escolhidos"
  entryFieldTotal: "entry.987654321"    // Field for "Valor Total"
};