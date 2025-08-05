import React, { useState } from 'react';
import { Ticket as TicketIcon, TrendingUp, Wallet, Filter, Grid, List } from 'lucide-react';
import TicketCard from './TicketCard';
import { mockTickets } from '../data/mockData';
import { Ticket } from '../types';

const TicketsView: React.FC = () => {
  const [tickets] = useState<Ticket[]>(mockTickets);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past' | 'for-sale'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredTickets = tickets.filter(ticket => {
    const isPastEvent = new Date(ticket.event.date) < new Date();
    
    switch (filter) {
      case 'upcoming':
        return !isPastEvent;
      case 'past':
        return isPastEvent;
      case 'for-sale':
        return ticket.isForSale;
      default:
        return true;
    }
  });

  const totalValue = tickets.reduce((sum, ticket) => sum + ticket.purchasePrice, 0);
  const forSaleCount = tickets.filter(ticket => ticket.isForSale).length;
  const upcomingCount = tickets.filter(ticket => new Date(ticket.event.date) >= new Date()).length;

  const handleResell = (ticketId: string) => {
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      const maxPrice = ticket.event.maxPrice;
      const currentPrice = ticket.salePrice || ticket.purchasePrice * 1.2;
      
      const newPrice = prompt(
        `Set resale price for ${ticket.event.title}\n\nOriginal price: ${ticket.purchasePrice} ETH\nMax allowed: ${maxPrice} ETH\nCurrent price: ${currentPrice} ETH`,
        currentPrice.toString()
      );
      
      if (newPrice && parseFloat(newPrice) <= maxPrice) {
        alert(`Ticket listed for ${newPrice} ETH!\n\nThis would normally:\n1. Update smart contract\n2. Set new sale price\n3. Enable marketplace visibility`);
      } else if (newPrice) {
        alert(`Price too high! Maximum allowed is ${maxPrice} ETH (1.5x original price)`);
      }
    }
  };

  const handleTransfer = (ticketId: string) => {
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      const address = prompt(
        `Transfer ${ticket.event.title} ticket to:\n\nEnter recipient wallet address:`
      );
      
      if (address && address.startsWith('0x') && address.length === 42) {
        alert(`Transferring ticket to ${address}!\n\nThis would normally:\n1. Call smart contract transfer function\n2. Update NFT ownership\n3. Remove ticket from your wallet`);
      } else if (address) {
        alert('Invalid wallet address. Please enter a valid Ethereum address.');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">My NFT Tickets</h1>
        <p className="text-gray-600">Manage your event tickets and resale listings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TicketIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Tickets</p>
              <p className="text-xl font-bold text-gray-900">{tickets.length}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Wallet className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Portfolio Value</p>
              <p className="text-xl font-bold text-gray-900">{totalValue.toFixed(2)} ETH</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">For Sale</p>
              <p className="text-xl font-bold text-gray-900">{forSaleCount}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TicketIcon className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Upcoming</p>
              <p className="text-xl font-bold text-gray-900">{upcomingCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and View Toggle */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="input min-w-[140px]"
            >
              <option value="all">All Tickets</option>
              <option value="upcoming">Upcoming</option>
              <option value="past">Past Events</option>
              <option value="for-sale">For Sale</option>
            </select>
          </div>

          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tickets Grid */}
      {filteredTickets.length > 0 ? (
        <div className={`grid gap-4 sm:gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1 sm:grid-cols-2'
        }`}>
          {filteredTickets.map(ticket => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onResell={handleResell}
              onTransfer={handleTransfer}
            />
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <div className="text-gray-400 mb-4">
            <TicketIcon className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            {filter === 'all' ? 'No tickets yet' : `No ${filter.replace('-', ' ')} tickets`}
          </h3>
          <p className="text-gray-500 mb-6">
            {filter === 'all' 
              ? 'Start by minting your first NFT ticket from our events'
              : 'Try changing the filter to see other tickets'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {filter !== 'all' && (
              <button
                onClick={() => setFilter('all')}
                className="btn-outline"
              >
                Show All Tickets
              </button>
            )}
            <button className="btn-primary">
              Browse Events
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketsView;
