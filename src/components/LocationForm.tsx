import React , {useState} from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createLocation } from "../services/locationService";
import type { CreateLocationDTO } from "../services/locationService";
import { useNavigate } from "react-router-dom"; 
 
import { Link as RouterLink } from "react-router-dom";

import {
  Box,
  Button,
  TextField,
  Alert,
  CircularProgress,
  Stack,
  Typography,
  InputAdornment,
  Paper,
} from "@mui/material";

import LocationCityIcon from "@mui/icons-material/LocationCity";
import CodeIcon from "@mui/icons-material/Code";

const schema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  code: z.string().min(1, "El código es obligatorio"),
});

type FormValues = z.infer<typeof schema>;

interface LocationFormProps {
  onSuccess?: () => void;
}

export const LocationForm: React.FC<LocationFormProps> = ({ onSuccess }) => {

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const [feedback, setFeedback] = React.useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  type ExtendedFormValues = FormValues & { image?: FileList };

  const onSubmit = async (data: ExtendedFormValues) => {
    try {
        setFeedback({ type: null, message: "" });
        
        // Crear FormData para enviar multipart/form-data
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("code", data.code);
        
        if (data.image && data.image.length > 0) {
          formData.append("image", data.image[0]); // solo primer archivo
        }

        console.log('formData')
        console.log({formData})

        await createLocation(formData); // ahora recibe FormData
        setFeedback({ type: "success", message: "Ubicación creada con éxito" });
        reset();
        setSelectedFile(null);
        onSuccess?.();
    } catch {
      setFeedback({ type: "error", message: "Error al crear la ubicación" });
    }
  };

  // Para mostrar preview simple de la imagen
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <Paper
        elevation={8}
        sx={{
          maxWidth: 460,
          mx: "auto",
          p: 5,
          borderRadius: 4,
          bgcolor: "#121212", // fondo negro oscuro
          boxShadow: "0 10px 25px rgba(0,0,0,0.9)",
          color: "#fff", // texto blanco por defecto
        }}
      >
        <Typography
          variant="h5"
          component="h2"
          mb={4}
          fontWeight={700}
          color="inherit" // hereda blanco
          textAlign="center"
        >
          Crear Nueva Ubicación
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack spacing={4}>

            {feedback.type && (
              <Alert
                severity={feedback.type}
                variant="filled"
                sx={{ mb: 2 }}
              >
                {feedback.message}
              </Alert>
            )}

            <TextField
              label="Nombre"
              variant="outlined"
              fullWidth
              {...register("name")}
              error={!!errors.name}
              helperText={errors.name?.message}
              autoComplete="off"
              InputLabelProps={{ style: { color: '#bbb' } }}
              InputProps={{
                style: { color: '#eee' },
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationCityIcon color={errors.name ? "error" : "primary"} />
                  </InputAdornment>
                )
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: 'rgba(255,255,255,0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: '#fff',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#fff',
                  },
                },
                mb: 2,
              }}
            />

            <TextField
              label="Código"
              variant="outlined"
              fullWidth
              {...register("code")}
              error={!!errors.code}
              helperText={errors.code?.message}
              autoComplete="off"
              InputLabelProps={{ style: { color: '#bbb' } }}
              InputProps={{
                style: { color: '#eee' },
                startAdornment: (
                  <InputAdornment position="start">
                    <CodeIcon color={errors.code ? "error" : "primary"} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: 'rgba(255,255,255,0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: '#fff',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#fff',
                  },
                },
                mb: 2,
              }}
            />

            {/* Input archivo */}
            <Button
              variant="outlined"
              component="label"
              sx={{
                color: '#eee',
                borderColor: 'rgba(255,255,255,0.4)',
                '&:hover': {
                  borderColor: '#fff',
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              {selectedFile ? selectedFile.name : "Seleccionar imagen"}
              <input
                type="file"
                accept="image/*"
                hidden 
                onChange={handleFileChange}
              />
            </Button>

            {/* Preview de imagen */}
            {selectedFile && (
              <Box
                component="img"
                src={URL.createObjectURL(selectedFile)}
                alt="Preview"
                sx={{
                  width: "100%",
                  maxHeight: 200,
                  objectFit: "contain",
                  borderRadius: 1,
                  border: "1px solid rgba(255,255,255,0.3)",
                  mt: 1,
                }}
              />
            )}

            <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting}
                sx={{
                  fontWeight: 700,
                  textTransform: "none",
                  borderRadius: 3,
                  backgroundColor: "#000",
                  color: "#fff",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.4), 0 0 20px rgba(0,0,0,0.15)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#222",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.7), 0 0 30px rgba(0,0,0,0.25)",
                    transform: "translateY(-2px)",
                  },
                }}
                startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
              >
                {isSubmitting ? "Guardando..." : "Crear ubicación"}
              </Button>

              <Button
                onClick={() => navigate("/")}
                variant="outlined"
                sx={{
                  fontWeight: 700,
                  textTransform: "none",
                  borderRadius: 3,
                  borderColor: "#fff",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#fff",
                    color: "#000",
                    borderColor: "#fff",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Mis ubicaciones
              </Button>
            </Stack>
          </Stack>
        </Box>
    </Paper>

  );
};
