import axios from "axios";


/**
 * fetchLocations
 * - params: filtros/paginación
 * - signal: AbortSignal para cancelar la petición si el componente se desmonta
 * - useMockOnFail: si true y hay error de red, devuelve datos mock para pruebas.
 */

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

export interface CreateLocationDTO {
  name: string;
  code: string;
  image: string;
}

const API_BASE_URL = "http://127.0.0.1:8000";
const API_KEY = "locations-manager";  // tu clave API secreta

export const createLocation = async (data: FormData): Promise<void> => {
  try {
    const res = await axios.post(`${API_BASE_URL}/api/v1/locations`, data , {
      headers: {
        'X-API-KEY': API_KEY
      } 
    });
    return res.data.data; // Laravel Resource devuelve { data: {...} }
  } catch (err: any) {
    console.error("❌ [service] createLocation error:", err?.message ?? err);
    throw err;
  }
}

export async function fetchLocations(
  params: FetchLocationsParams = {},
  signal?: AbortSignal,
  useMockOnFail = true
): Promise<FetchLocationsResponse> { 

  try {
    const res = await axios.get(`${API_BASE_URL}/api/v1/locations`, {
      params,
      signal,
      headers: {
        'X-API-KEY': API_KEY
      }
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
