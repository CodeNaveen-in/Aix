import React, { useState } from 'react';
import Header from './components/Header';
import EventList from './components/EventList';
import RegistrationModal from './components/RegistrationModal';
import Footer from './components/Footer';
import type { Event } from './types';
import { SearchIcon } from './components/IconComponents';
import Marquee from './components/Marquee';
import WalletConnector from './components/WalletConnector';

const mockEvents: Event[] = [
  {
    id: 1,
    title: 'Future of Frontend Development',
    description: 'An immersive conference exploring the latest trends and technologies in frontend development, from AI-powered tools to next-gen frameworks.',
    date: 'October 26, 2024',
    location: 'Virtual Conference',
    imageUrl: 'https://picsum.photos/seed/techconf/600/400',
    category: 'Technology'
  },
  {
    id: 2,
    title: 'Global Innovators Summit',
    description: 'Join visionaries and thought leaders from around the world to discuss disruptive innovations shaping our future.',
    date: 'November 15, 2024',
    location: 'Metropolis Convention Center',
    imageUrl: 'https://picsum.photos/seed/innovate/600/400',
    category: 'Business'
  },
  {
    id: 3,
    title: 'Digital Art & Design Festival',
    description: 'A celebration of digital creativity, featuring workshops, artist talks, and interactive installations. Perfect for artists and designers.',
    date: 'September 5-7, 2024',
    location: 'The Modern Art Institute',
    imageUrl: 'https://picsum.photos/seed/artfest/600/400',
    category: 'Arts'
  },
  {
    id: 4,
    title: 'Eco-Warriors Hackathon',
    description: 'A 48-hour competitive event where developers and designers build solutions to pressing environmental challenges.',
    date: 'November 2-3, 2024',
    location: 'Green Tech Park',
    imageUrl: 'https://picsum.photos/seed/ecohack/600/400',
    category: 'Technology'
  },
  {
    id: 5,
    title: 'Startup Pitch Night',
    description: 'Witness the next generation of entrepreneurs pitch their game-changing ideas to a panel of venture capitalists.',
    date: 'September 20, 2024',
    location: 'Silicon Hub Auditorium',
    imageUrl: 'https://picsum.photos/seed/pitchnight/600/400',
    category: 'Business'
  },
  {
    id: 6,
    title: 'Indie Music Showcase',
    description: 'Discover your new favorite bands at this showcase of rising talent in the indie music scene. Live performances all night.',
    date: 'October 12, 2024',
    location: 'The Underground Venue',
    imageUrl: 'https://picsum.photos/seed/musicfest/600/400',
    category: 'Music'
  },
  {
    id: 7,
    title: 'Mindful Living Expo',
    description: 'A weekend dedicated to wellness, with yoga sessions, meditation workshops, and talks on mental health.',
    date: 'October 5-6, 2024',
    location: 'Serenity Wellness Center',
    imageUrl: 'https://picsum.photos/seed/wellness/600/400',
    category: 'Wellness'
  },
  {
    id: 8,
    title: 'Gourmet Food Fair',
    description: 'Taste the world! A festival for food lovers featuring top chefs, artisanal producers, and street food vendors.',
    date: 'September 14, 2024',
    location: 'City Market Plaza',
    imageUrl: 'https://picsum.photos/seed/foodfair/600/400',
    category: 'Food'
  },
  {
    id: 9,
    title: 'AI & Robotics Conference',
    description: 'Explore the cutting edge of artificial intelligence and robotics with leading researchers and industry pioneers.',
    date: 'November 18-19, 2024',
    location: 'FutureTech Campus',
    imageUrl: 'https://picsum.photos/seed/ai-robotics/600/400',
    category: 'Technology'
  }
];

const App: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const handleRegisterClick = (event: Event) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      <Header />
      <main>
        {/* Hero Section */}
        <div className="bg-yellow-400 text-black">
          <div className="container mx-auto px-4 py-24 md:py-32 flex flex-col items-center justify-center text-center">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none tracking-tighter">
              DISCOVER & BOOK<br/>YOUR NEXT EVENT.
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl text-black/80">
              The ultimate platform for inspiring conferences, workshops, and summits. Find your next experience today.
            </p>
            <div className="relative mt-8 w-full max-w-2xl">
              <input 
                type="text" 
                placeholder="Search for an event..." 
                className="w-full text-black placeholder-gray-600 bg-white border-2 border-black rounded-full py-4 pl-6 pr-16 focus:outline-none focus:ring-2 focus:ring-black text-lg"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white rounded-full p-3 hover:bg-gray-800 transition-colors">
                <SearchIcon className="w-6 h-6"/>
              </button>
            </div>
          </div>
        </div>

        {/* Events Section */}
        <div className="container mx-auto px-4 py-16">
          <Marquee />
          <h2 className="font-display text-5xl md:text-6xl text-center text-white mb-12">Upcoming Events</h2>
          <EventList events={mockEvents} onRegister={handleRegisterClick} />
        </div>
      </main>
      {selectedEvent && (
        <RegistrationModal 
          event={selectedEvent} 
          onClose={handleCloseModal} 
        />
      )}
      <Footer />
    </div>
  );
};

export default App;