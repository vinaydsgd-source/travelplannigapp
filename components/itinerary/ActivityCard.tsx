'use client';

import {
  Card,
  CardContent,
  Box,
  Typography,
  IconButton,
  Chip,
} from '@mui/material';
import {
  Edit,
  Delete,
  AccessTime,
  LocationOn,
  DirectionsCar,
  Hotel,
  Restaurant,
  PhotoCamera,
  SportsEsports,
  MoreHoriz,
} from '@mui/icons-material';
import type { Activity, ActivityCategory } from '@/models/types';

const categoryConfig: Record<ActivityCategory, { icon: React.ReactNode; color: string }> = {
  transport: { icon: <DirectionsCar fontSize="small" />, color: '#3b82f6' },
  accommodation: { icon: <Hotel fontSize="small" />, color: '#8b5cf6' },
  food: { icon: <Restaurant fontSize="small" />, color: '#f97316' },
  sightseeing: { icon: <PhotoCamera fontSize="small" />, color: '#22c55e' },
  activity: { icon: <SportsEsports fontSize="small" />, color: '#ec4899' },
  other: { icon: <MoreHoriz fontSize="small" />, color: '#6b7280' },
};

interface ActivityCardProps {
  activity: Activity;
  onEdit?: (activity: Activity) => void;
  onDelete?: (activity: Activity) => void;
}

export function ActivityCard({ activity, onEdit, onDelete }: ActivityCardProps) {
  const config = categoryConfig[activity.category];

  return (
    <Card
      sx={{
        display: 'flex',
        borderLeft: 4,
        borderColor: config.color,
      }}
    >
      <CardContent sx={{ flex: 1, py: 2, '&:last-child': { pb: 2 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Chip
                icon={config.icon}
                label={activity.category.charAt(0).toUpperCase() + activity.category.slice(1)}
                size="small"
                sx={{
                  bgcolor: `${config.color}15`,
                  color: config.color,
                  '& .MuiChip-icon': { color: config.color },
                }}
              />
            </Box>
            <Typography variant="subtitle1" fontWeight={600}>
              {activity.title}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTime fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {activity.startTime} - {activity.endTime}
                </Typography>
              </Box>
              {activity.location && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <LocationOn fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {activity.location}
                  </Typography>
                </Box>
              )}
            </Box>
            {activity.notes && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {activity.notes}
              </Typography>
            )}
          </Box>
          {(onEdit || onDelete) && (
            <Box sx={{ display: 'flex', gap: 0.5, ml: 1 }}>
              {onEdit && (
                <IconButton size="small" onClick={() => onEdit(activity)}>
                  <Edit fontSize="small" />
                </IconButton>
              )}
              {onDelete && (
                <IconButton size="small" onClick={() => onDelete(activity)} color="error">
                  <Delete fontSize="small" />
                </IconButton>
              )}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
