
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  crearNota,
  actualizarNota,
  obtenerNota,
  borrarNota,
} from "@/lib/notas";

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

const esquemaCoordenadas = z.object({
  latitud: z.preprocess(
    (valor) => valor === "" || valor === null ? undefined : Number(valor),
    z.number().finite().min(-90).max(90).optional()
  ),
  longitud: z.preprocess(
    (valor) => valor === "" || valor === null ? undefined : Number(valor),
    z.number().finite().min(-180).max(180).optional()
  ),
});

// Acción para crear una nota
export async function crearNotaAction(
  _estado: { error: string | null },
  formData: FormData
): Promise<{ error: string | null }> {
  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });

  if (!resultado.success) {
    return {
      error: resultado.error.issues[0].message,
    };
  }

  const coordenadas = esquemaCoordenadas.safeParse({
    latitud: formData.get("latitud"),
    longitud: formData.get("longitud"),
  });

  if (!coordenadas.success) {
    return {
      error: "Las coordenadas de ubicación no son válidas.",
    };
  }

  await crearNota({
    ...resultado.data,
    ...coordenadas.data,
  });

  revalidatePath("/notas");
  redirect("/notas");
}

// Acción para actualizar una nota
export async function actualizarNotaAction(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("El identificador de la nota no es válido");
  }

  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });

  if (!resultado.success) {
    throw new Error(resultado.error.issues[0].message);
  }

  const notaExistente = await obtenerNota(id);

  if (!notaExistente) {
    throw new Error("La nota no existe");
  }

  await actualizarNota(id, resultado.data);

  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);

  redirect(`/notas/${id}`);
}

// Acción para borrar una nota
export async function borrarNotaAction(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("El identificador de la nota no es válido");
  }

  const notaExistente = await obtenerNota(id);

  if (!notaExistente) {
    throw new Error("La nota no existe");
  }

  await borrarNota(id);

  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);

  redirect("/notas");
}
