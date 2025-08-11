import React, { useEffect, useState } from "react";
import { LocationCard } from "./LocationCard";
import { fetchLocations } from "../services/locationService";
import type { Location } from "../services/locationService";
import { useNavigate } from "react-router-dom"; 
import { LocationModal } from "./LocationModal";
import Grid from '@mui/material/Grid';
import * as Mui from '@mui/material';

import {
  Box,
  Button,
  CircularProgress, 
  Stack,
  TextField,
  Typography,
  Alert,
  Modal
} from "@mui/material";

export const LocationList: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({ name: "", code: "" });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedLocation, setSelectedLocation] = React.useState<Location | null>(null);
  const API_BASE_URL = "http://127.0.0.1:8000";

  const navigate = useNavigate();

  const [tempName, setTempName] = useState("");
  const [tempCode, setTempCode] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchLocations({ page, ...filters }, signal, true);
        setLocations(data.results ?? []);
        //setTotalPages(data.totalPages ?? 1);
      } catch (err: any) {
        setError(err?.message ?? "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    load();

    return () => controller.abort();
  }, [page, filters]);

  const handleSearch = () => {
    setFilters({ name: tempName.trim(), code: tempCode.trim() });
    setPage(1);
  };

  const handleOpenModal = (location: Location) => {
    setSelectedLocation(location);
  };

  const handleCloseModal = () => {
    setSelectedLocation(null);
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", p: 2 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
        <TextField
          label="Filtrar por nombre"
          value={tempName}
          onChange={(e) => setTempName(e.target.value)}
          size="small"
          sx={{
            flex: 1,
            backgroundColor: "#000", // fondo negro
            input: {
              color: "#fff",          // texto input blanco
              "&::placeholder": {
                color: "#bbb",        // placeholder gris claro
                opacity: 1,
              },
            },
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "#fff",  // borde blanco normal
              },
              "&:hover fieldset": {
                borderColor: "#fff",  // borde blanco al hover
              },
              "&.Mui-focused fieldset": {
                borderColor: "#fff",  // borde blanco al foco
              },
            },
            "& label": {
              color: "#fff",           // label blanco normal
              "&.Mui-focused": {
                color: "#fff",         // label blanco al foco
              },
            },
          }}
        />

        {/* Si quieres activar filtro por código, descomenta este input */}
        {/* <TextField
          label="Filtrar por código"
          value={tempCode}
          onChange={(e) => setTempCode(e.target.value)}
          size="small"
          sx={{ flex: 1 }}
        /> */}
        <Button
          variant="contained"
          onClick={handleSearch}
          sx={{
            backgroundColor: "#000",
            color: "#fff",
            "&:hover": {
              backgroundColor: "#222",
            },
          }}
        >
          Buscar
        </Button>

        <Button
          variant="outlined"
          onClick={() => navigate("/new")}
          sx={{
            borderColor: "#000",
            color: "#000",
            "&:hover": {
              backgroundColor: "#000",
              color: "#fff",
              borderColor: "#000",
            },
          }}
        >
          Nueva ubicación
        </Button>

      </Stack>

      {loading && (
        <Box textAlign="center" my={4}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!loading && locations.length === 0 && (
        <Typography textAlign="center" color="text.secondary" mb={2}>
          No hay ubicaciones.
        </Typography>
      )}

      <Mui.Grid container spacing={3}>
        {locations.map((location) => (
          <Grid
            key={location.id}
            {...{ item: true, xs: 12, sm: 6, md: 4 }}
          >
            <LocationCard location={location} onClick={() => handleOpenModal(location)} />
          </Grid>
        ))}
      </Mui.Grid>


      <Stack
        direction="row"
        spacing={2}
        justifyContent="center"
        alignItems="center"
        mt={4}
      >
        <Button
          variant="contained"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page <= 1 || loading}
          sx={{
            backgroundColor: "#000",
            color: "#fff",
            "&:hover": {
              backgroundColor: "#222",
            },
          }}
        >
          Anterior
        </Button>

        <Typography sx={{ mx: 2, fontWeight: "bold" }}>
          Página {page}
        </Typography>

        <Button
          variant="contained"
          onClick={() => setPage((p) => p + 1)} 
          sx={{
            backgroundColor: "#000",
            color: "#fff",
            "&:hover": {
              backgroundColor: "#222",
            },
          }}
        >
          Siguiente
        </Button>

      </Stack>


      <LocationModal
        open={!!selectedLocation}
        onClose={handleCloseModal}
        selectedLocation={selectedLocation}
        apiBaseUrl={API_BASE_URL}
      />


 
    </Box>
  );
};
