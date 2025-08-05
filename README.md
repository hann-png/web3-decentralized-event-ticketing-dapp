# TicketChain - Web3 Event Ticketing dApp

A modern, minimal decentralized event ticketing platform built with React, TypeScript, and Tailwind CSS. Features NFT-based tickets with anti-scalping mechanisms and AI assistance.

## Features

### 🎫 NFT Ticketing
- Mint unique NFT tickets for events
- Blockchain-based ownership verification
- Anti-scalping price caps (max 1.5x original price)
- Secure transfer and resale functionality

### 🎨 Modern UI/UX
- Clean, minimal design with mobile-first approach
- Responsive layout for all device sizes
- Smooth animations and transitions
- Professional typography with Inter font

### 🔗 Web3 Integration
- MetaMask wallet connection
- Real-time balance display
- Smart contract interactions (simulated)
- Ethereum blockchain compatibility

### 🤖 AI Assistant
- Interactive chat support
- NFT ticketing guidance
- Event recommendations
- 24/7 availability

### 📱 Mobile Responsive
- Collapsible navigation menu
- Touch-friendly interactions
- Optimized for mobile, tablet, and desktop
- Grid/list view toggles

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Web3**: Ethers.js, Wagmi, RainbowKit (ready for integration)
- **Styling**: Tailwind CSS with custom components

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- MetaMask browser extension (for Web3 features)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd web3-event-ticketing-dapp
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation and wallet connection
│   ├── EventCard.tsx   # Individual event display
│   ├── EventsView.tsx  # Events listing page
│   ├── TicketCard.tsx  # NFT ticket display
│   ├── TicketsView.tsx # User's ticket dashboard
│   └── AIAssistant.tsx # AI chat interface
├── data/               # Mock data and types
│   └── mockData.ts     # Sample events and tickets
├── hooks/              # Custom React hooks
│   └── useWallet.ts    # Wallet connection logic
├── types/              # TypeScript type definitions
│   └── index.ts        # Event and Ticket interfaces
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

## Features Overview

### Event Discovery
- Browse events by category (Technology, Music, Art, Gaming)
- Search functionality with real-time filtering
- Featured events section
- Availability indicators and progress bars

### NFT Ticket Management
- View owned tickets with portfolio statistics
- Filter tickets by status (upcoming, past, for sale)
- Resell tickets with price cap enforcement
- Transfer tickets to other wallets
- Visual ticket status indicators

### AI Assistant
- Interactive chat interface
- Smart responses about NFT ticketing
- Event recommendations
- 24/7 support simulation

## Smart Contract Features (Simulated)

- **ERC-721 NFT Standard**: Each ticket is a unique NFT
- **Price Cap Enforcement**: Maximum resale price of 1.5x original
- **Ownership Verification**: Blockchain-based ticket authenticity
- **Transfer Functionality**: Secure ticket transfers between wallets

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Customization

The app uses Tailwind CSS for styling with custom components defined in `src/index.css`. Key design tokens:

- **Colors**: Blue primary (#2563eb), Gray neutrals
- **Typography**: Inter font family
- **Spacing**: 8pt grid system
- **Components**: Card, button, and input utilities

## Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting platform of choice.

## Future Enhancements

- [ ] Real smart contract integration
- [ ] IPFS metadata storage
- [ ] Multi-chain support
- [ ] Advanced analytics dashboard
- [ ] Social features and event reviews
- [ ] Mobile app development

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with ChatAndBuild conversation-driven development
- Stock images from Pexels
- Icons from Lucide React
- Inspired by modern Web3 dApp design patterns
