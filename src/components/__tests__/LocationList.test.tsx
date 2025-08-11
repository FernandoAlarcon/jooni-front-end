import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LocationList } from "../LocationList";
import * as locationService from "../../services/locationService";
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';


const mockLocations = [
  { id: 1, name: "Loc 1", code: "C1" },
  { id: 2, name: "Loc 2", code: "C2" },
];

// Mock del fetchLocations
jest.spyOn(locationService, "fetchLocations").mockImplementation(
  async (params: any, signal: any, useMock: any) => {
    // Simula paginación y filtro simple
    const { page, name } = params;
    let results = mockLocations;
    if (name) results = results.filter((loc) => loc.name.includes(name));
    return {
      results: results.slice((page - 1) * 10, page * 10),
      totalPages: 1,
    };
  }
);

describe("LocationList", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("muestra loading y luego las ubicaciones", async () => {
    render(
        <MemoryRouter>
            <LocationList />
        </MemoryRouter>
    );
    expect(screen.getByRole("progressbar")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getAllByText(/Loc/).length).toBeGreaterThan(0);
    });
  });

  test("muestra mensaje si no hay ubicaciones", async () => {
    (locationService.fetchLocations as jest.Mock).mockResolvedValueOnce({
      results: [],
      totalPages: 1,
    });

    render(
        <MemoryRouter>
            <LocationList />
        </MemoryRouter>
    );
    await waitFor(() => {
      expect(screen.getByText(/No hay ubicaciones/i)).toBeInTheDocument();
    });
  });

  test("muestra error si fetchLocations falla", async () => {
    (locationService.fetchLocations as jest.Mock).mockRejectedValueOnce(
      new Error("Fallo de red")
    );

    render(
        <MemoryRouter>
            <LocationList />
        </MemoryRouter>
    );
    await waitFor(() => {
      expect(screen.getByText(/Fallo de red/i)).toBeInTheDocument();
    });
  });

  test("permite filtrar ubicaciones por nombre", async () => {
    render(
        <MemoryRouter>
            <LocationList />
        </MemoryRouter>
    );
    const input = screen.getByLabelText(/Filtrar por nombre/i);
    const btnBuscar = screen.getByRole("button", { name: /Buscar/i });

    // Escribe en el input y hace click en buscar
    await userEvent.type(input, "1");
    fireEvent.click(btnBuscar);

    // Espera que se filtre y muestre solo la loc 1
    await waitFor(() => {
      expect(screen.getByText("Loc 1")).toBeInTheDocument();
      expect(screen.queryByText("Loc 2")).not.toBeInTheDocument();
    });
  });

  test("funcionan los botones de paginacion", async () => {
    render(
        <MemoryRouter>
            <LocationList />
        </MemoryRouter>
    );
    await waitFor(() => screen.getByText("Loc 1"));

    const btnSiguiente = screen.getByRole("button", { name: /Siguiente/i });
    const btnAnterior = screen.getByRole("button", { name: /Anterior/i });

    // Botón anterior deshabilitado en página 1
    expect(btnAnterior).toBeDisabled();

    // Al hacer click en siguiente, cambia la página
    fireEvent.click(btnSiguiente);
    await waitFor(() => {
      expect(screen.getByText(/Página 2/i)).toBeInTheDocument();
    });

    // Ahora anterior debe habilitarse
    expect(btnAnterior).not.toBeDisabled();
  });

  test("abre y cierra modal al hacer click en LocationCard", async () => {
        render(
            <MemoryRouter>
                <LocationList />
            </MemoryRouter>
        );
        await waitFor(() => screen.getByText("Loc 1"));

        const cards = screen.getAllByRole("button");
        fireEvent.click(cards[0]);

        const locationName = await screen.findByText("Loc 1");
        expect(locationName).toBeInTheDocument();

        // Opción 1: Click en backdrop para cerrar
        const backdrop = document.querySelector('[role="presentation"]');
        if (backdrop) {
            fireEvent.click(backdrop);
        } else {
            // Si no hay backdrop, intenta tecla Escape
            fireEvent.keyDown(document, { key: "Escape", code: "Escape" });
        }

        await waitFor(() => {
            expect(screen.queryByText(/Detalles/i)).not.toBeInTheDocument();
        });
    });


});
