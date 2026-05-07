'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { Controller } from 'react-hook-form';
import { activitySchema, ActivityFormData } from '@/utils/validations';
import { FormInput } from '@/components/common/FormInput';
import { LoadingButton } from '@/components/common/LoadingButton';
import type { Activity, ActivityCategory } from '@/models/types';

const categoryOptions: { value: ActivityCategory; label: string }[] = [
  { value: 'transport', label: 'Transport' },
  { value: 'accommodation', label: 'Accommodation' },
  { value: 'food', label: 'Food & Dining' },
  { value: 'sightseeing', label: 'Sightseeing' },
  { value: 'activity', label: 'Activity' },
  { value: 'other', label: 'Other' },
];

interface ActivityFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ActivityFormData) => void;
  activity?: Activity;
  isLoading?: boolean;
}

export function ActivityForm({
  open,
  onClose,
  onSubmit,
  activity,
  isLoading = false,
}: ActivityFormProps) {
  const { control, handleSubmit, reset } = useForm<ActivityFormData>({
    resolver: zodResolver(activitySchema),
    defaultValues: {
      title: activity?.title || '',
      startTime: activity?.startTime || '',
      endTime: activity?.endTime || '',
      location: activity?.location || '',
      notes: activity?.notes || '',
      category: activity?.category || 'other',
    },
  });

  const handleFormSubmit = (data: ActivityFormData) => {
    onSubmit(data);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogTitle>
          {activity ? 'Edit Activity' : 'Add Activity'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <FormInput
                name="title"
                control={control}
                label="Activity Title"
                placeholder="e.g., Visit Eiffel Tower"
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Controller
                name="category"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <FormControl fullWidth error={!!error}>
                    <InputLabel>Category</InputLabel>
                    <Select {...field} label="Category">
                      {categoryOptions.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </Select>
                    {error && <FormHelperText>{error.message}</FormHelperText>}
                  </FormControl>
                )}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <FormInput
                name="startTime"
                control={control}
                label="Start Time"
                type="time"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <FormInput
                name="endTime"
                control={control}
                label="End Time"
                type="time"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <FormInput
                name="location"
                control={control}
                label="Location"
                placeholder="e.g., Champ de Mars, Paris"
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <FormInput
                name="notes"
                control={control}
                label="Notes"
                multiline
                rows={2}
                placeholder="Any additional details..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} variant="outlined">
            Cancel
          </Button>
          <LoadingButton
            type="submit"
            variant="contained"
            loading={isLoading}
          >
            {activity ? 'Save Changes' : 'Add Activity'}
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
