
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { obtenerNota } from "@/lib/notas";
import { borrarNotaAction } from "@/app/notas/actions";

async function ConfirmarBorrado({
  params,
}: {
  params: PageProps<"/notas/[id]/borrar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Borrar nota</h1>

      <p className="mt-4">
        ¿Estás seguro de que deseas borrar esta nota?
      </p>

      <div className="mt-4 rounded-lg border p-4">
        <h2 className="text-xl font-semibold">{nota.titulo}</h2>
        <p className="mt-2">{nota.contenido}</p>
      </div>

      <form action={borrarNotaAction} className="mt-6 flex gap-3">
        <input type="hidden" name="id" value={id} />

        <button
          type="submit"
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Confirmar borrado
        </button>

        <Link
          href={`/notas/${id}`}
          className="rounded-lg border px-4 py-2 hover:bg-zinc-100"
        >
          Cancelar
        </Link>
      </form>
    </main>
  );
}

export default function BorrarNotaPage({
  params,
}: PageProps<"/notas/[id]/borrar">) {
  return (
    <Suspense fallback={<p className="p-4">Cargando nota...</p>}>
      <ConfirmarBorrado params={params} />
    </Suspense>
  );
}
