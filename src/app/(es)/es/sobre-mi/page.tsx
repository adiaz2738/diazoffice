import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildSpanishPageMetadata } from "@/lib/es-pages";

export const metadata = buildSpanishPageMetadata({
  enPath: "/about",
  esPath: "/es/sobre-mi",
  title: "Sobre mí",
  description: `Sobre ${siteConfig.name}, REALTOR® en el condado de Monterey. Atiende en español y en inglés.`,
});

export default function SobreMiPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-20">
      <p className="label-tag label-tag--accent mb-3">Sobre mí</p>
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        <Image
          src="/images/about/anthony-headshot.jpg"
          alt="Anthony Diaz"
          width={180}
          height={180}
          className="rounded-full object-cover shrink-0 ring-[3px] ring-kw-red ring-offset-4 ring-offset-paper"
        />
        <div className="hidden sm:block w-px self-stretch bg-line" aria-hidden />
        <div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Anthony Diaz</h1>
          <p className="label-tag label-tag--accent mt-3">REALTOR® | {siteConfig.dre}</p>
          <p className="mt-2 text-muted">{siteConfig.brokerage}</p>
          <div className="mt-4 h-0.5 w-8 bg-kw-red" aria-hidden />
          <p className="mt-4 text-sm text-muted">
            {siteConfig.phone}
            <span className="mx-2 text-line">|</span>
            {siteConfig.email}
            <span className="mx-2 text-line">|</span>
            {siteConfig.url.replace("https://", "")}
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink/90">
        <p>
          Soy una persona analítica. Me gustan los números, conozco los contratos, y lo que de verdad me
          atrae de este trabajo son las relaciones: cómo una transacción avanza de una oferta a una venta
          cerrada. Me tomo en serio proteger a mis clientes. Que conozcan sus opciones, detectar lo que se
          les podría pasar y asegurarme de que se sientan seguros de que están haciendo las cosas bien.
        </p>
        <p>
          Cuando trabajo con vendedores, no le doy un número el primer día. Primero voy a ver la casa y
          conozco su situación, y luego hago la tarea: ventas comparables, condiciones del mercado y lo que
          de verdad está moviendo el valor en su calle ahora. La segunda vez que hablamos, le explico un
          rango de precio real, respaldado por lo que encontré, no una suposición.
        </p>
        <p>
          Con los compradores, me aseguro de que entienda lo que está pasando en el mercado y qué esperar en
          cada paso, para que el proceso se sienta menos como una sorpresa y más como algo para lo que está
          preparado. Comprar una casa ya es bastante complicado sin sentirse a oscuras.
        </p>
        <p>
          También trabajo con fluidez en español. Más o menos la mitad de mis clientes hablan español como
          primer idioma, y eso no debería ser la razón por la que alguien se sienta menos informado sobre la
          decisión financiera más grande de su vida.
        </p>
      </div>

      <div className="mt-12">
        <p className="label-tag mb-4">Agencia</p>
        <div className="flex flex-wrap items-center gap-8">
          <Image
            src="/images/about/kw-coastal-estates-logo.png"
            alt="Keller Williams Coastal Estates"
            width={200}
            height={40}
            className="h-10 w-auto"
          />
          <Image
            src="/images/about/mpht-logo.png"
            alt="Monterey Peninsula Home Team"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
        </div>
      </div>

      <div className="mt-12 border border-line p-8 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
        <div>
          <p className="font-medium">¿Tiene una pregunta sobre una propiedad, o simplemente curiosidad sobre un lugar?</p>
          <p className="text-muted text-sm mt-1">Respondo los dos tipos de mensajes.</p>
        </div>
        <Link
          href="/es/contacto"
          className="inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors shrink-0"
        >
          Comuníquese conmigo <ArrowRight size={16} />
        </Link>
      </div>

      <p className="mt-6 text-sm text-muted">
        ¿Ya trabajó conmigo? Una breve{" "}
        <a
          href={siteConfig.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-kw-red underline-offset-2 hover:text-kw-red"
        >
          reseña en Google
        </a>{" "}
        ayuda a otros compradores y vendedores a encontrarme, y leo cada una.
      </p>

      <p className="mt-3 text-sm text-muted">
        ¿Primero tiene una pregunta rápida?{" "}
        <Link
          href="/es/preguntas-frecuentes"
          className="underline decoration-kw-red underline-offset-2 hover:text-kw-red"
        >
          Preguntas frecuentes
        </Link>
      </p>
    </div>
  );
}
