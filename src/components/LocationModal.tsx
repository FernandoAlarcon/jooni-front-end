import React from "react";
import { Modal, Box, Typography, Button } from "@mui/material";

interface LocationModalProps {
  open: boolean;
  onClose: () => void;
  selectedLocation: {
    name: string;
    code: string;
    image?: string | null;
  } | null;
  apiBaseUrl: string;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  open,
  onClose,
  selectedLocation,
  apiBaseUrl,
}) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          maxWidth: 400,
          width: "90%",
          borderRadius: 2,
          outline: "none",
          color: "text.primary",
        }}
      >
        {selectedLocation && (
          <>
            <Typography variant="h5" mb={2} sx={{ color: "black" }}>
              {selectedLocation.name}
            </Typography>

            {selectedLocation.image && (
              <img
                src={`${apiBaseUrl}/storage/${selectedLocation.image}`}
                alt={selectedLocation.name}
                style={{
                  width: "100%",
                  maxHeight: 200,
                  objectFit: "contain",
                  marginBottom: 16,
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            )}

            <Typography variant="body1" mb={1} sx={{ color: "black" }}>
              <strong>Código:</strong> {selectedLocation.code}
            </Typography>

            <Button
              variant="contained"
              onClick={onClose}
              fullWidth
              sx={{
                backgroundColor: "black",
                "&:hover": { backgroundColor: "#222" },
              }}
            >
              Cerrar
            </Button>
          </>
        )}
      </Box>
    </Modal>
  );
};
