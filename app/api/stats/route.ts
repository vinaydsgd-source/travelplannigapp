import { NextResponse } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, DashboardStats, TripStatus } from '@/models/types';

function getTripStatus(startDate: string, endDate: string): TripStatus {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (now < start) return 'upcoming';
  if (now > end) return 'completed';
  return 'ongoing';
}

export async function GET() {
  try {
    // Calculate stats
    const tripsWithStatus = dataStore.trips.map((trip) => ({
      ...trip,
      status: getTripStatus(trip.startDate, trip.endDate),
    }));

    const stats: DashboardStats = {
      totalTrips: tripsWithStatus.length,
      upcomingTrips: tripsWithStatus.filter((t) => t.status === 'upcoming').length,
      ongoingTrips: tripsWithStatus.filter((t) => t.status === 'ongoing').length,
      completedTrips: tripsWithStatus.filter((t) => t.status === 'completed').length,
      totalBudget: tripsWithStatus.reduce((sum, t) => sum + t.budget, 0),
      totalExpenses: dataStore.expenses.reduce((sum, e) => sum + e.amount, 0),
    };

    return NextResponse.json<ApiResponse<DashboardStats>>({
      success: true,
      data: stats,
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to fetch stats',
    }, { status: 500 });
  }
}
