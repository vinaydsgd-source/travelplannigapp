import { NextResponse } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, Activity } from '@/models/types';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ dayPlanId: string }> }
) {
  try {
    const { dayPlanId } = await params;
    const body = await request.json();

    const dayPlanIndex = dataStore.dayPlans.findIndex((dp) => dp.id === dayPlanId);

    if (dayPlanIndex === -1) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Day plan not found',
      }, { status: 404 });
    }

    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      title: body.title,
      startTime: body.startTime,
      endTime: body.endTime,
      location: body.location || '',
      notes: body.notes || '',
      category: body.category || 'other',
    };

    dataStore.dayPlans[dayPlanIndex].activities.push(newActivity);
    
    // Sort activities by start time
    dataStore.dayPlans[dayPlanIndex].activities.sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    );

    return NextResponse.json<ApiResponse<Activity>>({
      success: true,
      data: newActivity,
      message: 'Activity added successfully',
    }, { status: 201 });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to add activity',
    }, { status: 500 });
  }
}
