import React from 'react';
import { Calendar, MapPin, Share2, DollarSign, QrCode, MoreVertical } from 'lucide-react';
import { Ticket } from '../types';

interface TicketCardProps {
  ticket: Ticket;
  onResell: (ticketId: string) => void;
  onTransfer: (ticketId: string) => void;
}

const TicketCard: React.FC<TicketCardProps> = ({ ticket, onResell, onTransfer }) => {
  const isPastEvent = new Date(ticket.event.date) < new Date();
  const profitLoss = ticket.salePrice ? ticket.salePrice - ticket.purchasePrice : 0;

  return (
    <div className="card overflow-hidden">
      <div className="relative">
        <img
          src={ticket.event.image}
          alt={ticket.event.title}
          className="w-full h-32 sm:h-40 object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            isPastEvent 
              ? 'bg-gray-500 text-white' 
              : 'bg-green-500 text-white'
          }`}>
            {isPastEvent ? 'Past Event' : 'Upcoming'}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <button className="p-1.5 bg-white/90 backdrop-blur-sm rounded-full text-gray-700 hover:bg-white">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
        {ticket.isForSale && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              For Sale
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{ticket.event.title}</h3>
        <p className="text-sm text-gray-600 mb-3">NFT ID: #{ticket.tokenId}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm">{new Date(ticket.event.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm truncate">{ticket.event.location}</span>
          </div>
        </div>

        {/* Price Information */}
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Purchase Price</span>
            <span className="font-medium">{ticket.purchasePrice} ETH</span>
          </div>
          {ticket.isForSale && ticket.salePrice && (
            <>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Sale Price</span>
                <span className="font-medium">{ticket.salePrice} ETH</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Potential Profit</span>
                <span className={`font-medium ${profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {profitLoss >= 0 ? '+' : ''}{profitLoss.toFixed(3)} ETH
                </span>
              </div>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          {!isPastEvent && (
            <>
              <button
                onClick={() => onResell(ticket.id)}
                className="btn-outline flex items-center justify-center space-x-1 text-sm"
              >
                <DollarSign className="w-4 h-4" />
                <span>{ticket.isForSale ? 'Update Price' : 'Resell'}</span>
              </button>
              <button
                onClick={() => onTransfer(ticket.id)}
                className="btn-outline flex items-center justify-center space-x-1 text-sm"
              >
                <Share2 className="w-4 h-4" />
                <span>Transfer</span>
              </button>
            </>
          )}
          {isPastEvent && (
            <button className="btn-secondary flex items-center justify-center space-x-1 text-sm col-span-2">
              <QrCode className="w-4 h-4" />
              <span>View Ticket</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
