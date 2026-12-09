
import {
  and,
  eq,
  ilike,
  or,
} from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

// Tipo de nota basado en el esquema de Drizzle
export type Nota = typeof notas.$inferSelect;

// Escapar caracteres especiales para la búsqueda LIKE
function escaparBusqueda(texto: string): string {
  return texto.replace(/[\\%_]/g, "\\$&");
}

// Obtener notas y buscar por título o contenido
export async function obtenerNotas(busqueda = ""): Promise<Nota[]> {
  const termino = busqueda.trim();

  if (!termino) {
    return await db
      .select()
      .from(notas)
      .where(eq(notas.archivada, false));
  }

  const patron = `%${escaparBusqueda(termino)}%`;

  return await db
    .select()
    .from(notas)
    .where(
      and(
        eq(notas.archivada, false),
        or(
          ilike(notas.titulo, patron),
          ilike(notas.contenido, patron)
        )
      )
    );
}

// Obtener una nota por su ID
export async function obtenerNota(
  id: number
): Promise<Nota | undefined> {
  if (!Number.isInteger(id) || id <= 0) {
    return undefined;
  }

  const resultado = await db
    .select()
    .from(notas)
    .where(eq(notas.id, id))
    .limit(1);

  return resultado[0];
}

// Crear una nueva nota con ubicación opcional
export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  latitud?: number;
  longitud?: number;
}) {
  await db.insert(notas).values(datos);
}

// Actualizar una nota existente
export async function actualizarNota(
  id: number,
  datos: {
    titulo: string;
    contenido: string;
  }
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("El ID de la nota no es válido");
  }

  await db
    .update(notas)
    .set({
      titulo: datos.titulo,
      contenido: datos.contenido,
    })
    .where(eq(notas.id, id));
}

// Eliminar una nota por su ID
export async function borrarNota(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("El ID de la nota no es válido");
  }

  await db
    .delete(notas)
    .where(eq(notas.id, id));
}
