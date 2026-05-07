import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { DayPlan, Activity } from '@/models/types';

interface ItineraryState {
  dayPlans: DayPlan[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ItineraryState = {
  dayPlans: [],
  isLoading: false,
  error: null,
};

export const fetchItinerary = createAsyncThunk(
  'itinerary/fetchItinerary',
  async (tripId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/itinerary?tripId=${tripId}`);
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return data.data as DayPlan[];
    } catch {
      return rejectWithValue('Failed to fetch itinerary');
    }
  }
);

export const addDayPlan = createAsyncThunk(
  'itinerary/addDayPlan',
  async (
    { tripId, date }: { tripId: string; date: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch('/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tripId, date }),
      });
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return data.data as DayPlan;
    } catch {
      return rejectWithValue('Failed to add day plan');
    }
  }
);

export const addActivity = createAsyncThunk(
  'itinerary/addActivity',
  async (
    { dayPlanId, activity }: { dayPlanId: string; activity: Omit<Activity, 'id'> },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch(`/api/itinerary/${dayPlanId}/activities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activity),
      });
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return { dayPlanId, activity: data.data as Activity };
    } catch {
      return rejectWithValue('Failed to add activity');
    }
  }
);

export const updateActivity = createAsyncThunk(
  'itinerary/updateActivity',
  async (
    {
      dayPlanId,
      activityId,
      activity,
    }: { dayPlanId: string; activityId: string; activity: Partial<Activity> },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch(
        `/api/itinerary/${dayPlanId}/activities/${activityId}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(activity),
        }
      );
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return { dayPlanId, activity: data.data as Activity };
    } catch {
      return rejectWithValue('Failed to update activity');
    }
  }
);

export const deleteActivity = createAsyncThunk(
  'itinerary/deleteActivity',
  async (
    { dayPlanId, activityId }: { dayPlanId: string; activityId: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch(
        `/api/itinerary/${dayPlanId}/activities/${activityId}`,
        {
          method: 'DELETE',
        }
      );
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return { dayPlanId, activityId };
    } catch {
      return rejectWithValue('Failed to delete activity');
    }
  }
);

const itinerarySlice = createSlice({
  name: 'itinerary',
  initialState,
  reducers: {
    clearItinerary: (state) => {
      state.dayPlans = [];
    },
    reorderActivities: (
      state,
      action: PayloadAction<{ dayPlanId: string; activities: Activity[] }>
    ) => {
      const dayPlan = state.dayPlans.find(
        (dp) => dp.id === action.payload.dayPlanId
      );
      if (dayPlan) {
        dayPlan.activities = action.payload.activities;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch itinerary
      .addCase(fetchItinerary.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        fetchItinerary.fulfilled,
        (state, action: PayloadAction<DayPlan[]>) => {
          state.isLoading = false;
          state.dayPlans = action.payload;
        }
      )
      .addCase(fetchItinerary.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Add day plan
      .addCase(addDayPlan.fulfilled, (state, action: PayloadAction<DayPlan>) => {
        state.dayPlans.push(action.payload);
        state.dayPlans.sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );
      })
      // Add activity
      .addCase(
        addActivity.fulfilled,
        (
          state,
          action: PayloadAction<{ dayPlanId: string; activity: Activity }>
        ) => {
          const dayPlan = state.dayPlans.find(
            (dp) => dp.id === action.payload.dayPlanId
          );
          if (dayPlan) {
            dayPlan.activities.push(action.payload.activity);
            dayPlan.activities.sort((a, b) =>
              a.startTime.localeCompare(b.startTime)
            );
          }
        }
      )
      // Update activity
      .addCase(
        updateActivity.fulfilled,
        (
          state,
          action: PayloadAction<{ dayPlanId: string; activity: Activity }>
        ) => {
          const dayPlan = state.dayPlans.find(
            (dp) => dp.id === action.payload.dayPlanId
          );
          if (dayPlan) {
            const index = dayPlan.activities.findIndex(
              (a) => a.id === action.payload.activity.id
            );
            if (index !== -1) {
              dayPlan.activities[index] = action.payload.activity;
            }
          }
        }
      )
      // Delete activity
      .addCase(
        deleteActivity.fulfilled,
        (
          state,
          action: PayloadAction<{ dayPlanId: string; activityId: string }>
        ) => {
          const dayPlan = state.dayPlans.find(
            (dp) => dp.id === action.payload.dayPlanId
          );
          if (dayPlan) {
            dayPlan.activities = dayPlan.activities.filter(
              (a) => a.id !== action.payload.activityId
            );
          }
        }
      );
  },
});

export const { clearItinerary, reorderActivities } = itinerarySlice.actions;
export default itinerarySlice.reducer;
