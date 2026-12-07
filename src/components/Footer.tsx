import { NAV_ITEMS } from '../data/portalData';

export function Footer() {
  return (
    <footer className="bg-[#174C40] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-14 lg:px-10">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-sans text-base sm:text-lg font-bold tracking-[0.06em] text-white">
              SAN AGUSTÍN INTELIGENTE
            </p>
            <p className="mt-2 text-sm text-[#EFEAE0]">
              San Agustín, Usulután Oeste, El Salvador
            </p>
            <p className="mt-1 text-sm text-[#EFEAE0]/80">
              Tecnología al servicio de nuestra comunidad
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#EFEAE0]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#EFEAE0]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>Portal digital comunitario de información geográfica.</p>
          <p>Cartografía base con OpenStreetMap y uMap.</p>
        </div>
      </div>
    </footer>
  );
}
