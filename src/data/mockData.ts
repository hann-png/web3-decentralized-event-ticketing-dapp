import { Event, Ticket } from '../types';

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Web3 Developer Conference 2024',
    description: 'Join leading blockchain developers and innovators for a day of cutting-edge presentations, workshops, and networking opportunities.',
    date: '2024-03-15T10:00:00Z',
    location: 'San Francisco Convention Center',
    category: 'Technology',
    price: 0.15,
    maxPrice: 0.225,
    totalTickets: 500,
    soldTickets: 387,
    image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '2',
    title: 'Electronic Music Festival',
    description: 'Experience the best electronic music artists from around the world in this immersive festival experience.',
    date: '2024-04-20T18:00:00Z',
    location: 'Miami Beach',
    category: 'Music',
    price: 0.25,
    maxPrice: 0.375,
    totalTickets: 1000,
    soldTickets: 756,
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    title: 'Digital Art Exhibition',
    description: 'Explore the intersection of technology and creativity in this groundbreaking digital art showcase.',
    date: '2024-03-25T14:00:00Z',
    location: 'New York Museum of Modern Art',
    category: 'Art',
    price: 0.08,
    maxPrice: 0.12,
    totalTickets: 200,
    soldTickets: 45,
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '4',
    title: 'Gaming Championship Finals',
    description: 'Watch the world\'s best gamers compete for the ultimate prize in this thrilling esports tournament.',
    date: '2024-05-10T16:00:00Z',
    location: 'Los Angeles Arena',
    category: 'Gaming',
    price: 0.12,
    maxPrice: 0.18,
    totalTickets: 800,
    soldTickets: 623,
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5',
    title: 'Blockchain Summit 2024',
    description: 'Learn about the latest developments in blockchain technology from industry experts and thought leaders.',
    date: '2024-04-05T09:00:00Z',
    location: 'Austin Convention Center',
    category: 'Technology',
    price: 0.18,
    maxPrice: 0.27,
    totalTickets: 600,
    soldTickets: 234,
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '6',
    title: 'Jazz Night Under the Stars',
    description: 'An intimate evening of smooth jazz performances in a beautiful outdoor setting.',
    date: '2024-03-30T19:30:00Z',
    location: 'Central Park Amphitheater',
    category: 'Music',
    price: 0.06,
    maxPrice: 0.09,
    totalTickets: 300,
    soldTickets: 289,
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const mockTickets: Ticket[] = [
  {
    id: 't1',
    tokenId: '1001',
    event: mockEvents[0],
    purchasePrice: 0.15,
    purchaseDate: '2024-02-01T10:00:00Z',
    isForSale: true,
    salePrice: 0.20
  },
  {
    id: 't2',
    tokenId: '1002',
    event: mockEvents[1],
    purchasePrice: 0.25,
    purchaseDate: '2024-02-15T14:30:00Z',
    isForSale: false
  },
  {
    id: 't3',
    tokenId: '1003',
    event: mockEvents[2],
    purchasePrice: 0.08,
    purchaseDate: '2024-01-20T09:15:00Z',
    isForSale: true,
    salePrice: 0.11
  },
  {
    id: 't4',
    tokenId: '1004',
    event: {
      ...mockEvents[3],
      date: '2024-01-15T16:00:00Z' // Past event
    },
    purchasePrice: 0.12,
    purchaseDate: '2024-01-01T12:00:00Z',
    isForSale: false
  }
];
