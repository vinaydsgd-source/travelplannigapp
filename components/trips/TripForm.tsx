'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Grid } from '@mui/material';
import { tripSchema, TripFormSchema } from '@/utils/validations';
import { FormInput } from '@/components/common/FormInput';
import { FormDatePicker } from '@/components/common/FormDatePicker';
import { LoadingButton } from '@/components/common/LoadingButton';
import type { Trip } from '@/models/types';

interface TripFormProps {
  trip?: Trip;
  onSubmit: (data: TripFormSchema) => void;
  isLoading?: boolean;
  submitText?: string;
}

export function TripForm({
  trip,
  onSubmit,
  isLoading = false,
  submitText = 'Save Trip',
}: TripFormProps) {
  const { control, handleSubmit, watch } = useForm<TripFormSchema>({
    resolver: zodResolver(tripSchema),
    defaultValues: {
      title: trip?.title || '',
      destination: trip?.destination || '',
      startDate: trip?.startDate || '',
      endDate: trip?.endDate || '',
      budget: trip?.budget || 0,
      notes: trip?.notes || '',
    },
  });

  const startDate = watch('startDate');

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
    >
      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <FormInput
            name="title"
            control={control}
            label="Trip Title"
            placeholder="e.g., Summer Vacation 2026"
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <FormInput
            name="destination"
            control={control}
            label="Destination"
            placeholder="e.g., Paris, France"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormDatePicker
            name="startDate"
            control={control}
            label="Start Date"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormDatePicker
            name="endDate"
            control={control}
            label="End Date"
            minDate={startDate}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormInput
            name="budget"
            control={control}
            label="Budget"
            type="number"
            placeholder="0"
            slotProps={{
              input: {
                startAdornment: <Box sx={{ mr: 1 }}>$</Box>,
              },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <FormInput
            name="notes"
            control={control}
            label="Notes"
            multiline
            rows={4}
            placeholder="Add any notes about your trip..."
          />
        </Grid>
      </Grid>

      <LoadingButton
        type="submit"
        variant="contained"
        size="large"
        loading={isLoading}
        sx={{ alignSelf: 'flex-start', mt: 2 }}
      >
        {submitText}
      </LoadingButton>
    </Box>
  );
}
