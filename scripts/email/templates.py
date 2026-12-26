"""Builds the HTML email templates DashTrackr sends (public/email/). See docs/dashtrackr/email-templates.md.

Run from the repo root:  python scripts/email/templates.py            (writes every template to public/email/)
                         python scripts/email/templates.py moving-in  (only names that contain "moving-in")
Needs Python 3 and Node. Roadmap wording comes from src/lib/*-roadmap-data.ts; the rest is below.
Templates already loaded in DashTrackr must be loaded again there after a change."""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *

HERE = os.path.dirname(os.path.abspath(__file__))
R = json.loads(subprocess.run(["node", os.path.join(HERE, "roadmaps-to-json.mjs")], capture_output=True, text=True, encoding="utf-8", check=True).stdout)

# Page 2 of the buyer handout (not in buyer-roadmap-data.ts)
BUYER_EXTRAS = {
 "en": [("Choices you'll make in the offer", [
          "Price and closing date. We set these using recent sales.",
          "Deposit. Usually about 3%. Escrow holds it, and it goes toward your purchase.",
          "Deadlines. 17 days for contingencies by default. We can change them.",
          "Who pays for what. Escrow, title, some reports and a home warranty are checkboxes, and they're negotiable.",
          "Liquidated damages (optional). If you both initial it and you back out without a valid reason, the seller keeps the deposit, up to 3% of the price for a home you'll live in.",
          "Arbitration (optional). If you both initial it, covered disputes go to a private arbitrator instead of court. Either way, mediation comes first."], True, ""),
        ("What you'll pay along the way", [
          "Deposit, which counts toward your purchase", "Home inspection, paid to the inspector", "Appraisal, ordered by your lender",
          "Down payment and closing costs, at closing. Your lender's Loan Estimate shows these."], False,
         "You'll see every form before you sign it, and we'll read it together. This is a guide, not legal advice.")],
 "es": [("Decisiones en su oferta", [
          "Precio y fecha de cierre. Los fijamos con base en ventas recientes.",
          "Depósito. Normalmente alrededor del 3%. El escrow lo guarda y se aplica a su compra.",
          "Plazos. 17 días para las contingencias por defecto. Se pueden cambiar.",
          "Quién paga qué. Escrow, título, algunos reportes y la garantía de la casa son casillas, y se negocian.",
          "Daños liquidados (opcional). Si ambas partes lo inicialan y usted se retira sin una razón válida, el vendedor se queda con el depósito, hasta el 3% del precio si es una casa donde usted va a vivir.",
          "Arbitraje (opcional). Si ambas partes lo inicialan, las disputas cubiertas las decide un árbitro privado en lugar de un tribunal. En cualquier caso, primero se intenta la mediación."], True, ""),
        ("Lo que pagará en el camino", [
          "Depósito, que cuenta para su compra", "Inspección de la casa, se le paga al inspector", "Tasación, la ordena su prestamista",
          "Enganche y costos de cierre, al cerrar. El Loan Estimate de su prestamista los muestra."], False,
         "Verá cada formulario antes de firmarlo y lo leeremos juntos. Esto es una guía, no asesoría legal.")],
}

ROADMAP_TEXT = {
 "buyer": {
  "en": dict(more="Read more:", short_close="You can also {l}, with escrow day by day and a printable version.", short_link="see the full roadmap on my site",
             full_close="You can also {l} or {p}.", full_link="see the roadmap on my site", pdf_link="download the printable version (PDF)",
             next="The first step is getting pre-approved. If you'd like, I can connect you with a lender I work with."),
  "es": dict(more="Lea más:", short_close="También puede {l}, con el escrow día a día y una versión para imprimir.", short_link="ver la hoja de ruta completa en mi sitio",
             full_close="También puede {l} o {p}.", full_link="ver la hoja de ruta en mi sitio", pdf_link="descargar la versión para imprimir (PDF)",
             next="El primer paso es obtener su pre-aprobación. Si gusta, le puedo conectar con un prestamista con quien trabajo."),
 },
 "seller": {
  "en": dict(more="Read more:", short_close="You can also {l}, with escrow day by day and a printable version.", short_link="see the full roadmap on my site",
             full_close="You can also {l} or {p}.", full_link="see the roadmap on my site", pdf_link="download the printable version (PDF)",
             next="The first step is a walk-through of your home and a talk about your plans. When it's time, I'd be glad to come by."),
  "es": dict(more="Lea más:", short_close="También puede {l}, con el escrow día a día y una versión para imprimir.", short_link="ver la hoja de ruta completa en mi sitio",
             full_close="También puede {l} o {p}.", full_link="ver la hoja de ruta en mi sitio", pdf_link="descargar la versión para imprimir (PDF)",
             next="El primer paso es recorrer su casa y platicar de sus planes. Cuando sea el momento, con gusto paso a verla."),
 },
}


