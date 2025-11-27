import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePets } from '../context/PetsContext'
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  CardActions,
  Button,
  Snackbar,
  Alert
} from '@mui/material'
import { Star, StarBorder } from '@mui/icons-material'

export default function PetCard({ pet }) {
  const { favorites, toggleFavorite } = usePets()
  const isFav = favorites.includes(pet.id)

  // State for Adopt Me feature
  const [adopted, setAdopted] = useState(false)
  const [openSnackbar, setOpenSnackbar] = useState(false)

  const handleAdopt = () => {
    setAdopted(true)
    setOpenSnackbar(true)
  }

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false)
  }

  return (
    <>
      <Card>
        <CardMedia component="img" height="180" image={pet.image} alt={pet.name} />
        <CardContent>
          <Typography variant="h6">{pet.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {pet.breed} • {pet.age} yr
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            {pet.description}
          </Typography>
        </CardContent>
        <CardActions>
          <IconButton onClick={() => toggleFavorite(pet.id)} aria-label="favorite">
            {isFav ? <Star color="warning" /> : <StarBorder />}
          </IconButton>
          <Button size="small" component={Link} to={`/pets/${pet.id}`}>
            View Details
          </Button>
          {!adopted ? (
            <Button size="small" color="success" onClick={handleAdopt}>
              Adopt Me
            </Button>
          ) : (
            <Typography variant="body2" color="green" sx={{ ml: 1 }}>
              ✅ Adopted
            </Typography>
          )}
        </CardActions>
      </Card>

      {/* Snackbar for success message */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          Successfully Adopted {pet.name} 🎉
        </Alert>
      </Snackbar>
    </>
  )
}
