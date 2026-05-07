'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Grid,
  Button,
  Skeleton,
  Card,
  CardContent,
  Tabs,
  Tab,
} from '@mui/material';
import { Add, FlightTakeoff } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTrips, deleteTrip } from '@/features/trips/tripsSlice';
import { TripCard } from '@/components/trips/TripCard';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import type { Trip, TripStatus } from '@/models/types';

type TabValue = 'all' | TripStatus;

export default function TripsPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { trips, isLoading } = useAppSelector((state) => state.trips);
  const [tab, setTab] = useState<TabValue>('all');
  const [deleteTarget, setDeleteTarget] = useState<Trip | null>(null);

  useEffect(() => {
    dispatch(fetchTrips());
  }, [dispatch]);

  const filteredTrips = tab === 'all' 
    ? trips 
    : trips.filter((t) => t.status === tab);

  const handleEdit = (trip: Trip) => {
    router.push(`/trips/${trip.id}/edit`);
  };

  const handleDeleteClick = (trip: Trip) => {
    setDeleteTarget(trip);
  };

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      dispatch(deleteTrip(deleteTarget.id));
      setDeleteTarget(null);
    }
  };

  const tabCounts = {
    all: trips.length,
    upcoming: trips.filter((t) => t.status === 'upcoming').length,
    ongoing: trips.filter((t) => t.status === 'ongoing').length,
    completed: trips.filter((t) => t.status === 'completed').length,
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          My Trips
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => router.push('/trips/create')}
        >
          New Trip
        </Button>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label={`All (${tabCounts.all})`} value="all" />
          <Tab label={`Upcoming (${tabCounts.upcoming})`} value="upcoming" />
          <Tab label={`Ongoing (${tabCounts.ongoing})`} value="ongoing" />
          <Tab label={`Completed (${tabCounts.completed})`} value="completed" />
        </Tabs>
      </Box>

      {isLoading ? (
        <Grid container spacing={3}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
              <Skeleton variant="rounded" height={300} />
            </Grid>
          ))}
        </Grid>
      ) : filteredTrips.length > 0 ? (
        <Grid container spacing={3}>
          {filteredTrips.map((trip) => (
            <Grid key={trip.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box sx={{ position: 'relative' }}>
                <TripCard
                  trip={trip}
                  onEdit={handleEdit}
                  onDelete={handleDeleteClick}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <FlightTakeoff sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No trips found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {tab === 'all'
                ? 'Start planning your first adventure!'
                : `You don't have any ${tab} trips.`}
            </Typography>
            {tab === 'all' && (
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => router.push('/trips/create')}
              >
                Create Your First Trip
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Trip"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        isDestructive
      />
    </Box>
  );
}