def roadmap(kind, lang, full):
    d = R[kind]; c = d["copy"][lang]; t = ROADMAP_TEXT[kind][lang]
    slug = "road-to-keys" if kind == "buyer" else "road-to-sold"
    src = f"email-{slug}{'-full' if full else ''}"
    blocks = [header(c["eyebrow"], c["title"], e(c["intro"]))]
    for s in c["stages"]:
        body = label(c["youLabel"]) + ul([e(x) for x in s["you"]]) + label(c["meLabel"], RED) + ul([e(x) for x in s["me"]])
        foot = (f'<a href="{url(s["chapter"]["href"], src)}" style="color:{RED};font-weight:700;text-decoration:none;">'
                f'{e(t["more"])} {e(s["chapter"]["label"])} &rarr;</a>')
        blocks.append(card(s["number"], s["title"], e(s["when"]), body, foot))
    if full:
        big = c.get("escrowBigIndex", 3)
        esc = header(c["escrowEyebrow"], c["escrowTitle"], e(c["escrowIntro"]), h="h2")
        esc += rows([(e(st["day"]), f'<strong>{e(st["title"])}</strong><br>{e(st["text"])}') for st in c["escrowSteps"]], big=big)
        esc += callout(c["calloutTitle"], e(c["calloutText"]))
        extras = BUYER_EXTRAS[lang] if kind == "buyer" else [(x["title"], x["items"], True, x.get("note", "")) for x in c["extras"]]
        for title, items, bold, note in extras:
            esc += box(title, [lead(i) if bold else e(i) for i in items], e(note))
        blocks.append('<div style="height:8px;line-height:8px;">&nbsp;</div>' + esc)
        closing = [t["full_close"].format(l=link(d["paths"][lang], t["full_link"], src), p=link(d["pdf"][lang], t["pdf_link"], src)), e(QUESTIONS[lang])]
    else:
        closing = [t["short_close"].format(l=link(d["paths"][lang], t["short_link"], src)), e(t["next"]), e(QUESTIONS[lang])]
    return page(lang, c["title"] + (" (full)" if full and lang == "en" else " (completa)" if full else ""), GREET[lang], blocks, closing)


# ---------------------------------------------------------------- 30-day marketing plan
MARKETING = {
 "en": dict(eyebrow="Selling your home", title="Your 30-day marketing plan",
  intro="The first 30 days are the most important. That's when the most buyers see a new listing, so everything below is set up to make the first impression count.",
  phases=[("01", "Before launch", "About 1–2 weeks", [
            "Professional photos, plus a floor plan or 3D tour. Paid by our team.*",
            "Coming Soon in the MLS, for agents only, so local agents and their buyers hear about it first. Showings or no showings until launch: your call.",
            "Sign and lockbox for showings, plus a separate combo box for inspectors and vendors.",
            "Every agent in our office hears about it: an email to the whole brokerage and a mention at our team meetings."]),
          ("02", "Launch week", "Days 1–7", [
            "Live in the MLS, which sends your home to Zillow, Realtor.com, Redfin, Homes.com and other home search sites.",
            "Zillow Showcase: top placement in Zillow search, an interactive floor plan, and emails to buyers whose search matches your home.",
            "Just-listed email to my database, and just-listed mailers to your neighbors.",
            "Broker's tour, with your OK, so local agents can preview your home and tell their buyers about it."]),
          ("03", "Weeks 1–2", "Days 1–14", [
            "Open houses, starting in the first weeks.",
            "Social media and video: a listing video and posts on Instagram and YouTube.",
            "Paid ads on social media, aimed at buyers in our area.",
            "Calls to local agents, including agents whose buyers are searching for a home like yours."]),
          ("04", "First check-in", "Day 14", [
            "We sit down and go over showings, open house traffic, online views and agent feedback.",
            "Showings and offers are the market's read on the price. If they're slow, we talk about price now, before the listing goes stale."]),
          ("05", "Days 15–30", "Day 30 check-in", [
            "More open houses and fresh posts, using what we learned in the first two weeks.",
            "Changes from our check-in, like a new lead photo, an updated description or a price adjustment.",
            "Day 30: a full review of the first month: what buyers are saying, how the competition has changed, and whether the price, the presentation or both need to change."])],
  upd_t="How I keep you updated", upd=[
    "Every week. A call or text with your numbers: showings and feedback, agents I called and what they said, views on Zillow, Realtor.com and Redfin, and calls and inquiries.",
    "After every open house. A written recap: how many came, how they heard about it, what they liked and didn't, and any serious buyers.",
    "After showings. I follow up with the buyer's agent for feedback."],
  part_t="Your part", part=["Keep it show-ready: beds made, counters clear, lights on.",
    "Say yes to showings whenever you can, especially the first two weeks.", "Tell me what you hear from neighbors or anyone who stops by."],
  fine="*Photos and the floor plan or 3D tour are paid by our team unless the listing is canceled before the listing period ends. In slower markets, we may set the check-ins further apart. We'll agree on that before we list.",
  close="You can read more about {l}.", close_link="how I price homes", path="/sellers-guide/pricing-your-home"),
 "es": dict(eyebrow="Vender su casa", title="Su plan de mercadeo de 30 días",
  intro="Los primeros 30 días son los más importantes. Es cuando más compradores ven una casa nueva.",
  phases=[("01", "Antes de salir", "Unas 1–2 semanas", [
            "Fotos profesionales, más un plano o recorrido 3D. Los paga nuestro equipo.*",
            "\"Coming Soon\" en el MLS, solo para agentes, para que los de la zona se enteren primero. Con o sin visitas antes de salir: usted decide.",
            "Letrero y lockbox para visitas, más una caja con combinación para inspectores y proveedores.",
            "Toda la oficina se entera: un correo a la compañía y lo presentamos en las juntas del equipo."]),
          ("02", "Semana de salida", "Días 1–7", [
            "Activa en el MLS, que envía su casa a Zillow, Realtor.com, Redfin, Homes.com y otros sitios de búsqueda.",
            "Zillow Showcase: primeros lugares en Zillow, un plano interactivo y correos a compradores que buscan una casa como la suya.",
            "Correo de \"recién listada\" a mis contactos y postales a sus vecinos.",
            "Recorrido para agentes, con su permiso, para que la vean y se la recomienden a sus compradores."]),
          ("03", "Semanas 1–2", "Días 1–14", [
            "Open houses, desde las primeras semanas.",
            "Redes sociales y video: un video de la casa y publicaciones en Instagram y YouTube.",
            "Anuncios pagados en redes sociales, dirigidos a compradores de la zona.",
            "Llamadas a agentes de la zona, sobre todo a los que tienen compradores para una casa así."]),
          ("04", "Primera revisión", "Día 14", [
            "Revisamos visitas, open houses, vistas en línea y comentarios.",
            "Las visitas y las ofertas son la opinión del mercado sobre el precio. Si van lentas, hablamos del precio antes de que la casa se estanque."]),
          ("05", "Días 15–30", "Revisión del día 30", [
            "Más open houses y publicaciones nuevas, con lo aprendido en las primeras semanas.",
            "Cambios de nuestra revisión, como una nueva foto principal, una descripción actualizada o un ajuste de precio.",
            "Día 30: revisión completa del primer mes: qué dicen los compradores, cómo cambió la competencia y si hay que ajustar el precio o la presentación."])],
  upd_t="Cómo lo mantengo al tanto", upd=[
    "Cada semana. Llamada o mensaje con sus números: visitas y comentarios, agentes que llamé, vistas en Zillow, Realtor.com y Redfin, y llamadas recibidas.",
    "Después de cada open house. Un resumen: cuántos vinieron, cómo se enteraron, qué les gustó y qué no.",
    "Después de las visitas. Le pido sus comentarios al agente del comprador."],
  part_t="Lo que le toca a usted", part=["Casa lista para visitas: camas tendidas, mesas despejadas, luces prendidas.",
    "Acepte las visitas siempre que pueda, sobre todo las primeras dos semanas.", "Cuénteme lo que escuche de los vecinos o de quien pase a preguntar."],
  fine="*Nuestro equipo paga fotos y plano o recorrido 3D, salvo que el contrato se cancele antes de tiempo. En mercados lentos, las revisiones pueden espaciarse.",
  close="Puede leer más sobre {l}.", close_link="cómo fijo el precio", path="/es/guia-del-vendedor/el-precio-de-su-casa"),
}


