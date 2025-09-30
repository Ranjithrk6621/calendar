'use client';

import React from 'react';
import { format, parseISO } from 'date-fns';
import { useEvents } from '@/contexts/EventContext';
import { Event } from '@/types/event';

interface EventListProps {
  onEventClick: (eventId: string) => void;
}

export const EventList: React.FC<EventListProps> = ({ onEventClick }) => {
  const { events } = useEvents();

  // Sort events by date and time
  const sortedEvents = [...events].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.startTime.localeCompare(b.startTime);
  });

  // Group events by date
  const eventsByDate = sortedEvents.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {} as Record<string, Event[]>);

  const formatEventTime = (startTime: string, endTime: string) => {
    const start = parseISO(`2000-01-01T${startTime}`);
    const end = parseISO(`2000-01-01T${endTime}`);
    return `${format(start, 'h:mm a')} - ${format(end, 'h:mm a')}`;
  };

  if (sortedEvents.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
        <div className="text-center py-8">
          <div className="text-gray-400 mb-2">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-500">No events scheduled</p>
          <p className="text-sm text-gray-400">Click on a date to create your first event</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
      <div className="space-y-4">
        {Object.entries(eventsByDate).map(([date, dateEvents]) => (
          <div key={date}>
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              {format(parseISO(date), 'EEEE, MMMM d, yyyy')}
            </h4>
            <div className="space-y-2">
              {dateEvents.map((event) => (
                <div
                  key={event.id}
                  onClick={() => onEventClick(event.id)}
                  className="p-3 rounded-lg border cursor-pointer hover:shadow-md transition-shadow"
                  style={{ borderLeftColor: event.color, borderLeftWidth: '4px' }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900">{event.title}</h5>
                      {event.description && (
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                          {event.description}
                        </p>
                      )}
                      <p className="text-xs text-gray-600 mt-1 font-medium">
                        {formatEventTime(event.startTime, event.endTime)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
