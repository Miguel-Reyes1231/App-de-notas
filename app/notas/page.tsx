
import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/notas";
import { TablaNotas } from "@/components/TablaNotas";

async function ListaNotas({
  searchParams,
}: {
  searchParams: PageProps<"/notas">["searchParams"];
}) {
  const parametros = await searchParams;
  const q = typeof parametros.q === "string" ? parametros.q : "";

  const notas = await obtenerNotas(q);

  return (
    <>
      {notas.length === 0 ? (
        <p className="mt-6 text-zinc-600">
          {q
            ? `No se encontraron notas para «${q}».`
            : "Todavía no hay notas."}
        </p>
      ) : (
        <TablaNotas notas={notas} />
      )}
    </>
  );
}

export default function NotasPage({
  searchParams,
}: PageProps<"/notas">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>

      <Link
        href="/notas/nueva"
        className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Nueva nota
      </Link>

      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
