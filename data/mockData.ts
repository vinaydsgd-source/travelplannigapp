import type { User, Trip, DayPlan, Expense } from '@/models/types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'demo@travelplanner.com',
    name: 'John Traveler',
    avatar: '/placeholder-user.jpg',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

export const mockTrips: Trip[] = [
  {
    id: 'trip-1',
    userId: 'user-1',
    title: 'Summer in Paris',
    destination: 'Paris, France',
    startDate: '2026-06-15',
    endDate: '2026-06-25',
    budget: 3500,
    notes: 'Visit the Eiffel Tower, Louvre Museum, and enjoy French cuisine.',
    status: 'upcoming',
    coverImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-03-01T00:00:00Z',
  },
  {
    id: 'trip-2',
    userId: 'user-1',
    title: 'Tokyo Adventure',
    destination: 'Tokyo, Japan',
    startDate: '2026-04-10',
    endDate: '2026-04-20',
    budget: 4500,
    notes: 'Cherry blossom season, temples, and amazing food.',
    status: 'ongoing',
    coverImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'trip-3',
    userId: 'user-1',
    title: 'New York City Break',
    destination: 'New York, USA',
    startDate: '2025-12-20',
    endDate: '2025-12-27',
    budget: 2800,
    notes: 'Broadway shows, Central Park, and holiday shopping.',
    status: 'completed',
    coverImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'trip-4',
    userId: 'user-1',
    title: 'Bali Retreat',
    destination: 'Bali, Indonesia',
    startDate: '2026-08-01',
    endDate: '2026-08-10',
    budget: 2200,
    notes: 'Beach relaxation, yoga retreats, and rice terraces.',
    status: 'upcoming',
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    createdAt: '2024-03-15T00:00:00Z',
    updatedAt: '2024-03-15T00:00:00Z',
  },
];

export const mockDayPlans: DayPlan[] = [
  {
    id: 'day-1',
    tripId: 'trip-1',
    date: '2026-06-15',
    activities: [
      {
        id: 'act-1',
        title: 'Arrival at Charles de Gaulle',
        startTime: '09:00',
        endTime: '10:30',
        location: 'Paris Airport',
        notes: 'Flight AF123',
        category: 'transport',
      },
      {
        id: 'act-2',
        title: 'Check-in at Hotel',
        startTime: '12:00',
        endTime: '13:00',
        location: 'Hotel Le Marais',
        notes: 'Booking ref: HLM456',
        category: 'accommodation',
      },
      {
        id: 'act-3',
        title: 'Lunch at Cafe de Flore',
        startTime: '13:30',
        endTime: '15:00',
        location: 'Saint-Germain-des-Pres',
        category: 'food',
      },
      {
        id: 'act-4',
        title: 'Evening walk along Seine',
        startTime: '19:00',
        endTime: '21:00',
        location: 'Seine River',
        category: 'sightseeing',
      },
    ],
  },
  {
    id: 'day-2',
    tripId: 'trip-1',
    date: '2026-06-16',
    activities: [
      {
        id: 'act-5',
        title: 'Breakfast at hotel',
        startTime: '08:00',
        endTime: '09:00',
        category: 'food',
      },
      {
        id: 'act-6',
        title: 'Visit Eiffel Tower',
        startTime: '10:00',
        endTime: '13:00',
        location: 'Champ de Mars',
        notes: 'Pre-booked tickets',
        category: 'sightseeing',
      },
      {
        id: 'act-7',
        title: 'Louvre Museum',
        startTime: '14:30',
        endTime: '18:00',
        location: 'Louvre',
        notes: 'Must see Mona Lisa',
        category: 'sightseeing',
      },
    ],
  },
];

export const mockExpenses: Expense[] = [
  {
    id: 'exp-1',
    tripId: 'trip-3',
    category: 'accommodation',
    amount: 1200,
    description: 'Hotel - 7 nights',
    date: '2025-12-20',
  },
  {
    id: 'exp-2',
    tripId: 'trip-3',
    category: 'transport',
    amount: 450,
    description: 'Flight tickets',
    date: '2025-12-20',
  },
  {
    id: 'exp-3',
    tripId: 'trip-3',
    category: 'food',
    amount: 380,
    description: 'Restaurants and dining',
    date: '2025-12-25',
  },
  {
    id: 'exp-4',
    tripId: 'trip-3',
    category: 'activities',
    amount: 250,
    description: 'Broadway show tickets',
    date: '2025-12-22',
  },
];

// In-memory data store for API simulation
export const dataStore = {
  users: [...mockUsers],
  trips: [...mockTrips],
  dayPlans: [...mockDayPlans],
  expenses: [...mockExpenses],
};
