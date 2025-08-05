import React, { useState } from 'react';
import { Search, Filter, Grid, List, TrendingUp } from 'lucide-react';
import EventCard from './EventCard';
import { mockEvents } from '../data/mockData';
import { Event } from '../types';

const EventsView: React.FC = () => {
  const [events] = useState<Event[]>(mockEvents);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Technology', 'Music', 'Art', 'Gaming'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleMintTicket = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (event) {
      alert(`Minting NFT ticket for ${event.title}!\n\nThis would normally:\n1. Call smart contract mint function\n2. Transfer ${event.price} ETH\n3. Generate unique NFT with event metadata\n4. Add ticket to your wallet`);
    }
  };

  const featuredEvents = events.slice(0, 3);
  const totalEvents = events.length;
  const soldOutEvents = events.filter(e => e.soldTickets >= e.totalTickets).length;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Discover Amazing Events
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Mint NFT tickets for exclusive events. Own, trade, and resell with blockchain security.
        </p>
        
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-md mx-auto">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{totalEvents}</p>
            <p className="text-sm text-gray-600">Live Events</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {events.reduce((sum, e) => sum + e.soldTickets, 0)}
            </p>
            <p className="text-sm text-gray-600">Tickets Sold</p>
          </div>
          <div className="text-center col-span-2 sm:col-span-1">
            <p className="text-2xl font-bold text-purple-600">{totalEvents - soldOutEvents}</p>
            <p className="text-sm text-gray-600">Available</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input min-w-[120px]"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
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
      </div>

      {/* Featured Events */}
      {searchTerm === '' && selectedCategory === 'All' && (
        <div>
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="w-5 h-5 text-orange-500" />
            <h2 className="text-xl font-bold text-gray-900">Featured Events</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredEvents.map(event => (
              <EventCard
                key={event.id}
                event={event}
                onMintTicket={handleMintTicket}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Events */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {searchTerm || selectedCategory !== 'All' ? 'Search Results' : 'All Events'}
          </h2>
          <p className="text-sm text-gray-600">
            {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {filteredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              onMintTicket={handleMintTicket}
            />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="card p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No events found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search terms or filters</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsView;
