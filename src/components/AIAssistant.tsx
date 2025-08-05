import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, MessageCircle } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Ticket Assistant. I can help you find events, understand NFT ticketing, check resale values, and answer questions about blockchain ticketing. What would you like to know?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputText),
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('nft') || lowerInput.includes('blockchain')) {
      return "NFT tickets are unique digital tokens on the blockchain that represent ownership of event tickets. They can't be duplicated, provide proof of authenticity, and can be resold with built-in price caps to prevent scalping.";
    }
    
    if (lowerInput.includes('resell') || lowerInput.includes('price')) {
      return "You can resell your NFT tickets on our marketplace! The smart contract enforces a maximum resale price of 1.5x the original price to prevent scalping. This protects fans while allowing fair market pricing.";
    }
    
    if (lowerInput.includes('transfer') || lowerInput.includes('send')) {
      return "To transfer a ticket, go to 'My Tickets', select the ticket you want to transfer, and click 'Transfer'. You'll need the recipient's wallet address. The transfer is instant and recorded on the blockchain.";
    }
    
    if (lowerInput.includes('event') || lowerInput.includes('find')) {
      return "Browse our Events page to discover amazing events! You can filter by category (Technology, Music, Art, Gaming) and search by keywords. Each event shows availability, pricing, and venue details.";
    }
    
    if (lowerInput.includes('wallet') || lowerInput.includes('connect')) {
      return "Connect your MetaMask or compatible Web3 wallet to mint tickets, view your collection, and participate in the marketplace. Make sure you have enough ETH for ticket purchases and gas fees.";
    }
    
    return "I can help you with NFT ticketing, finding events, reselling tickets, wallet connections, and blockchain questions. What specific topic would you like to explore?";
  };

  const quickQuestions = [
    "How do NFT tickets work?",
    "Can I resell my tickets?",
    "How to transfer tickets?",
    "What events are available?"
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">AI Ticket Assistant</h1>
        </div>
        <p className="text-gray-600">Get help with NFT ticketing, events, and blockchain questions</p>
      </div>

      {/* Chat Container */}
      <div className="card">
        {/* Messages */}
        <div className="h-96 sm:h-[500px] overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`p-2 rounded-full flex-shrink-0 ${
                message.sender === 'user' 
                  ? 'bg-blue-100' 
                  : 'bg-gradient-to-r from-purple-100 to-pink-100'
              }`}>
                {message.sender === 'user' ? (
                  <User className="w-5 h-5 text-blue-600" />
                ) : (
                  <Bot className="w-5 h-5 text-purple-600" />
                )}
              </div>
              <div className={`max-w-xs sm:max-w-md lg:max-w-lg ${
                message.sender === 'user' ? 'text-right' : ''
              }`}>
                <div className={`p-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm">{message.text}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100">
                <Bot className="w-5 h-5 text-purple-600" />
              </div>
              <div className="bg-gray-100 p-3 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="px-4 pb-4">
            <p className="text-sm text-gray-600 mb-3">Quick questions to get started:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(question)}
                  className="text-left p-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about NFT ticketing..."
              className="input flex-1"
              disabled={isTyping}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="btn-primary px-4 py-2 flex items-center space-x-2"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <MessageCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-900 mb-1">Smart Assistance</h3>
          <p className="text-sm text-gray-600">Get instant answers about NFT ticketing and events</p>
        </div>
        <div className="card p-4 text-center">
          <Bot className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-900 mb-1">24/7 Support</h3>
          <p className="text-sm text-gray-600">Available anytime to help with your questions</p>
        </div>
        <div className="card p-4 text-center">
          <Sparkles className="w-8 h-8 text-pink-600 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-900 mb-1">Personalized</h3>
          <p className="text-sm text-gray-600">Tailored responses based on your needs</p>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