def marketing(lang):
    t = MARKETING[lang]; src = "email-30-day-plan"
    blocks = [header(t["eyebrow"], t["title"], e(t["intro"]))]
    for num, title, when, items in t["phases"]:
        blocks.append(card(num, title, e(when), ul([e(i) for i in items], gap=6, bottom=4)))
    blocks.append(box(t["upd_t"], [lead(i) for i in t["upd"]]) + box(t["part_t"], [e(i) for i in t["part"]]) + small(e(t["fine"])))
    return page(lang, t["title"], GREET[lang], blocks,
                [t["close"].format(l=link(t["path"], t["close_link"], src)), e(QUESTIONS[lang])])


# ---------------------------------------------------------------- net sheet guide
NET = {
 "en": dict(eyebrow="Net sheet guide", title="Your net sheet, line by line",
  intro="A net sheet estimates what you walk away with after the sale. Each title company lays it out a little differently, but the lines are the same. Find a line on your sheet, then read it here. ● = goes up as the price goes up.",
  sections=[("01 The top of the sheet", [
     "Sales price. The price the home sells for. Each sheet shows one price, so I run a few.",
     "Balance / loan payoff. Anything still owed against the home: mortgage, second loan, HELOC or a lien. It's paid off at closing out of the sale. Some sheets call it payoff or existing loans.",
     "Closing costs. Everything listed below this, added up.",
     "Prorated taxes (credit or debit). Property taxes split to the closing day. A debit means you owe for days you haven't paid yet. A credit means you paid ahead.",
     "Net at close. The estimated amount wired to you, or paid by check, at closing. It's an estimate, and it's before any income taxes on the sale."]),
    ("02 Title and escrow", [
     "Owner's title policy ●. Insurance for the buyer that the title is clean. In our area the seller usually pays for it.",
     "Escrow fee. The neutral company that holds the money and papers until closing. Usually split with the buyer; your sheet shows your share.",
     "Notary fee. For signing your closing papers.",
     "Disclosure report / NHD. Third-party reports for the disclosures sellers must give buyers, like whether the home is in a flood, fire or earthquake zone. Which reports and what they cost vary.",
     "City report. Some cities require a report or inspection before a sale (Salinas calls it a Residential Building Report). The fee depends on the city."]),
    ("03 County and state", [
     "County transfer tax ●. Monterey County charges $1.10 for every $1,000 of the price. About $550 on a $500,000 sale.",
     "593 form. A California tax form. The state can hold back part of the price for income tax, and most people selling the home they live in qualify not to. Escrow prepares it for this small fee.",
     "Recording fee. What the county charges to record papers, like the one that clears your old loan."]),
    ("04 The home and the HOA", [
     "HOA docs / transfer fee. Condos and HOA homes only. What the HOA charges for the documents the buyer must get, and sometimes a fee to transfer the account.",
     "Termite inspection. A pest inspection, plus any repair you agree to make.",
     "Home warranty. Only if you offer one to the buyer.",
     "Misc. A small cushion for costs that come up at the end, so the estimate isn't too rosy."]),
    ("05 Agreed with the buyer, and agents", [
     "Seller concession or credit. Money you give the buyer at closing, for repairs or their costs. Only if we agree to it in the offer.",
     "Buyer's agent fee ●. Paid only if you agree to it.",
     "Listing agent fee ●. My fee, from our listing agreement. Agent fees aren't set by law and are negotiable.",
     "Loan or program fees. Only if you use a bridge loan or a buy-before-you-sell program."]),
    ("Still to be confirmed", [
     "Your exact loan payoff. Escrow orders it from your lender, with interest up to the closing day.",
     "HOA fees. The real amounts, once the HOA quotes them.",
     "Repairs or credits. Anything we agree to after the buyer's inspections.",
     "The closing date. It moves the tax split a little."]),
    ("Not on the net sheet", [
     "Income tax on the sale. Many people selling the home they live in owe none, but ask your tax preparer or CPA.",
     "Getting the home ready. Repairs, cleaning or staging before we list.",
     "Bills until closing. Mortgage, utilities and insurance keep running until the sale closes.",
     "Your move. Movers, storage, and the deposit on your next place."])],
  callout_t="There's no single number.",
  callout="I run your net sheet at a few prices across the range, so you can see how your number moves with the price.",
  fine="These are estimates. Escrow's final closing statement has the real numbers. We'll go over it together before you sign.",
  close="You can read more about {l} on my site.", close_link="what you walk away with", path="/sellers-guide/what-you-walk-away-with"),
 "es": dict(eyebrow="Guía del estimado neto", title="Su estimado neto, línea por línea",
  intro="La hoja de estimado neto (net sheet) calcula cuánto le queda después de la venta. La hoja viene en inglés: busque la línea en su hoja y léala aquí. ● = sube cuando sube el precio.",
  sections=[("01 La parte de arriba", [
     "Sales price (precio de venta). El precio de la casa. Cada hoja muestra un solo precio, por eso preparo varias.",
     "Balance / loan payoff (saldo a pagar). Todo lo que se debe sobre la casa: hipoteca, segundo préstamo, HELOC o un gravamen. Se paga al cierre con el dinero de la venta.",
     "Closing costs (costos de cierre). La suma de todo lo que aparece abajo.",
     "Prorated taxes (impuestos prorrateados). Los impuestos de la propiedad divididos hasta el día del cierre. Debit: usted debe días que todavía no ha pagado. Credit: usted pagó por adelantado.",
     "Net at close (neto al cierre). Lo que se calcula que recibirá al cierre, por transferencia o cheque. Es un estimado, antes de impuestos sobre la ganancia."]),
    ("02 Título y escrow", [
     "Owner's title policy ● (póliza de título). Seguro para el comprador de que el título está limpio. En nuestra área normalmente lo paga el vendedor.",
     "Escrow fee (cargo de escrow). La compañía neutral que guarda el dinero y los papeles hasta el cierre. Normalmente se divide con el comprador; su hoja muestra su parte.",
     "Notary fee (notario). Para firmar sus papeles de cierre.",
     "Disclosure report / NHD (reportes de divulgación). Reportes para las divulgaciones que el vendedor debe dar, como si la casa está en zona de inundación, incendio o terremoto. Varían en tipo y costo.",
     "City report (reporte de la ciudad). Algunas ciudades piden un reporte o inspección antes de vender (Salinas lo llama Residential Building Report). El costo depende de la ciudad."]),
    ("03 Condado y estado", [
     "County transfer tax ● (impuesto de traspaso). El condado de Monterey cobra $1.10 por cada $1,000 del precio. Unos $550 en una venta de $500,000.",
     "593 form (formulario 593). Un formulario de impuestos de California. El estado puede retener parte del precio para impuestos; la mayoría de quienes venden la casa donde viven no tienen retención. Escrow lo prepara.",
     "Recording fee (registro). Lo que cobra el condado por registrar documentos, como el que cancela su préstamo."]),
    ("04 La casa y la HOA", [
     "HOA docs / transfer fee (documentos de la HOA). Solo condominios y casas con HOA. Lo que cobra la HOA por los documentos que el comprador debe recibir, y a veces un cargo por transferir la cuenta.",
     "Termite inspection (inspección de termitas). Una inspección de plagas, más cualquier reparación que usted acepte hacer.",
     "Home warranty (garantía de la casa). Solo si usted le ofrece una al comprador.",
     "Misc (varios). Un pequeño margen para costos de último momento, para que el estimado no sea demasiado optimista."]),
    ("05 Comprador y agentes", [
     "Seller concession / credit (crédito al comprador). Dinero que usted le da al comprador al cierre, para reparaciones o sus costos. Solo si lo acordamos en la oferta.",
     "Buyer's agent fee ● (agente del comprador). Se paga solo si usted lo acepta.",
     "Listing agent fee ● (agente del vendedor). Mi comisión, según nuestro contrato de venta. Las comisiones no las fija la ley y son negociables.",
     "Loan or program fees (cargos de préstamo o programa). Solo si usa un préstamo puente o un programa para comprar antes de vender."]),
    ("Falta confirmar", [
     "El saldo exacto del préstamo. Escrow se lo pide a su prestamista, con intereses hasta el día del cierre.",
     "Cargos de la HOA. Las cantidades reales, cuando la HOA las dé.",
     "Reparaciones o créditos. Lo que acordemos después de las inspecciones del comprador.",
     "La fecha de cierre. Cambia un poco la división de impuestos."]),
    ("No aparece en la hoja", [
     "Impuestos sobre la ganancia. Muchos que venden la casa donde viven no deben nada, pero pregúntele a su preparador de impuestos o contador.",
     "Preparar la casa. Reparaciones, limpieza o decoración antes de ponerla en venta.",
     "Pagos hasta el cierre. La hipoteca, los servicios y el seguro siguen hasta que se cierre la venta.",
     "Su mudanza. Mudanza, almacenaje y el depósito de su próxima vivienda."])],
  callout_t="No hay un solo número.",
  callout="Preparo su estimado neto con varios precios dentro del rango, para que vea cómo cambia lo que le queda según el precio.",
  fine="Son estimados. El estado de cierre final de escrow tiene los números reales. Lo revisamos juntos antes de que firme.",
  close="Puede leer más sobre {l} en mi sitio.", close_link="cuánto le queda al vender", path="/es/guia-del-vendedor/cuanto-le-queda-al-vender"),
}


