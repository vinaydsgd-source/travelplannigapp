import { NextResponse, NextRequest } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, DayPlan } from '@/models/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const tripId = searchParams.get('tripId');

    if (!tripId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Trip ID is required',
      }, { status: 400 });
    }

    const dayPlans = dataStore.dayPlans
      .filter((dp) => dp.tripId === tripId)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return NextResponse.json<ApiResponse<DayPlan[]>>({
      success: true,
      data: dayPlans,
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to fetch itinerary',
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tripId, date } = body;

    if (!tripId || !date) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Trip ID and date are required',
      }, { status: 400 });
    }

    // Check if day plan already exists for this date
    const existing = dataStore.dayPlans.find(
      (dp) => dp.tripId === tripId && dp.date === date
    );

    if (existing) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Day plan already exists for this date',
      }, { status: 409 });
    }

    const newDayPlan: DayPlan = {
      id: `day-${Date.now()}`,
      tripId,
      date,
      activities: [],
    };

    dataStore.dayPlans.push(newDayPlan);

    return NextResponse.json<ApiResponse<DayPlan>>({
      success: true,
      data: newDayPlan,
      message: 'Day plan created successfully',
    }, { status: 201 });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to create day plan',
    }, { status: 500 });
  }
}
