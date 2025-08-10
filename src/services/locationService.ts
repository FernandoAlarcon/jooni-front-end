import axios from "axios";

export interface Location {
  id: number;
  name: string;
  code: string;
  image?: string;
}

export interface FetchLocationsParams {
  page?: number;
  name?: string;
  code?: string;
}

export interface FetchLocationsResponse {
  results: Location[];
  total?: number;
  page?: number;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

/**
 * fetchLocations
 * - params: filtros/paginación
 * - signal: AbortSignal para cancelar la petición si el componente se desmonta
 * - useMockOnFail: si true y hay error de red, devuelve datos mock para pruebas.
 */
export async function fetchLocations(
  params: FetchLocationsParams = {},
  signal?: AbortSignal,
  useMockOnFail = true
): Promise<FetchLocationsResponse> {
  console.log("📡 [service] fetchLocations ->", params);

  try {
    const res = await axios.get(`${API_BASE_URL}/api/v1/locations`, {
      params,
      signal
    });

    const apiData = res.data;

    return {
      results: apiData.data ?? [],
      total: apiData.meta?.total ?? 0,
      page: apiData.meta?.current_page ?? 1
    };

  } catch (err: any) {
    console.error("❌ [service] fetchLocations error:", err?.message ?? err);

    if (useMockOnFail) {
      console.warn("⚠️ [service] usando datos MOCK por fallo en la API (solo dev).");
      const mockResults: Location[] = Array.from({ length: 9 }).map((_, i) => ({
        id: i + 1,
        name: `Sede Mock ${i + 1}`,
        code: `LOC${String(i + 1).padStart(3, "0")}`,
        image: "",
      }));
      return { results: mockResults, total: mockResults.length, page: params.page ?? 1 };
    }

    throw err;
  }
}
