import { PROJECT_PILLARS } from '../data/portalData';

export function AboutProjectSection() {
  return (
    <section
      id="acerca-del-proyecto"
      className="border-t border-[#174C40]/10 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Columna de propósito institucional */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.02em] text-[#729477]">
              04. Propósito de la iniciativa
            </p>
            <h2
              className="mt-2 font-display font-medium tracking-tight text-[#174C40] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Acerca del proyecto
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#1A2320]">
              San Agustín Inteligente busca facilitar el acceso a información geográfica y lugares
              de interés del distrito mediante herramientas digitales.
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#52605B]">
              A partir de cartografía abierta desarrollada con OpenStreetMap y uMap, el portal
              ofrece un espacio claro y ordenado para consultar puntos de referencia comunitarios
              desde teléfonos móviles, tabletas o computadoras.
            </p>

            <div className="mt-8">
              <a
                href="#mapa-interactivo"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#174C40]/25 bg-[#F7F4EE] px-5 py-2.5 text-sm font-semibold text-[#174C40] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C40]"
              >
                Volver al mapa interactivo
              </a>
            </div>
          </div>

          {/* Pilares en lista editorial con separadores finos */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#174C40]/12 border-t border-b border-[#174C40]/12">
              {PROJECT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <div className="sm:col-span-2">
                    <span className="font-display text-lg font-medium tabular-nums text-[#729477]">
                      {pillar.index}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg sm:text-xl font-medium text-[#174C40]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#52605B]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
