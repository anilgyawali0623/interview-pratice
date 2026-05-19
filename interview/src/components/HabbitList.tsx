import { Box, Button, Grid, LinearProgress, Paper, Typography } from '@mui/material'
import React, { use } from 'react'
import useHabitStore, { Habit } from '../store/store';
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import DeleteIcon from "@mui/icons-material/Delete"
function HabbitList() {
    const { habits, removeHabit, toggleHabit } = useHabitStore();
    const today = new Date().toISOString().split("T")[0];
    const getStreak = (habit: Habit) => {
        let streak = 0;
        const currentDate = new Date();
        while (true) {
            if (habit.completedDates.includes(currentDate.toISOString().split("T")[0])) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);
            }
            else {
                break;
            }
        }
        return streak;

    }

    return <>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>
            {habits.map((habit) => (

                <Paper key={habit.id} sx={{ p: 2 }}>
                    <Grid container alignItems="center" >

                        <Grid xs={12} md={6}>
                            <Typography variant='h6' component="h2">
                                {habit.name}
                            </Typography>
                            <Typography variant='h6' component="h2">
                                {habit.frequency}
                            </Typography>
                        </Grid>

                        <Grid xs={12} md={6}>
                            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
                                <Button variant='outlined' color={
                                    habit.completedDates.includes(today) ? "success" : "primary"
                                }
                                    onClick={() => toggleHabit(habit.id, today)}
                                    startIcon={<CheckCircleIcon />}>
                                    Mark as Completed
                                </Button>

                                <Button variant='outlined' color='error' fullWidth
                                    startIcon={<DeleteIcon />}
                                    onClick={() => removeHabit(habit.id)}
                                >
                                    Mark as Completed
                                </Button>
                            </Box>
                        </Grid>

                    </Grid>
                    <Box sx={{ mt: 2 }}>
                        <Typography variant='body2' color="textSecondary">
                            current Streak:{(getStreak(habit)/30)*100} days
                        </Typography>
                        <LinearProgress variant='determinate' value={50} />

                    </Box>

                </Paper>
            ))}

        </Box>
    </>
}

export default HabbitList
