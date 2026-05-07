import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Trip, TripFormData, DashboardStats } from '@/models/types';

interface TripsState {
  trips: Trip[];
  currentTrip: Trip | null;
  stats: DashboardStats | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: TripsState = {
  trips: [],
  currentTrip: null,
  stats: null,
  isLoading: false,
  error: null,
};

export const fetchTrips = createAsyncThunk(
  'trips/fetchTrips',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/trips');
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return data.data as Trip[];
    } catch {
      return rejectWithValue('Failed to fetch trips');
    }
  }
);

export const fetchTripById = createAsyncThunk(
  'trips/fetchTripById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/trips/${id}`);
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return data.data as Trip;
    } catch {
      return rejectWithValue('Failed to fetch trip');
    }
  }
);

export const createTrip = createAsyncThunk(
  'trips/createTrip',
  async (tripData: TripFormData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tripData),
      });
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return data.data as Trip;
    } catch {
      return rejectWithValue('Failed to create trip');
    }
  }
);

export const updateTrip = createAsyncThunk(
  'trips/updateTrip',
  async (
    { id, tripData }: { id: string; tripData: Partial<TripFormData> },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch(`/api/trips/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tripData),
      });
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return data.data as Trip;
    } catch {
      return rejectWithValue('Failed to update trip');
    }
  }
);

export const deleteTrip = createAsyncThunk(
  'trips/deleteTrip',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/trips/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return id;
    } catch {
      return rejectWithValue('Failed to delete trip');
    }
  }
);

export const fetchStats = createAsyncThunk(
  'trips/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      if (!data.success) {
        return rejectWithValue(data.error);
      }
      return data.data as DashboardStats;
    } catch {
      return rejectWithValue('Failed to fetch stats');
    }
  }
);

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    clearCurrentTrip: (state) => {
      state.currentTrip = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all trips
      .addCase(fetchTrips.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTrips.fulfilled, (state, action: PayloadAction<Trip[]>) => {
        state.isLoading = false;
        state.trips = action.payload;
      })
      .addCase(fetchTrips.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch single trip
      .addCase(fetchTripById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTripById.fulfilled, (state, action: PayloadAction<Trip>) => {
        state.isLoading = false;
        state.currentTrip = action.payload;
      })
      .addCase(fetchTripById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create trip
      .addCase(createTrip.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTrip.fulfilled, (state, action: PayloadAction<Trip>) => {
        state.isLoading = false;
        state.trips.push(action.payload);
      })
      .addCase(createTrip.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update trip
      .addCase(updateTrip.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateTrip.fulfilled, (state, action: PayloadAction<Trip>) => {
        state.isLoading = false;
        const index = state.trips.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.trips[index] = action.payload;
        }
        state.currentTrip = action.payload;
      })
      .addCase(updateTrip.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Delete trip
      .addCase(deleteTrip.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTrip.fulfilled, (state, action: PayloadAction<string>) => {
        state.isLoading = false;
        state.trips = state.trips.filter((t) => t.id !== action.payload);
      })
      .addCase(deleteTrip.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch stats
      .addCase(fetchStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(
        fetchStats.fulfilled,
        (state, action: PayloadAction<DashboardStats>) => {
          state.isLoading = false;
          state.stats = action.payload;
        }
      )
      .addCase(fetchStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentTrip, clearError } = tripsSlice.actions;
export default tripsSlice.reducer;
