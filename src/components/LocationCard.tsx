import React from "react";
import { Paper, Typography } from "@mui/material";
import type { Location } from "../services/locationService";

const API_BASE_URL = "http://127.0.0.1:8000";

interface LocationCardProps {
  location: Location;
  onClick?: () => void;
}

export const LocationCard: React.FC<LocationCardProps> = ({ location, onClick }) => (
  <Paper onClick={onClick} sx={{ cursor: 'pointer', p: 2 }}>
    <Typography variant="h6">{location.name}</Typography>
    {/* <img
      src={location.image ? `${API_BASE_URL}/storage/${location.image}` : '/placeholder.png'}
      alt={location.name}
      style={{ width: '100%', height: 'auto' }}
    /> */}
  </Paper>
);
