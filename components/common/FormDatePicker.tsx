'use client';

import { TextField } from '@mui/material';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';

interface FormDatePickerProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  minDate?: string;
}

export function FormDatePicker<T extends FieldValues>({
  name,
  control,
  label,
  minDate,
}: FormDatePickerProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          type="date"
          label={label}
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: minDate }}
          error={!!error}
          helperText={error?.message}
          fullWidth
        />
      )}
    />
  );
}