def net_sheet(lang):
    t = NET[lang]; src = "email-net-sheet-guide"
    blocks = [header(t["eyebrow"], t["title"], e(t["intro"]))]
    secs = "".join(box(title, [lead(i) for i in items]) for title, items in t["sections"])
    blocks.append(secs + callout(t["callout_t"], e(t["callout"])) + small(e(t["fine"])))
    return page(lang, t["title"], GREET[lang], blocks,
                [t["close"].format(l=link(t["path"], t["close_link"], src)), e(QUESTIONS[lang])])


# ---------------------------------------------------------------- your escrow plan (left blank on purpose)
# For the offer stage: he goes through it with the buyer while writing the offer and fills in the
# dates from that offer on the printed sheet. Once in escrow, the TC's timeline is their working copy.
# No DashTrackr blanks: the lines stay empty in the email.
BL = "________"
ESCROW = {
 "en": dict(eyebrow="Your escrow, step by step", title="Your Escrow Plan",
  intro="What happens once your offer is accepted, with the dates and to-dos from your offer. We'll fill in your dates together as we write it. Once we're in escrow, my transaction coordinator sends you the official timeline.",
  facts=[("Home", BL + BL), ("Accepted", BL), ("Closing", BL)], your_date="Your date",
  steps=[("Day 0", "Offer accepted. Escrow opens, and I send the contract to escrow and your lender.", "Tell your lender, and start insurance quotes."),
         ("Within 3 business days", "Your deposit of $" + BL + " goes to escrow.", "Call escrow at a number you know to confirm wiring instructions before you send it."),
         ("Days 1–10", "Inspections: home, plus any others we pick (pest, sewer, roof, chimney).", "Come to the home inspection if you can. Read the reports."),
         ("By day 7", "The seller sends disclosures and reports.", "Read and sign them. Mark anything you want to ask about."),
         ("Days 7–17", "Your lender orders the appraisal and works on final loan approval.", "Send your lender whatever they ask for the same day."),
         ("Day ____", "Contingency deadline. We decide together: move forward, ask for repairs or a credit, or cancel.", "Our call before the deadline. We remove contingencies in writing when it's time."),
         ("~5 days before", "Loan documents signed with a notary, then a final walkthrough.", "Insurance in place. Wire your closing funds once escrow confirms by phone."),
         ("Closing", "The sale records with the county.", "Keys are yours.")],
  big=5, part="Your part:",
  callout_t="Your deadlines come from your contract.",
  callout="17 days is the default for inspections, the appraisal and the loan, but your offer may have different days for each. We write your real dates in, and every deadline can only change in writing.",
  team_t="Your team", team=[("Me", "Anthony Diaz · (831) 383-3112"), ("Escrow officer", BL + BL), ("Lender", BL + BL), ("Inspector", BL + BL), ("Insurance", BL + BL)],
  keys_t="Until you have your keys", keys=[
    "No new credit. No new cards, car loans or furniture on credit.",
    "Check with your lender first. Before a job change or moving large amounts of money.",
    "Wire fraud is real. Escrow will never change wiring instructions by email. Always call them at a number you know before sending money.",
    "Keep paying your bills on time. Your lender may check your credit again before closing."],
  fine="This is a guide, not legal advice.",
  close="For more on offers and escrow, see {l}.", close_link="offers and closing", path="/buyers-guide/offers-and-closing"),
 "es": dict(eyebrow="Su escrow, paso a paso", title="Su plan de escrow",
  intro="Lo que pasa cuando aceptan su oferta, con las fechas y pendientes de su oferta. Llenamos sus fechas juntos mientras la escribimos. Ya en escrow, mi coordinador de transacciones le envía el calendario oficial.",
  facts=[("Casa", BL + BL), ("Aceptada", BL), ("Cierre", BL)], your_date="Su fecha",
  steps=[("Día 0", "Oferta aceptada. Se abre el escrow y envío el contrato al escrow y a su prestamista.", "Avise a su prestamista y empiece a pedir cotizaciones de seguro."),
         ("En 3 días hábiles", "Su depósito de $" + BL + " va al escrow.", "Llame al escrow a un número que conozca para confirmar las instrucciones."),
         ("Días 1–10", "Inspecciones: la casa y otras que escojamos (plagas, drenaje, techo, chimenea).", "Venga a la inspección si puede. Lea los reportes."),
         ("A más tardar día 7", "El vendedor envía sus divulgaciones y reportes.", "Léalos y fírmelos. Marque lo que quiera preguntar."),
         ("Días 7–17", "Su prestamista ordena el avalúo y trabaja en la aprobación final.", "Mándele a su prestamista lo que pida el mismo día."),
         ("Día ____", "Fecha límite de contingencias. Decidimos juntos: seguir, pedir reparaciones o un crédito, o cancelar.", "Hablamos antes de la fecha. Quitamos las contingencias por escrito cuando sea el momento."),
         ("~5 días antes", "Firma de los documentos del préstamo con un notario y la inspección final.", "Seguro listo. Envíe sus fondos cuando el escrow lo confirme por teléfono."),
         ("Cierre", "La venta se registra en el condado.", "Las llaves son suyas.")],
  big=5, part="Lo que usted hace:",
  callout_t="Sus fechas límite vienen de su contrato.",
  callout="17 días es lo normal para las inspecciones, el avalúo y el préstamo, pero su oferta puede tener otros días para cada una. Escribimos sus fechas reales, y cualquier cambio tiene que ser por escrito.",
  team_t="Su equipo", team=[("Yo", "Anthony Diaz · (831) 383-3112"), ("Oficial de escrow", BL + BL), ("Prestamista", BL + BL), ("Inspector", BL + BL), ("Seguro", BL + BL)],
  keys_t="Hasta que tenga sus llaves", keys=[
    "Nada de crédito nuevo. Ni tarjetas, ni préstamos de carro, ni muebles a crédito.",
    "Consulte primero con su prestamista. Antes de cambiar de trabajo o mover cantidades grandes de dinero.",
    "Cuidado con el fraude. El escrow nunca cambia las instrucciones por correo. Llámeles a un número que conozca antes de enviar dinero.",
    "Siga pagando sus cuentas a tiempo. Su prestamista puede revisar su crédito otra vez antes del cierre."],
  fine="Esto es una guía, no asesoría legal.",
  close="Para más sobre ofertas y escrow, vea {l}.", close_link="ofertas y cierre", path="/es/guia-del-comprador/ofertas-y-cierre"),
}


