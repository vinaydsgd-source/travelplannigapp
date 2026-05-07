'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Button,
  Collapse,
  IconButton,
} from '@mui/material';
import { Add, ExpandMore, ExpandLess } from '@mui/icons-material';
import { format } from 'date-fns';
import type { DayPlan, Activity } from '@/models/types';
import { ActivityCard } from './ActivityCard';
import { ActivityForm } from './ActivityForm';
import { useAppDispatch } from '@/store/hooks';
import { addActivity, updateActivity, deleteActivity } from '@/features/itinerary/itinerarySlice';
import type { ActivityFormData } from '@/utils/validations';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';

interface DayCardProps {
  dayPlan: DayPlan;
  dayNumber: number;
}

export function DayCard({ dayPlan, dayNumber }: DayCardProps) {
  const dispatch = useAppDispatch();
  const [expanded, setExpanded] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Activity | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const formatDayDate = (date: string) => format(new Date(date), 'EEEE, MMMM d');

  const handleAddActivity = async (data: ActivityFormData) => {
    setIsLoading(true);
    await dispatch(
      addActivity({
        dayPlanId: dayPlan.id,
        activity: data,
      })
    );
    setIsLoading(false);
    setFormOpen(false);
  };

  const handleEditActivity = async (data: ActivityFormData) => {
    if (!editingActivity) return;
    setIsLoading(true);
    await dispatch(
      updateActivity({
        dayPlanId: dayPlan.id,
        activityId: editingActivity.id,
        activity: data,
      })
    );
    setIsLoading(false);
    setEditingActivity(null);
  };

  const handleDeleteActivity = async () => {
    if (!deleteTarget) return;
    await dispatch(
      deleteActivity({
        dayPlanId: dayPlan.id,
        activityId: deleteTarget.id,
      })
    );
    setDeleteTarget(null);
  };

  return (
    <Card>
      <CardContent sx={{ p: 0 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            p: 2,
            bgcolor: 'action.hover',
            cursor: 'pointer',
          }}
          onClick={() => setExpanded(!expanded)}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              {dayNumber}
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                Day {dayNumber}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formatDayDate(dayPlan.date)}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {dayPlan.activities.length} {dayPlan.activities.length === 1 ? 'activity' : 'activities'}
            </Typography>
            <IconButton size="small">
              {expanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Box>
        </Box>

        <Collapse in={expanded}>
          <Box sx={{ p: 2 }}>
            {dayPlan.activities.length > 0 ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {dayPlan.activities.map((activity) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    onEdit={setEditingActivity}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </Box>
            ) : (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textAlign: 'center', py: 2 }}
              >
                No activities planned for this day
              </Typography>
            )}
            <Button
              variant="outlined"
              startIcon={<Add />}
              onClick={() => setFormOpen(true)}
              sx={{ mt: 2 }}
              fullWidth
            >
              Add Activity
            </Button>
          </Box>
        </Collapse>
      </CardContent>

      <ActivityForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleAddActivity}
        isLoading={isLoading}
      />

      <ActivityForm
        open={!!editingActivity}
        onClose={() => setEditingActivity(null)}
        onSubmit={handleEditActivity}
        activity={editingActivity || undefined}
        isLoading={isLoading}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Activity"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        confirmText="Delete"
        onConfirm={handleDeleteActivity}
        onCancel={() => setDeleteTarget(null)}
        isDestructive
      />
    </Card>
  );
}
