import { Box, TextField, FormControl, Select, InputLabel, MenuItem, Button } from '@mui/material';
import React, { useState } from 'react'
import useHabitStore from '../store/store';

function AddHabbitForm() {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const { habits, addHabit } = useHabitStore();
 console.log("habbit", habits);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      addHabit(name, frequency);
      setName("");
    }
  }
  return <>
    <form onSubmit={handleSubmit}>
      <Box sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2
      }}>
        <TextField label="habit Name "
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder='enter habit name'
          fullWidth
        />
        <FormControl fullWidth>
          <InputLabel >Frequency</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={frequency}
            label="frequency"
            onChange={(e) => setFrequency(e.target.value as "daily" | "weekly")}
          >
            <MenuItem value={10}>daily</MenuItem>
            <MenuItem value={20}>Weekly</MenuItem>

          </Select>
        </FormControl>
        <Button variant='contained' color='primary' type='submit'>Add Habit</Button>

      </Box>
    </form>
  </>
}
export default AddHabbitForm
