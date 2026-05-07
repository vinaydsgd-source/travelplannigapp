'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, Typography, Card, CardContent, Breadcrumbs, Link, Skeleton } from '@mui/material';
import { NavigateNext } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTripById, updateTrip, clearCurrentTrip } from '@/features/trips/tripsSlice';
import { TripForm } from '@/components/trips/TripForm';
import type { TripFormSchema } from '@/utils/validations';

export default function EditTripPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { currentTrip, isLoading } = useAppSelector((state) => state.trips);

  const tripId = params.id as string;

  useEffect(() => {
    if (tripId) {
      dispatch(fetchTripById(tripId));
    }
    return () => {
      dispatch(clearCurrentTrip());
    };
  }, [dispatch, tripId]);

  const handleSubmit = async (data: TripFormSchema) => {
    const result = await dispatch(updateTrip({ id: tripId, tripData: data }));
    if (updateTrip.fulfilled.match(result)) {
      router.push(`/trips/${tripId}`);
    }
  };

  if (isLoading || !currentTrip) {
    return (
      <Box>
        <Skeleton variant="text" width={200} height={30} sx={{ mb: 2 }} />
        <Skeleton variant="rounded" height={400} />
      </Box>
    );
  }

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
        <Link
          href={`/trips/${tripId}`}
          underline="hover"
          color="inherit"
          sx={{ cursor: 'pointer' }}
          onClick={(e) => {
            e.preventDefault();
            router.push(`/trips/${tripId}`);
          }}
        >
          {currentTrip.title}
        </Link>
        <Typography color="text.primary">Edit</Typography>
      </Breadcrumbs>

      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Edit Trip
      </Typography>

      <Card sx={{ maxWidth: 800 }}>
        <CardContent sx={{ p: 4 }}>
          <TripForm
            trip={currentTrip}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            submitText="Save Changes"
          />
        </CardContent>
      </Card>
    </Box>
  );
}
