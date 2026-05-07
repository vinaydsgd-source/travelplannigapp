import { NextResponse } from 'next/server';
import { dataStore } from '@/data/mockData';
import type { ApiResponse, Activity } from '@/models/types';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ dayPlanId: string; activityId: string }> }
) {
  try {
    const { dayPlanId, activityId } = await params;
    const body = await request.json();

    const dayPlanIndex = dataStore.dayPlans.findIndex((dp) => dp.id === dayPlanId);

    if (dayPlanIndex === -1) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Day plan not found',
      }, { status: 404 });
    }

    const activityIndex = dataStore.dayPlans[dayPlanIndex].activities.findIndex(
      (a) => a.id === activityId
    );

    if (activityIndex === -1) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Activity not found',
      }, { status: 404 });
    }

    const updatedActivity: Activity = {
      ...dataStore.dayPlans[dayPlanIndex].activities[activityIndex],
      ...body,
    };

    dataStore.dayPlans[dayPlanIndex].activities[activityIndex] = updatedActivity;

    return NextResponse.json<ApiResponse<Activity>>({
      success: true,
      data: updatedActivity,
      message: 'Activity updated successfully',
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to update activity',
    }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ dayPlanId: string; activityId: string }> }
) {
  try {
    const { dayPlanId, activityId } = await params;

    const dayPlanIndex = dataStore.dayPlans.findIndex((dp) => dp.id === dayPlanId);

    if (dayPlanIndex === -1) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Day plan not found',
      }, { status: 404 });
    }

    const activityIndex = dataStore.dayPlans[dayPlanIndex].activities.findIndex(
      (a) => a.id === activityId
    );

    if (activityIndex === -1) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Activity not found',
      }, { status: 404 });
    }

    dataStore.dayPlans[dayPlanIndex].activities.splice(activityIndex, 1);

    return NextResponse.json<ApiResponse<{ id: string }>>({
      success: true,
      data: { id: activityId },
      message: 'Activity deleted successfully',
    });
  } catch {
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Failed to delete activity',
    }, { status: 500 });
  }
}