def escrow_plan(lang):
    t = ESCROW[lang]; src = "email-escrow-plan"
    facts = "".join(f'<tr><td style="padding:4px 0;font-family:{FONT};font-size:14px;color:{INK};"><span style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:{MUTED};">{e(k)}</span>&nbsp; {e(v)}</td></tr>' for k, v in t["facts"])
    facts = f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 12px 0;">{facts}</table>'
    yd = f'<br><span style="font-weight:400;letter-spacing:0;text-transform:none;color:{MUTED};">{e(t["your_date"])}:<br>{BL}</span>'
    steps = rows([(e(w) + yd, f'<strong>{e(a)}</strong><br><span style="color:{MUTED};">{e(t["part"])}</span> {e(b)}') for w, a, b in t["steps"]], big=t["big"])
    team = rows([(e(k), e(v)) for k, v in t["team"]], left=130)
    team = f'<p style="margin:8px 0 6px 0;">{label(t["team_t"], RED)}</p>' + team
    blocks = [header(t["eyebrow"], t["title"], e(t["intro"])),
              facts + steps + callout(t["callout_t"], e(t["callout"])) + team + box(t["keys_t"], [lead(i) for i in t["keys"]]) + small(e(t["fine"]))]
    return page(lang, t["title"], GREET[lang], blocks,
                [t["close"].format(l=link(t["path"], t["close_link"], src)), e(QUESTIONS[lang])])


