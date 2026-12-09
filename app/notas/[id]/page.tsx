
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { obtenerNota } from "@/lib/notas";

async function Detalle({
  params,
}: {
  params: PageProps<"/notas/[id]">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-bold">{nota.titulo}</h1>

      <p className="mt-2">{nota.contenido}</p>

      <p className="mt-2 text-sm text-zinc-500">
        {new Date(
          nota.creadaEn.getUTCFullYear(),
          nota.creadaEn.getUTCMonth(),
          nota.creadaEn.getUTCDate()
        ).toLocaleDateString("es-MX", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/notas/${id}/editar`}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Editar
        </Link>

        <Link
          href={`/notas/${id}/borrar`}
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Borrar
        </Link>

        <Link
          href="/notas"
          className="rounded-lg border px-4 py-2 hover:bg-zinc-100"
        >
          Volver a notas
        </Link>
      </div>
    </>
  );
}

export default function NotaPage({
  params,
}: PageProps<"/notas/[id]">) {
  return (
    <main className="break-words p-4 md:p-8">
      <Suspense fallback={<p>Cargando nota...</p>}>
        <Detalle params={params} />
      </Suspense>
    </main>
  );
}
