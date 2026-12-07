
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = {
  id: number;
  titulo: string;
  contenido: string;
  creadaEn: Date;
  archivada: boolean;
};

export async function obtenerNotas(): Promise<Nota[]> {
  return await db.select().from(notas);
}

export async function obtenerNota(
  id: number
): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;

  const resultado = await db
    .select()
    .from(notas)
    .where(eq(notas.id, id))
    .limit(1);

  return resultado[0];
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
}) {
  await db.insert(notas).values(datos);
}
