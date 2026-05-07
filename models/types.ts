// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Trip types
export interface Trip {
  id: string;
  userId: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  notes?: string;
  status: TripStatus;
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

export type TripStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface TripFormData {
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  notes?: string;
}

// Itinerary types
export interface Activity {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  location?: string;
  notes?: string;
  category: ActivityCategory;
}

export type ActivityCategory = 
  | 'transport'
  | 'accommodation'
  | 'food'
  | 'sightseeing'
  | 'activity'
  | 'other';

export interface DayPlan {
  id: string;
  tripId: string;
  date: string;
  activities: Activity[];
}

export interface Itinerary {
  tripId: string;
  days: DayPlan[];
}

// Expense types (bonus feature)
export interface Expense {
  id: string;
  tripId: string;
  category: ExpenseCategory;
  amount: number;
  description: string;
  date: string;
}

export type ExpenseCategory = 
  | 'transport'
  | 'accommodation'
  | 'food'
  | 'activities'
  | 'shopping'
  | 'other';

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Dashboard stats
export interface DashboardStats {
  totalTrips: number;
  upcomingTrips: number;
  ongoingTrips: number;
  completedTrips: number;
  totalBudget: number;
  totalExpenses: number;
}
