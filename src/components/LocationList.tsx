import React, { useEffect, useState } from "react";
import { LocationCard } from "./LocationCard";
import { Loader } from "./Loader";
import type { Location } from "../services/locationService";
import { fetchLocations } from "../services/locationService";

export const LocationList: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({ name: "", code: "" });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(filters.name);

  useEffect(() => {
 
    const controller = new AbortController();
    const signal = controller.signal;

    const load = async () => {
      setLoading(true);
      setError(null);
      console.log("📥 [component] solicitando ubicaciones", { page, ...filters });

      try {
        // En el service, useMockOnFail = true por defecto -> devuelve mock si falla
        const data = await fetchLocations({ page, ...filters }, signal, true); 
        setLocations(data.results ?? []);
      } catch (err: any) { 
        setError(err?.message ?? "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    load();

    return () => {
      // cancelamos si el componente se desmonta o cambian filtros rápido
      controller.abort(); 
    }; 
  }, [page, filters, search]);

  // Mostrar loader / error visiblemente
  if (loading) return <Loader />;
  if (error) return <div className="text-red-600 p-4">Error: {error}</div>;

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input
            type="text"
            placeholder="Filtrar por nombre"
            value={filters.name}
            onChange={(e) => setFilters((f) => ({ ...f, name: e.target.value }))}
            className="border p-2 rounded text-black placeholder-gray-500 bg-white"
            style={{ color: 'black', backgroundColor: 'white' }}
          />

        <input
          type="text"
          placeholder="Filtrar por código"
          value={filters.code}
          onChange={(e) => setFilters((f) => ({ ...f, code: e.target.value }))}
          className="border p-2 rounded"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {locations.length === 0 ? (
          <div className="col-span-full p-4 text-center text-gray-600">No hay ubicaciones.</div>
        ) : (
          locations.map((location) => <LocationCard key={location.id} location={location} />)
        )}
      </div>

      <div className="mt-4 flex justify-between items-center">
        <button onClick={() => setPage((p) => Math.max(p - 1, 1))} className="px-3 py-1 border rounded">
          Anterior
        </button>
        <span>Página {page}</span>
        <button onClick={() => setPage((p) => p + 1)} className="px-3 py-1 border rounded">
          Siguiente
        </button>
      </div>
    </div>
  );
};
