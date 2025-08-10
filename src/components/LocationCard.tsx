import React from "react";
import type { Location } from "../services/locationService";

export const LocationCard: React.FC<{ location: Location }> = ({ location }) => {
  return (
    <div className="p-4 border rounded shadow-sm">
      <h3 className="font-semibold">{location.name}</h3>
      <p className="text-sm text-gray-600">{location.code}</p>
    </div>
  );
};
