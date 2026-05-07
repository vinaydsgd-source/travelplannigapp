import { NextResponse } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, Trip, TripStatus } from '@/models/types';

function getTripStatus(startDate: string, endDate: string): TripStatus {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (now < start) return 'upcoming';
  if (now > end) return 'completed';
  return 'ongoing';
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const trip = dataStore.trips.find((t) => t.id === id);

    if (!trip) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Trip not found',
      }, { status: 404 });
    }

    return NextResponse.json<ApiResponse<Trip>>({
      success: true,
      data: {
        ...trip,
        status: getTripStatus(trip.startDate, trip.endDate),
      },
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to fetch trip',
    }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const tripIndex = dataStore.trips.findIndex((t) => t.id === id);

    if (tripIndex === -1) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Trip not found',
      }, { status: 404 });
    }

    const updatedTrip: Trip = {
      ...dataStore.trips[tripIndex],
      ...body,
      status: getTripStatus(
        body.startDate || dataStore.trips[tripIndex].startDate,
        body.endDate || dataStore.trips[tripIndex].endDate
      ),
      updatedAt: new Date().toISOString(),
    };

    dataStore.trips[tripIndex] = updatedTrip;

    return NextResponse.json<ApiResponse<Trip>>({
      success: true,
      data: updatedTrip,
      message: 'Trip updated successfully',
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to update trip',
    }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const tripIndex = dataStore.trips.findIndex((t) => t.id === id);

    if (tripIndex === -1) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Trip not found',
      }, { status: 404 });
    }

    dataStore.trips.splice(tripIndex, 1);

    // Also delete associated day plans
    dataStore.dayPlans = dataStore.dayPlans.filter((dp) => dp.tripId !== id);

    return NextResponse.json<ApiResponse<{ id: string }>>({
      success: true,
      data: { id },
      message: 'Trip deleted successfully',
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to delete trip',
    }, { status: 500 });
  }
}
