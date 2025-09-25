import React from 'react';
import type { Event } from '../types';
import { CalendarIcon, LocationMarkerIcon } from './IconComponents';

interface EventCardProps {
  event: Event;
  onRegister: (event: Event) => void;
}

const CategoryBadge: React.FC<{ category: string }> = ({ category }) => {
  return (
    <span className="absolute top-4 right-4 bg-black text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
      {category}
    </span>
  );
};

const EventCard: React.FC<EventCardProps> = ({ event, onRegister }) => {
  return (
    <div className="bg-white text-black rounded-2xl overflow-hidden border-2 border-black shadow-lg hover:shadow-yellow-400/40 transition-shadow duration-300 ease-in-out transform hover:-translate-y-1 group">
       <div className="relative">
        <img className="w-full h-56 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src={event.imageUrl} alt={event.title} />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"></div>
        <CategoryBadge category={event.category} />
      </div>
      <div className="p-6 flex flex-col h-[280px]">
        <h3 className="text-2xl font-display text-black mb-2">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{event.description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-800">
            <CalendarIcon className="w-5 h-5 mr-2 text-black" />
            <span className="font-bold">{event.date}</span>
          </div>
          <div className="flex items-center text-gray-800">
            <LocationMarkerIcon className="w-5 h-5 mr-2 text-black" />
            <span className="font-bold">{event.location}</span>
          </div>
        </div>

        <button
          onClick={() => onRegister(event)}
          className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-display text-lg py-3 px-4 rounded-lg hover:from-yellow-500 hover:to-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-amber-500 transition-all duration-300 transform hover:scale-105"
        >
          REGISTER
        </button>
      </div>
    </div>
  );
};

export default EventCard;