# ---------------------------------------------------------------- moving in
MOVING = {
 "en": dict(eyebrow="Moving in", title="Setting up your new home",
  intro="Most utilities take one phone call or a few minutes online. Here's who to call in Monterey County, and when, plus the small things that are easy to forget in the first few weeks.",
  how_t="Utilities in four steps", how=[
    "Find out who serves your address. Water and trash change by city (see below). The seller's last bill or your HOA can tell you for sure.",
    "Call 1–2 weeks before closing. Have your new address, closing date, ID and email ready. Most can be done online too.",
    "Start service on closing day. Ask for service to start the day you get your keys. I'll confirm that date with you.",
    "Stop service at your old place. Set the stop for the day after you move out, so you have lights and water on moving day."],
  all_t="Everywhere in Monterey County", all=[
    ("Gas &amp; electric", "<strong>PG&amp;E</strong> · (800) 743-5000<br>One account covers both. Start it at pge.com or by phone."),
    ("Electricity supply", "<strong>Central Coast Community Energy (3CE)</strong><br>Nothing to set up. Your city signed up, so it shows up on your PG&amp;E bill on its own."),
    ("Internet &amp; TV", "<strong>Xfinity</strong> · (800) 934-6489<br><strong>AT&amp;T</strong> · (800) 288-2020<br>Book the install early. Appointments can be a week or more out."),
    ("Sewer", "<strong>Usually your city or Monterey One Water</strong><br>Most often billed with your property taxes or your water bill, so there's usually nothing to call about.")],
  city_t="Water and trash, by city", water="Water", trash="Trash", city=[
    ("Monterey", "Cal Am · (888) 237-1333", "Monterey City Disposal · (831) 372-7977"),
    ("Pacific Grove · Carmel · Pebble Beach · Seaside · Sand City · Del Rey Oaks", "Cal Am · (888) 237-1333", "GreenWaste · (831) 920-6707"),
    ("Marina", "Marina Coast Water District · (831) 384-6131", "GreenWaste · (831) 920-6707"),
    ("Salinas", "Cal Water · (831) 757-3644 or Alco Water · (831) 424-0441, by neighborhood", "Republic Services · (831) 775-3840"),
    ("Rest of the county", "Depends on the area. Check the seller's bill.", "Waste Management · (800) 321-8226")],
  city_note="A few neighborhoods have a small water company or an HOA that handles water or trash. If anything here doesn't match the seller's bills, go by the bills.",
  first_t="Your first month", first=[
    "Change your address. usps.com/move forwards your mail. Then your bank, work, insurance and subscriptions.",
    "Update the DMV within 10 days. Your license and car registration. dmv.ca.gov · (800) 777-0133",
    "Register to vote at your new address. registertovote.ca.gov · Monterey County Elections (831) 796-1499",
    "File your homeowners' exemption if this is your main home. It's a one-time form that lowers your property taxes every year. Monterey County Assessor (831) 755-5035",
    "Watch for a supplemental tax bill. The county updates your taxes to your purchase price and sends a separate bill in the months after closing. If your taxes are paid through your loan, ask your lender if it's covered.",
    "Set up your home warranty. If you have one from closing, register it and save their number. Call them first when something breaks.",
    "Change the locks and garage codes. You don't know how many keys are out there.",
    "Find your shutoffs. The water main, the gas shutoff and the electric panel, before you need them."],
  callout_t="I'm still your agent after closing.",
  callout="Not sure who to call about a repair, your property taxes or something with the city? Ask me and I'll point you to the right office or a pro I trust. Every January I'll also send you a short review of your home and the market.",
  fine="This guide is general information, not tax or legal advice. For your own situation, the county, your city or your tax professional has the final word. Numbers checked December 2026. They can change.",
  close="Want my list of people I trust for loans, insurance and repairs? Just reply and I'll send it."),
 "es": dict(eyebrow="Mudanza", title="Cómo instalarse en su nueva casa",
  intro="Casi todos los servicios se arreglan con una llamada o unos minutos en línea. Aquí tiene a quién llamar en el condado de Monterey y cuándo, y los detalles que se olvidan fácil en las primeras semanas.",
  how_t="Los servicios en cuatro pasos", how=[
    "Averigüe quién da servicio a su casa. El agua y la basura cambian según la ciudad (vea abajo). El recibo del vendedor o su HOA se lo confirman.",
    "Llame 1–2 semanas antes del cierre. Tenga a la mano su dirección, fecha de cierre, identificación y correo. Casi todo se hace en línea.",
    "Que empiece el día del cierre. Pida que el servicio empiece el día que recibe sus llaves. Yo le confirmo esa fecha.",
    "Cancele en su casa anterior. Para el día después de mudarse, así tiene luz y agua ese día."],
  all_t="En todo el condado de Monterey", all=[
    ("Gas y luz", "<strong>PG&amp;E</strong> · (800) 743-5000<br>Una sola cuenta cubre los dos. Ábrala en pge.com o por teléfono."),
    ("Fuente de electricidad", "<strong>Central Coast Community Energy (3CE)</strong><br>No tiene que hacer nada. Aparece solo en su recibo de PG&amp;E."),
    ("Internet y TV", "<strong>Xfinity</strong> · (800) 934-6489<br><strong>AT&amp;T</strong> · (800) 288-2020<br>Haga la cita de instalación temprano. Puede tardar una semana o más."),
    ("Drenaje", "<strong>Normalmente su ciudad o Monterey One Water</strong><br>Casi siempre viene con sus impuestos de propiedad o el recibo del agua. Normalmente no hay que llamar.")],
  city_t="Agua y basura, por ciudad", water="Agua", trash="Basura", city=[
    ("Monterey", "Cal Am · (888) 237-1333", "Monterey City Disposal · (831) 372-7977"),
    ("Pacific Grove · Carmel · Pebble Beach · Seaside · Sand City · Del Rey Oaks", "Cal Am · (888) 237-1333", "GreenWaste · (831) 920-6707"),
    ("Marina", "Marina Coast Water District · (831) 384-6131", "GreenWaste · (831) 920-6707"),
    ("Salinas", "Cal Water · (831) 757-3644 o Alco Water · (831) 424-0441, según el vecindario", "Republic Services · (831) 775-3840"),
    ("Resto del condado", "Depende de la zona. Revise el recibo del vendedor.", "Waste Management · (800) 321-8226")],
  city_note="Algunos vecindarios tienen una compañía de agua pequeña o una HOA que se encarga del agua o la basura. Si algo no coincide, guíese por los recibos del vendedor.",
  first_t="Su primer mes", first=[
    "Cambie su dirección. En usps.com/move le reenvían el correo. Luego avise a su banco, trabajo, seguro y suscripciones.",
    "Avise al DMV en 10 días. Su licencia y el registro de su carro. dmv.ca.gov · (800) 777-0133",
    "Registre su nueva dirección para votar. registertovote.ca.gov · Monterey County Elections (831) 796-1499",
    "Pida la exención para propietarios si es su casa principal. Es un formulario que se llena una vez y baja sus impuestos de propiedad cada año. Monterey County Assessor (831) 755-5035",
    "Espere un recibo de impuestos suplementario. El condado ajusta sus impuestos al precio de compra y le manda un recibo aparte en los meses después del cierre. Si paga sus impuestos con su préstamo, pregúntele a su prestamista si lo cubre.",
    "Active su garantía de casa. Si tiene una desde el cierre, regístrela y guarde el número. Llámeles primero cuando algo se descomponga.",
    "Cambie las chapas y los códigos del garaje. No sabe cuántas llaves andan por ahí.",
    "Ubique las llaves de paso. La del agua, la del gas y el panel eléctrico, antes de necesitarlos."],
  callout_t="Sigo siendo su agente después del cierre.",
  callout="¿No sabe a quién llamar por una reparación, sus impuestos de propiedad o algo de la ciudad? Pregúnteme y le digo a qué oficina ir o le recomiendo a alguien de confianza. Cada enero también le mando un resumen corto de su casa y del mercado.",
  fine="Esta guía es información general, no asesoría fiscal ni legal. Para su caso, el condado, su ciudad o su contador tienen la última palabra. Números revisados en diciembre de 2026. Pueden cambiar.",
  close="¿Quiere mi lista de personas de confianza para préstamos, seguros y reparaciones? Responda a este correo y se la mando."),
}


