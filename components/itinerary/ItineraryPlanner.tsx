'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Skeleton,
  Alert,
} from '@mui/material';
import { Add, CalendarMonth } from '@mui/icons-material';
import { eachDayOfInterval, format, parseISO } from 'date-fns';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchItinerary, addDayPlan, clearItinerary } from '@/features/itinerary/itinerarySlice';
import { DayCard } from './DayCard';

interface ItineraryPlannerProps {
  tripId: string;
  startDate: string;
  endDate: string;
}

export function ItineraryPlanner({ tripId, startDate, endDate }: ItineraryPlannerProps) {
  const dispatch = useAppDispatch();
  const { dayPlans, isLoading, error } = useAppSelector((state) => state.itinerary);
  const [creatingDay, setCreatingDay] = useState(false);

  useEffect(() => {
    dispatch(fetchItinerary(tripId));
    return () => {
      dispatch(clearItinerary());
    };
  }, [dispatch, tripId]);

  // Get all dates in the trip range
  const tripDates = eachDayOfInterval({
    start: parseISO(startDate),
    end: parseISO(endDate),
  });

  // Find which dates don't have day plans yet
  const existingDates = new Set(dayPlans.map((dp) => dp.date));
  const missingDates = tripDates.filter(
    (date) => !existingDates.has(format(date, 'yyyy-MM-dd'))
  );

  const handleCreateDayPlan = async (date: Date) => {
    setCreatingDay(true);
    await dispatch(
      addDayPlan({
        tripId,
        date: format(date, 'yyyy-MM-dd'),
      })
    );
    setCreatingDay(false);
  };

  const handleCreateAllDayPlans = async () => {
    setCreatingDay(true);
    for (const date of missingDates) {
      await dispatch(
        addDayPlan({
          tripId,
          date: format(date, 'yyyy-MM-dd'),
        })
      );
    }
    setCreatingDay(false);
  };

  if (isLoading && dayPlans.length === 0) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} variant="rounded" height={120} />
        ))}
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  // Sort day plans by date and find their day number
  const sortedDayPlans = [...dayPlans].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const getDayNumber = (date: string) => {
    const dayIndex = tripDates.findIndex(
      (d) => format(d, 'yyyy-MM-dd') === date
    );
    return dayIndex + 1;
  };

  return (
    <Box>
      {dayPlans.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <CalendarMonth sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            No itinerary yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Start planning your daily activities!
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleCreateAllDayPlans}
            disabled={creatingDay}
          >
            Create Day Plans ({tripDates.length} days)
          </Button>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {sortedDayPlans.map((dayPlan) => (
            <DayCard
              key={dayPlan.id}
              dayPlan={dayPlan}
              dayNumber={getDayNumber(dayPlan.date)}
            />
          ))}

          {missingDates.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Missing day plans ({missingDates.length} days):
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {missingDates.slice(0, 5).map((date) => (
                  <Button
                    key={date.toISOString()}
                    variant="outlined"
                    size="small"
                    onClick={() => handleCreateDayPlan(date)}
                    disabled={creatingDay}
                  >
                    + {format(date, 'MMM d')}
                  </Button>
                ))}
                {missingDates.length > 5 && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleCreateAllDayPlans}
                    disabled={creatingDay}
                  >
                    Add All Remaining
                  </Button>
                )}
              </Box>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
