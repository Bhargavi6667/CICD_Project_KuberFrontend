import React from 'react';
import "./About.css";
import { Typography, List, ListItem, ListItemText } from '@mui/material';

export default function About() {
  return (
    <div className="page-section">
      <Typography variant="h4" gutterBottom>About PawfectHome</Typography>

      <Typography sx={{ mt: 2 }}>
        Welcome to <b>PawfectHome</b> — a place where tails wag, purrs echo, and feathers flutter.  
        Our mission is simple: to help every pet find their forever home filled with love and care.
      </Typography>

      <Typography variant="h5" sx={{ mt: 3, mb: 1 }}>How It Works</Typography>
      <List>
        <ListItem>
          <ListItemText primary="Browse our collection of pets from different categories — dogs, cats, birds, and even fish." />
        </ListItem>
        <ListItem>
          <ListItemText primary="Save your favorites to keep track of the ones that stole your heart." />
        </ListItem>
        <ListItem>
          <ListItemText primary="Submit an adoption request with a simple form (mock demo only)." />
        </ListItem>
      </List>

      <Typography sx={{ mt: 2 }}>
        This project is built with <b>React</b>, designed as a demo adoption platform.  
        While it doesn’t connect to a live backend, it’s built to showcase how a real adoption system can look and feel.
      </Typography>
    </div>
  );
}
