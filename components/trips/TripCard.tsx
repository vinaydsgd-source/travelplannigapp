'use client';

import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Box,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  MoreVert,
  Edit,
  Delete,
  CalendarMonth,
  LocationOn,
  AttachMoney,
} from '@mui/icons-material';
import { useState } from 'react';
import { format } from 'date-fns';
import type { Trip } from '@/models/types';
import { StatusChip } from '@/components/common/StatusChip';

interface TripCardProps {
  trip: Trip;
  onEdit?: (trip: Trip) => void;
  onDelete?: (trip: Trip) => void;
}

export function TripCard({ trip, onEdit, onDelete }: TripCardProps) {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    handleMenuClose();
    onEdit?.(trip);
  };

  const handleDelete = () => {
    handleMenuClose();
    onDelete?.(trip);
  };

  const handleCardClick = () => {
    router.push(`/trips/${trip.id}`);
  };

  const formatDate = (date: string) => {
    return format(new Date(date), 'MMM d, yyyy');
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea onClick={handleCardClick} sx={{ flex: 1 }}>
        <CardMedia
          component="img"
          height="160"
          image={trip.coverImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800'}
          alt={trip.destination}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ p: 2.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
            <Typography variant="h6" fontWeight={600} sx={{ flex: 1, mr: 1 }}>
              {trip.title}
            </Typography>
            <StatusChip status={trip.status} />
          </Box>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOn fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {trip.destination}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarMonth fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AttachMoney fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                Budget: ${trip.budget.toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
      
      {(onEdit || onDelete) && (
        <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            sx={{
              bgcolor: 'background.paper',
              '&:hover': { bgcolor: 'background.paper' },
            }}
          >
            <MoreVert fontSize="small" />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            {onEdit && (
              <MenuItem onClick={handleEdit}>
                <ListItemIcon>
                  <Edit fontSize="small" />
                </ListItemIcon>
                <ListItemText>Edit</ListItemText>
              </MenuItem>
            )}
            {onDelete && (
              <MenuItem onClick={handleDelete}>
                <ListItemIcon>
                  <Delete fontSize="small" color="error" />
                </ListItemIcon>
                <ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText>
              </MenuItem>
            )}
          </Menu>
        </Box>
      )}
    </Card>
  );
}
