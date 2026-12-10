import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildSpanishPageMetadata } from "@/lib/es-pages";

export const metadata = buildSpanishPageMetadata({
  enPath: "/listings",
  esPath: "/es/propiedades",
  title: "Propiedades",
  description: "Casas a la venta, próximamente.",
});

export default function PropiedadesPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-24 sm:py-32 text-center">
      <p className="label-tag label-tag--accent mb-3">Próximamente</p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        Muy pronto, casas a la venta en tiempo real
      </h1>
      <p className="mt-4 text-muted leading-relaxed">
        Esta página se conectará directamente con los datos del MLS. Mientras tanto, comuníquese conmigo y
        le envío exactamente lo que se ajuste a lo que busca.
      </p>
      <Link
        href="/es/contacto"
        className="mt-8 inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
      >
        Comuníquese conmigo <ArrowRight size={16} />
      </Link>
    </div>
  );
}