def moving_in(lang):
    t = MOVING[lang]
    how = box(t["how_t"], [lead(x) for x in t["how"]])
    allc = f'<p style="margin:8px 0 6px 0;">{label(t["all_t"], RED)}</p>' + rows([(lab, txt) for lab, txt in t["all"]], left=110)
    city = (f'<p style="margin:8px 0 6px 0;">{label(t["city_t"], RED)}</p>'
            + rows([(e(c), f'<span style="color:{MUTED};">{e(t["water"])}:</span> {e(w)}<br><span style="color:{MUTED};">{e(t["trash"])}:</span> {e(tr)}') for c, w, tr in t["city"]], left=130)
            + small(e(t["city_note"])))
    first = box(t["first_t"], [lead(i) for i in t["first"]])
    blocks = [header(t["eyebrow"], t["title"], e(t["intro"])), how + allc + city + first + callout(t["callout_t"], e(t["callout"])) + small(e(t["fine"]))]
    return page(lang, t["title"], GREET[lang], blocks, [e(t["close"]), e(QUESTIONS[lang])])


ALL = {}
for lang in ("en", "es"):
    ALL[f"road-to-keys-{lang}"] = roadmap("buyer", lang, False)
    ALL[f"road-to-keys-full-{lang}"] = roadmap("buyer", lang, True)
    ALL[f"road-to-sold-{lang}"] = roadmap("seller", lang, False)
    ALL[f"road-to-sold-full-{lang}"] = roadmap("seller", lang, True)
    ALL[f"30-day-marketing-plan-{lang}"] = marketing(lang)
    ALL[f"net-sheet-guide-{lang}"] = net_sheet(lang)
    ALL[f"escrow-plan-{lang}"] = escrow_plan(lang)
    ALL[f"moving-in-{lang}"] = moving_in(lang)

if __name__ == "__main__":
    out = os.path.join(HERE, "..", "..", "public", "email")
    only = sys.argv[1:]
    for name, h in ALL.items():
        if only and not any(o in name for o in only):
            continue
        p = os.path.join(out, name + ".html")
        open(p, "w", encoding="utf-8", newline="\n").write(h)
        print(f"{name}.html {len(h.encode())}")
