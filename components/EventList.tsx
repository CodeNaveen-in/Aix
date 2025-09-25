
import React from 'react';
import type { Event } from '../types';
import EventCard from './EventCard';

interface EventListProps {
  events: Event[];
  onRegister: (event: Event) => void;
}

const EventList: React.FC<EventListProps> = ({ events, onRegister }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {events.map((event) => (
        <EventCard key={event.id} event={event} onRegister={onRegister} />
      ))}
    </div>
  );
};

export default EventList;
   