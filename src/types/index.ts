export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  price: number;
  maxPrice: number;
  totalTickets: number;
  soldTickets: number;
  image: string;
}

export interface Ticket {
  id: string;
  tokenId: string;
  event: Event;
  purchasePrice: number;
  purchaseDate: string;
  isForSale: boolean;
  salePrice?: number;
}
