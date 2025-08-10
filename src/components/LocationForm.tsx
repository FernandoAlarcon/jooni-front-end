// src/components/LocationForm.tsx
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createLocation } from "../services/locationService";

const schema = z.object({
  name: z.string().min(3, "El nombre debe tener mínimo 3 caracteres"),
  code: z.string().min(2, "El código debe tener mínimo 2 caracteres"),
});

type FormData = z.infer<typeof schema>;

export const LocationForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<FormData>({
      resolver: zodResolver(schema),
    });

  const onSubmit = async (data: FormData) => {
    await createLocation(data);
    reset();
    alert("Sede creada correctamente");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>Nombre</label>
        <input {...register("name")} />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
      </div>
      <div>
        <label>Código</label>
        <input {...register("code")} />
        {errors.code && <p className="text-red-500">{errors.code.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Guardando..." : "Crear Sede"}
      </button>
    </form>
  );
};
