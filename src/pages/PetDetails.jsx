import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePets } from '../context/PetsContext';
import { Typography, Button, Card, CardMedia, CardContent, TextField, Box } from '@mui/material';

export default function PetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pets, toggleFavorite, favorites } = usePets();

  // Ensure pet exists
  const pet = pets.find(p => String(p.id) === id);
  if (!pet) return <Typography sx={{ m: 2 }}>Pet not found</Typography>;

  const isFav = favorites.includes(pet.id);

  return (
    <Card sx={{ maxWidth: 600, m: '20px auto', p: 2 }}>
      {pet.image && (
        <CardMedia
          component="img"
          height="300"
          image={pet.image}
          alt={pet.name}
        />
      )}
      <CardContent>
        <Typography variant="h4">{pet.name}</Typography>
        <Typography color="text.secondary">
          {pet.breed} • {pet.age} yr • {pet.gender}
        </Typography>
        <Typography sx={{ mt: 2 }}>{pet.description}</Typography>

        <Box sx={{ mt: 2 }}>
          <Button onClick={() => toggleFavorite(pet.id)} variant="outlined">
            {isFav ? 'Unfavorite' : 'Favorite'}
          </Button>
          <Button onClick={() => navigate(-1)} sx={{ ml: 2 }} variant="contained">
            Back
          </Button>
        </Box>

        <AdoptionForm pet={pet} />
      </CardContent>
    </Card>
  );
}

function AdoptionForm({ pet }) {
  const [name, setName] = React.useState('');
  const [experience, setExperience] = React.useState('');
  const [livingSituation, setLivingSituation] = React.useState('');
  const [commitment, setCommitment] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setExperience('');
      setLivingSituation('');
      setCommitment('');
    }, 500);
  };

  if (submitted)
    return (
      <Typography sx={{ mt: 2 }} color="green">
        Thanks! Your adoption request for {pet.name} has been recorded.
      </Typography>
    );

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ mt: 3, display: 'grid', gap: 2 }}
    >
      <Typography variant="h6">Adoption Questionnaire</Typography>

      <TextField
        label="Your Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <TextField
        label="Do you have prior experience with pets? (Yes/No, details)"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        multiline
        rows={2}
        required
      />

      <TextField
        label="Describe your living situation (House, Apartment, Backyard, etc.)"
        value={livingSituation}
        onChange={(e) => setLivingSituation(e.target.value)}
        multiline
        rows={2}
        required
      />

      <TextField
        label="How many hours per day can you dedicate to caring for this pet?"
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
        required
      />

      <Button type="submit" variant="contained">
        Submit Application
      </Button>
    </Box>
  );
}
