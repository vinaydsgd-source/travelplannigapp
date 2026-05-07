'use client';

import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Add,
  Delete,
  DirectionsCar,
  Hotel,
  Restaurant,
  LocalActivity,
  ShoppingBag,
  MoreHoriz,
} from '@mui/icons-material';
import type { Expense, ExpenseCategory } from '@/models/types';

const categoryConfig: Record<ExpenseCategory, { icon: React.ReactNode; color: string; label: string }> = {
  transport: { icon: <DirectionsCar />, color: '#3b82f6', label: 'Transport' },
  accommodation: { icon: <Hotel />, color: '#8b5cf6', label: 'Accommodation' },
  food: { icon: <Restaurant />, color: '#f97316', label: 'Food' },
  activities: { icon: <LocalActivity />, color: '#22c55e', label: 'Activities' },
  shopping: { icon: <ShoppingBag />, color: '#ec4899', label: 'Shopping' },
  other: { icon: <MoreHoriz />, color: '#6b7280', label: 'Other' },
};

interface ExpenseTrackerProps {
  tripId: string;
  budget: number;
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id' | 'tripId'>) => void;
  onDeleteExpense: (id: string) => void;
}

export function ExpenseTracker({
  budget,
  expenses,
  onAddExpense,
  onDeleteExpense,
}: ExpenseTrackerProps) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('other');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - totalExpenses;
  const percentUsed = budget > 0 ? (totalExpenses / budget) * 100 : 0;

  const handleSubmit = () => {
    if (!amount || !description) return;
    onAddExpense({
      amount: parseFloat(amount),
      description,
      category,
      date,
    });
    setOpen(false);
    setAmount('');
    setDescription('');
    setCategory('other');
  };

  // Group expenses by category
  const expensesByCategory = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = { total: 0, items: [] };
    }
    acc[expense.category].total += expense.amount;
    acc[expense.category].items.push(expense);
    return acc;
  }, {} as Record<ExpenseCategory, { total: number; items: Expense[] }>);

  return (
    <Box>
      {/* Budget Overview */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Budget Overview
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Spent: ${totalExpenses.toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Budget: ${budget.toLocaleString()}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={Math.min(percentUsed, 100)}
              color={percentUsed > 100 ? 'error' : percentUsed > 80 ? 'warning' : 'primary'}
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Remaining
              </Typography>
              <Typography
                variant="h5"
                fontWeight={700}
                color={remaining < 0 ? 'error.main' : 'success.main'}
              >
                ${remaining.toLocaleString()}
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setOpen(true)}
            >
              Add Expense
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Expenses by Category */}
      <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
        Expenses by Category
      </Typography>
      {Object.entries(expensesByCategory).length > 0 ? (
        Object.entries(expensesByCategory).map(([cat, data]) => {
          const config = categoryConfig[cat as ExpenseCategory];
          return (
            <Card key={cat} sx={{ mb: 2 }}>
              <CardContent sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 1,
                      bgcolor: `${config.color}15`,
                      color: config.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {config.icon}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {config.label}
                    </Typography>
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    ${data.total.toLocaleString()}
                  </Typography>
                </Box>
                <List dense disablePadding>
                  {data.items.map((expense) => (
                    <ListItem
                      key={expense.id}
                      secondaryAction={
                        <IconButton
                          edge="end"
                          size="small"
                          onClick={() => onDeleteExpense(expense.id)}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      }
                      sx={{ px: 0 }}
                    >
                      <ListItemText
                        primary={expense.description}
                        secondary={expense.date}
                      />
                      <Chip
                        label={`$${expense.amount}`}
                        size="small"
                        sx={{ mr: 1 }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          );
        })
      ) : (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="text.secondary">
              No expenses recorded yet
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Add Expense Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Add Expense</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              InputProps={{ startAdornment: <Box sx={{ mr: 1 }}>$</Box> }}
              fullWidth
            />
            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
              >
                {Object.entries(categoryConfig).map(([key, config]) => (
                  <MenuItem key={key} value={key}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <ListItemIcon sx={{ minWidth: 'auto' }}>{config.icon}</ListItemIcon>
                      {config.label}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!amount || !description}>
            Add Expense
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
