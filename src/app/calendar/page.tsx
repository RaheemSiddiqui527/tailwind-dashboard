'use client';
import React, { useState } from 'react';
import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight, Clock, MapPin, Users } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  type: 'meeting' | 'task' | 'reminder' | 'event';
  location?: string;
  attendees?: number;
  color: string;
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');

  const [events] = useState<Event[]>([
    {
      id: '1',
      title: 'Team Standup',
      date: '2024-01-22',
      time: '09:00',
      duration: '30 min',
      type: 'meeting',
      location: 'Conference Room A',
      attendees: 8,
      color: 'bg-blue-500'
    },
    {
      id: '2',
      title: 'Project Review',
      date: '2024-01-22',
      time: '14:00',
      duration: '1 hour',
      type: 'meeting',
      location: 'Virtual',
      attendees: 5,
      color: 'bg-green-500'
    },
    {
      id: '3',
      title: 'Client Presentation',
      date: '2024-01-23',
      time: '10:00',
      duration: '2 hours',
      type: 'meeting',
      location: 'Client Office',
      attendees: 12,
      color: 'bg-purple-500'
    },
    {
      id: '4',
      title: 'Code Review',
      date: '2024-01-24',
      time: '11:00',
      duration: '45 min',
      type: 'task',
      color: 'bg-orange-500'
    },
    {
      id: '5',
      title: 'Quarterly Planning',
      date: '2024-01-25',
      time: '13:00',
      duration: '3 hours',
      type: 'meeting',
      location: 'Main Conference Room',
      attendees: 15,
      color: 'bg-red-500'
    }
  ]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const days = getDaysInMonth(currentDate);
  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Calendar</h1>
              <p className="text-gray-600">Manage your schedule and events</p>
            </div>
            <button className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200">
              <Plus size={16} />
              <span>New Event</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Events</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{events.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-2xl">
                <CalendarIcon size={24} className="text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Today</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {getEventsForDate(new Date()).length}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-2xl">
                <Clock size={24} className="text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Meetings</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {events.filter(e => e.type === 'meeting').length}
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-2xl">
                <Users size={24} className="text-purple-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">This Week</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {events.filter(e => {
                    const eventDate = new Date(e.date);
                    const today = new Date();
                    const weekStart = new Date(today.setDate(today.getDate() - today.getDay()));
                    const weekEnd = new Date(today.setDate(today.getDate() - today.getDay() + 6));
                    return eventDate >= weekStart && eventDate <= weekEnd;
                  }).length}
                </p>
              </div>
              <div className="p-3 bg-orange-100 rounded-2xl">
                <CalendarIcon size={24} className="text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Calendar Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </h2>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => navigateMonth('prev')}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      >
                        <ChevronLeft size={20} className="text-gray-600" />
                      </button>
                      <button
                        onClick={() => navigateMonth('next')}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      >
                        <ChevronRight size={20} className="text-gray-600" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {['month', 'week', 'day'].map((viewType) => (
                      <button
                        key={viewType}
                        onClick={() => setView(viewType as any)}
                        className={`px-3 py-1 text-sm rounded-lg transition-colors duration-200 capitalize ${
                          view === viewType ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {viewType}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="p-6">
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {dayNames.map((day) => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {days.map((day, index) => {
                    if (!day) {
                      return <div key={index} className="p-2 h-24"></div>;
                    }

                    const dayEvents = getEventsForDate(day);
                    const isCurrentDay = isToday(day);
                    const isSelectedDay = isSelected(day);

                    return (
                      <div
                        key={day.toISOString()}
                        onClick={() => setSelectedDate(day)}
                        className={`p-2 h-24 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
                          isCurrentDay ? 'bg-indigo-50 border-indigo-200' : ''
                        } ${isSelectedDay ? 'bg-indigo-100 border-indigo-300' : ''}`}
                      >
                        <div className={`text-sm font-medium mb-1 ${
                          isCurrentDay ? 'text-indigo-700' : 'text-gray-900'
                        }`}>
                          {day.getDate()}
                        </div>
                        
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map((event) => (
                            <div
                              key={event.id}
                              className={`text-xs px-1 py-0.5 rounded text-white truncate ${event.color}`}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-500">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Event Details */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {selectedDate ? selectedDate.toLocaleDateString() : 'Select a date'}
              </h3>
              
              {selectedDateEvents.length > 0 ? (
                <div className="space-y-4">
                  {selectedDateEvents.map((event) => (
                    <div key={event.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`w-3 h-3 rounded-full ${event.color} mt-1`}></div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{event.title}</h4>
                          <div className="mt-2 space-y-1 text-sm text-gray-600">
                            <div className="flex items-center space-x-2">
                              <Clock size={14} />
                              <span>{event.time} ({event.duration})</span>
                            </div>
                            {event.location && (
                              <div className="flex items-center space-x-2">
                                <MapPin size={14} />
                                <span>{event.location}</span>
                              </div>
                            )}
                            {event.attendees && (
                              <div className="flex items-center space-x-2">
                                <Users size={14} />
                                <span>{event.attendees} attendees</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CalendarIcon className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    {selectedDate ? 'No events scheduled' : 'Select a date to view events'}
                  </p>
                </div>
              )}
            </div>

            {/* Quick Add Event */}
            <div className="mt-6 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Add Event</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Event title"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
                <input
                  type="time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
                <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200">
                  Add Event
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}