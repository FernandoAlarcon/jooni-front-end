import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { LocationForm } from '../LocationForm';
import { MemoryRouter } from 'react-router-dom';


// Mock del servicio para evitar llamadas reales
jest.mock('../../services/locationService', () => ({
  createLocation: jest.fn(() => Promise.resolve()),
}));

import { createLocation } from '../../services/locationService';

describe('LocationForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza el formulario con campos nombre y código', () => {
    render(
      <MemoryRouter>
        <LocationForm />
      </MemoryRouter>
    );
    expect(screen.getByLabelText(/Nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Código/i)).toBeInTheDocument();
  });

  test('muestra errores de validación si se envía vacío', async () => {
    render(
      <MemoryRouter>
        <LocationForm />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Crear ubicación/i }));

    expect(await screen.findByText(/El nombre es obligatorio/i)).toBeInTheDocument();
    expect(await screen.findByText(/El código es obligatorio/i)).toBeInTheDocument();
  });

  test('envía datos correctamente y muestra mensaje de éxito', async () => {
    render(
      <MemoryRouter>
        <LocationForm />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Nombre/i), { target: { value: 'Sede Central' } });
    fireEvent.change(screen.getByLabelText(/Código/i), { target: { value: 'SC001' } });

    fireEvent.click(screen.getByRole('button', { name: /Crear ubicación/i }));

    // Esperamos a que createLocation sea llamado
    await waitFor(() => {
    expect(createLocation).toHaveBeenCalled();
    });

    // Esperamos a ver el mensaje de éxito en pantalla
    expect(await screen.findByText(/Ubicación creada con éxito/i)).toBeInTheDocument();
  });
});
