import React, { useState } from 'react';
import Header from './components/Header';
import EventsView from './components/EventsView';
import TicketsView from './components/TicketsView';
import AIAssistant from './components/AIAssistant';

function App() {
  const [currentView, setCurrentView] = useState('events');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'events':
        return <EventsView />;
      case 'tickets':
        return <TicketsView />;
      case 'ai-assistant':
        return <AIAssistant />;
      default:
        return <EventsView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;
