import React from 'react'
import { usePets } from '../context/PetsContext'
import PetCard from '../components/PetCard'
import { Grid, Typography } from '@mui/material'

export default function Favorites() {
  const { pets, favorites } = usePets()
  const favPets = pets.filter(p => favorites.includes(p.id))

  if (!favPets.length) return <Typography>No favorites yet. Add some pets!</Typography>

  return (
    <Grid container spacing={2}>
      {favPets.map(p => (
        <Grid item xs={12} md={4} key={p.id}>
          <PetCard pet={p} />
        </Grid>
      ))}
    </Grid>
  )
}
