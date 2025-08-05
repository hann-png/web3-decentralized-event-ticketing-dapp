import { useState, useEffect } from 'react';

interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string;
}

export const useWallet = () => {
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: '0.00'
  });

  const connectWallet = async () => {
    try {
      // Simulate wallet connection
      const mockAddress = '0x742d35Cc6634C0532925a3b8D0C9e3e0C8b0e4c2';
      const mockBalance = '2.45';
      
      setWallet({
        isConnected: true,
        address: mockAddress,
        balance: mockBalance
      });
      
      // Store in localStorage for persistence
      localStorage.setItem('wallet', JSON.stringify({
        isConnected: true,
        address: mockAddress,
        balance: mockBalance
      }));
      
      alert('Wallet connected successfully!\n\nIn a real app, this would:\n1. Connect to MetaMask\n2. Request account access\n3. Fetch real balance');
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Failed to connect wallet. Please try again.');
    }
  };

  const disconnectWallet = () => {
    setWallet({
      isConnected: false,
      address: null,
      balance: '0.00'
    });
    
    localStorage.removeItem('wallet');
    alert('Wallet disconnected');
  };

  // Load wallet state from localStorage on mount
  useEffect(() => {
    const savedWallet = localStorage.getItem('wallet');
    if (savedWallet) {
      try {
        const parsedWallet = JSON.parse(savedWallet);
        setWallet(parsedWallet);
      } catch (error) {
        console.error('Failed to parse saved wallet state:', error);
      }
    }
  }, []);

  return {
    wallet,
    connectWallet,
    disconnectWallet
  };
};
