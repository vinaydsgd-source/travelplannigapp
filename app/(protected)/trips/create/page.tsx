'use client';

import { useRouter } from 'next/navigation';
import { Box, Typography, Card, CardContent, Breadcrumbs, Link } from '@mui/material';
import { NavigateNext } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { createTrip } from '@/features/trips/tripsSlice';
import { TripForm } from '@/components/trips/TripForm';
import type { TripFormSchema } from '@/utils/validations';

export default function CreateTripPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.trips);

  const handleSubmit = async (data: TripFormSchema) => {
    const result = await dispatch(createTrip(data));
    if (createTrip.fulfilled.match(result)) {
      router.push('/trips');
    }
  };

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
        <Typography color="text.primary">Create New Trip</Typography>
      </Breadcrumbs>

      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Create New Trip
      </Typography>

      <Card sx={{ maxWidth: 800 }}>
        <CardContent sx={{ p: 4 }}>
          <TripForm
            onSubmit={handleSubmit}
            isLoading={isLoading}
            submitText="Create Trip"
          />
        </CardContent>
      </Card>
    </Box>
  );
}
