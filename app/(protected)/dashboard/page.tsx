'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Grid,
  Button,
  Skeleton,
  Card,
  CardContent,
} from '@mui/material';
import {
  FlightTakeoff,
  Schedule,
  CheckCircle,
  TrendingUp,
  Add,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTrips, fetchStats } from '@/features/trips/tripsSlice';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { TripCard } from '@/components/trips/TripCard';

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { trips, stats, isLoading } = useAppSelector((state) => state.trips);

  useEffect(() => {
    dispatch(fetchTrips());
    dispatch(fetchStats());
  }, [dispatch]);

  const upcomingTrips = trips.filter((t) => t.status === 'upcoming').slice(0, 3);
  const ongoingTrips = trips.filter((t) => t.status === 'ongoing');

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Welcome back, {user?.name?.split(' ')[0]}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {"Here's an overview of your travel plans"}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => router.push('/trips/create')}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        >
          New Trip
        </Button>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          {isLoading ? (
            <Skeleton variant="rounded" height={120} />
          ) : (
            <StatsCard
              title="Total Trips"
              value={stats?.totalTrips || 0}
              icon={<FlightTakeoff />}
              color="primary.main"
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          {isLoading ? (
            <Skeleton variant="rounded" height={120} />
          ) : (
            <StatsCard
              title="Upcoming"
              value={stats?.upcomingTrips || 0}
              icon={<Schedule />}
              color="info.main"
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          {isLoading ? (
            <Skeleton variant="rounded" height={120} />
          ) : (
            <StatsCard
              title="Completed"
              value={stats?.completedTrips || 0}
              icon={<CheckCircle />}
              color="success.main"
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          {isLoading ? (
            <Skeleton variant="rounded" height={120} />
          ) : (
            <StatsCard
              title="Total Budget"
              value={`$${(stats?.totalBudget || 0).toLocaleString()}`}
              icon={<TrendingUp />}
              color="secondary.main"
            />
          )}
        </Grid>
      </Grid>

      {/* Ongoing Trips */}
      {ongoingTrips.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>
            Currently Traveling
          </Typography>
          <Grid container spacing={3}>
            {ongoingTrips.map((trip) => (
              <Grid key={trip.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <TripCard trip={trip} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {/* Upcoming Trips */}
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" fontWeight={600}>
            Upcoming Adventures
          </Typography>
          <Button
            variant="text"
            onClick={() => router.push('/trips')}
          >
            View All
          </Button>
        </Box>
        
        {isLoading ? (
          <Grid container spacing={3}>
            {[1, 2, 3].map((i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
                <Skeleton variant="rounded" height={300} />
              </Grid>
            ))}
          </Grid>
        ) : upcomingTrips.length > 0 ? (
          <Grid container spacing={3}>
            {upcomingTrips.map((trip) => (
              <Grid key={trip.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <TripCard trip={trip} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 6 }}>
              <FlightTakeoff sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                No upcoming trips
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Start planning your next adventure today!
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => router.push('/trips/create')}
              >
                Create Your First Trip
              </Button>
            </CardContent>
          </Card>
        )}
      </Box>
    </Box>
  );
}
