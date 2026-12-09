
"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { crearNotaAction } from "@/app/notas/actions";

export function FormularioCrearNota() {
  const [estado, accion, pendiente] = useActionState(crearNotaAction, {
    error: null,
  });

  const [latitud, setLatitud] = useState<number | null>(null);
  const [longitud, setLongitud] = useState<number | null>(null);
  const [mensajeUbicacion, setMensajeUbicacion] = useState("");

  function obtenerUbicacion() {
    if (!navigator.geolocation) {
      setMensajeUbicacion(
        "Tu navegador no permite obtener la ubicación."
      );
      return;
    }

    setMensajeUbicacion("Obteniendo ubicación...");

    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        setLatitud(posicion.coords.latitude);
        setLongitud(posicion.coords.longitude);
        setMensajeUbicacion("Ubicación obtenida correctamente.");
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setMensajeUbicacion(
            "Debes permitir el acceso a tu ubicación."
          );
        } else {
          setMensajeUbicacion(
            "No fue posible obtener tu ubicación."
          );
        }
      }
    );
  }

  return (
    <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
      {estado.error && (
        <p
          role="alert"
          className="rounded border border-red-500 p-3 text-red-500"
        >
          {estado.error}
        </p>
      )}

      <input
        name="titulo"
        maxLength={255}
        placeholder="Título"
        className="rounded border p-2"
      />

      <textarea
        name="contenido"
        rows={5}
        placeholder="Contenido"
        className="rounded border p-2"
      />

      <input
        type="hidden"
        name="latitud"
        value={latitud ?? ""}
      />

      <input
        type="hidden"
        name="longitud"
        value={longitud ?? ""}
      />

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={obtenerUbicacion}
          className="self-start rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Obtener ubicación
        </button>
      </div>

      {mensajeUbicacion && (
        <p aria-live="polite" className="text-sm text-zinc-500">
          {mensajeUbicacion}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="self-start rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar"}
        </button>

        <Link
          href="/notas"
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
