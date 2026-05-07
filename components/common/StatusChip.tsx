'use client';

import { Chip, ChipProps } from '@mui/material';
import type { TripStatus } from '@/models/types';

const statusConfig: Record<TripStatus, { label: string; color: ChipProps['color'] }> = {
  upcoming: { label: 'Upcoming', color: 'info' },
  ongoing: { label: 'Ongoing', color: 'success' },
  completed: { label: 'Completed', color: 'default' },
  cancelled: { label: 'Cancelled', color: 'error' },
};

interface StatusChipProps {
  status: TripStatus;
  size?: ChipProps['size'];
}

export function StatusChip({ status, size = 'small' }: StatusChipProps) {
  const config = statusConfig[status];
  
  return (
    <Chip
      label={config.label}
      color={config.color}
      size={size}
      variant="filled"
    />
  );
}
