'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Calendar } from '@/components/calendar/Calendar';
import { EventList } from '@/components/calendar/EventList';
import { EventModal } from '@/components/calendar/EventModal';
import { LogOut, Calendar as CalendarIcon } from 'lucide-react';

export default function CalendarPage() {
  const { user, logout } = useAuth();
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  const handleEventClick = (eventId: string) => {
    setEditingEventId(eventId);
    setShowEventModal(true);
  };

  const handleCloseModal = () => {
    setShowEventModal(false);
    setEditingEventId(null);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <CalendarIcon className="h-8 w-8 text-blue-600 mr-3" />
                <h1 className="text-xl font-semibold text-gray-900">Calender</h1>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-700 font-medium">
                  Welcome, {user?.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Calendar */}
            <div className="lg:col-span-2">
              <Calendar />
            </div>

            {/* Event List */}
            <div className="lg:col-span-1">
              <EventList onEventClick={handleEventClick} />
            </div>
          </div>
        </main>

        {/* Event Modal */}
        {showEventModal && (
          <EventModal
            selectedDate={null}
            editingEventId={editingEventId}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </ProtectedRoute>
  );
}
