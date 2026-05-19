import React from 'react'
import useHabitStore from './store/store'
import {Container, Box, Typography} from "@mui/material"
import AddHabbitForm from './components/add-habbit-form.tsx';
import HabbitList from './components/HabbitList.tsx';
function App() {
   const store= useHabitStore();
    console.log(store);
  return (

<Container>
<Box>
  <Typography variant='h2' component="h1" gutterBottom align='center'>
    Habbit Tracker

  </Typography>

<AddHabbitForm/>
<HabbitList/>
</Box>
</Container>

  )
}

export default App
