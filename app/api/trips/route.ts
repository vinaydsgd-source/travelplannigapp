import { NextResponse } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, Trip, TripStatus } from '@/models/types';

// Helper to determine trip status based on dates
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
    // Update trip statuses based on current date
    const updatedTrips = dataStore.trips.map((trip) => ({
      ...trip,
      status: getTripStatus(trip.startDate, trip.endDate),
    }));

    return NextResponse.json<ApiResponse<Trip[]>>({
      success: true,
      data: updatedTrips,
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to fetch trips',
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, destination, startDate, endDate, budget, notes } = body;

    if (!title || !destination || !startDate || !endDate || budget === undefined) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Missing required fields',
      }, { status: 400 });
    }

    const newTrip: Trip = {
      id: `trip-${Date.now()}`,
      userId: 'user-1', // In production, get from session
      title,
      destination,
      startDate,
      endDate,
      budget: Number(budget),
      notes: notes || '',
      status: getTripStatus(startDate, endDate),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    dataStore.trips.push(newTrip);

    return NextResponse.json<ApiResponse<Trip>>({
      success: true,
      data: newTrip,
      message: 'Trip created successfully',
    }, { status: 201 });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to create trip',
    }, { status: 500 });
  }
}
