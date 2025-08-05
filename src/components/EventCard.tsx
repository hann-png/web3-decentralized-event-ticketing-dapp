import React from 'react';
import { Calendar, MapPin, Users, Coins, Clock } from 'lucide-react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
  onMintTicket: (eventId: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onMintTicket }) => {
  const soldPercentage = (event.soldTickets / event.totalTickets) * 100;
  const isAlmostSoldOut = soldPercentage >= 80;
  const isSoldOut = event.soldTickets >= event.totalTickets;

  return (
    <div className="card overflow-hidden group hover:scale-[1.02] transition-transform duration-200">
      <div className="relative">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 sm:h-56 object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-700">
            {event.category}
          </span>
        </div>
        {isAlmostSoldOut && !isSoldOut && (
          <div className="absolute top-3 right-3">
            <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              Almost Sold Out
            </span>
          </div>
        )}
        {isSoldOut && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">
              SOLD OUT
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {event.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm">{new Date(event.date).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm">{new Date(event.date).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit'
            })}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm truncate">{event.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Users className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm">{event.soldTickets}/{event.totalTickets} tickets sold</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Availability</span>
            <span>{(100 - soldPercentage).toFixed(0)}% remaining</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                isAlmostSoldOut ? 'bg-orange-500' : 'bg-blue-500'
              }`}
              style={{ width: `${soldPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Coins className="w-5 h-5 text-yellow-500" />
            <div>
              <p className="font-bold text-lg text-gray-900">{event.price} ETH</p>
              <p className="text-xs text-gray-500">Max resale: {event.maxPrice} ETH</p>
            </div>
          </div>
          
          <button
            onClick={() => onMintTicket(event.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              isSoldOut
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'btn-primary hover:shadow-lg'
            }`}
            disabled={isSoldOut}
          >
            {isSoldOut ? 'Sold Out' : 'Mint Ticket'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
