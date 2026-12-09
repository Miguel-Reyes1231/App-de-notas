
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { obtenerNota } from "@/lib/notas";
import { actualizarNotaAction } from "@/app/notas/actions";

async function FormularioEditar({
  params,
}: {
  params: PageProps<"/notas/[id]/editar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Editar nota</h1>

      <form
        action={actualizarNotaAction}
        className="mt-4 flex max-w-xl flex-col gap-4"
      >
        <input type="hidden" name="id" value={nota.id} />

        <input
          type="text"
          name="titulo"
          defaultValue={nota.titulo}
          required
          maxLength={255}
          placeholder="Título"
          className="rounded-lg border p-3"
        />

        <textarea
          name="contenido"
          defaultValue={nota.contenido}
          required
          rows={5}
          placeholder="Contenido"
          className="rounded-lg border p-3"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Guardar cambios
          </button>

          <Link
            href={`/notas/${nota.id}`}
            className="rounded-lg border px-4 py-2 hover:bg-zinc-100"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </main>
  );
}

export default function EditarNotaPage({
  params,
}: PageProps<"/notas/[id]/editar">) {
  return (
    <Suspense fallback={<p className="p-4">Cargando nota...</p>}>
      <FormularioEditar params={params} />
    </Suspense>
  );
}
