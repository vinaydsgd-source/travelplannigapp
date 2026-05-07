'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  Breadcrumbs,
  Link,
  Skeleton,
  Divider,
  Tabs,
  Tab,
} from '@mui/material';
import {
  NavigateNext,
  Edit,
  Delete,
  CalendarMonth,
  LocationOn,
  AttachMoney,
  Notes,
} from '@mui/icons-material';
import { format, differenceInDays } from 'date-fns';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTripById, deleteTrip, clearCurrentTrip } from '@/features/trips/tripsSlice';
import { StatusChip } from '@/components/common/StatusChip';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { ItineraryPlanner } from '@/components/itinerary/ItineraryPlanner';

export default function TripDetailPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { currentTrip, isLoading } = useAppSelector((state) => state.trips);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [tab, setTab] = useState(0);

  const tripId = params.id as string;

  useEffect(() => {
    if (tripId) {
      dispatch(fetchTripById(tripId));
    }
    return () => {
      dispatch(clearCurrentTrip());
    };
  }, [dispatch, tripId]);

  const handleDelete = async () => {
    const result = await dispatch(deleteTrip(tripId));
    if (deleteTrip.fulfilled.match(result)) {
      router.push('/trips');
    }
  };

  const formatDate = (date: string) => format(new Date(date), 'MMMM d, yyyy');

  if (isLoading || !currentTrip) {
    return (
      <Box>
        <Skeleton variant="text" width={200} height={30} sx={{ mb: 2 }} />
        <Skeleton variant="rounded" height={300} sx={{ mb: 3 }} />
        <Skeleton variant="rounded" height={200} />
      </Box>
    );
  }

  const tripDuration = differenceInDays(
    new Date(currentTrip.endDate),
    new Date(currentTrip.startDate)
  ) + 1;

  return (
    <Box>
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
        <Link
          href="/trips"
          underline="hover"
          color="inherit"
          sx={{ cursor: 'pointer' }}
          onClick={(e) => {
            e.preventDefault();
            router.push('/trips');
          }}
        >
          Trips
        </Link>
        <Typography color="text.primary">{currentTrip.title}</Typography>
      </Breadcrumbs>

      <Card sx={{ mb: 3 }}>
        <CardMedia
          component="img"
          height="250"
          image={currentTrip.coverImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200'}
          alt={currentTrip.destination}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                <Typography variant="h4" fontWeight={700}>
                  {currentTrip.title}
                </Typography>
                <StatusChip status={currentTrip.status} />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={() => router.push(`/trips/${tripId}/edit`)}
              >
                Edit
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<Delete />}
                onClick={() => setDeleteOpen(true)}
              >
                Delete
              </Button>
            </Box>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <LocationOn color="action" />
                <Typography variant="body1">{currentTrip.destination}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <CalendarMonth color="action" />
                <Typography variant="body1">
                  {formatDate(currentTrip.startDate)} - {formatDate(currentTrip.endDate)}
                  <Typography component="span" color="text.secondary" sx={{ ml: 1 }}>
                    ({tripDuration} days)
                  </Typography>
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AttachMoney color="action" />
                <Typography variant="body1">
                  Budget: ${currentTrip.budget.toLocaleString()}
                </Typography>
              </Box>
            </Grid>
            {currentTrip.notes && (
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <Notes color="action" sx={{ mt: 0.5 }} />
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Notes
                    </Typography>
                    <Typography variant="body2">{currentTrip.notes}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            <Tab label="Itinerary" />
            <Tab label="Expenses" />
          </Tabs>
        </Box>
        <Divider />
        <CardContent sx={{ p: 3 }}>
          {tab === 0 && (
            <ItineraryPlanner
              tripId={tripId}
              startDate={currentTrip.startDate}
              endDate={currentTrip.endDate}
            />
          )}
          {tab === 1 && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" color="text.secondary">
                Expense tracking coming soon!
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete Trip"
        message={`Are you sure you want to delete "${currentTrip.title}"? This will also delete all itinerary items. This action cannot be undone.`}
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
        isDestructive
      />
    </Box>
  );
}
