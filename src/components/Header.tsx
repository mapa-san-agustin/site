import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portalData';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#174C40]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zona 1: Marca institucional en una sola línea */}
        <a
          href="#inicio"
          className="font-sans text-sm sm:text-base font-bold tracking-[0.04em] text-[#174C40] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174C40] rounded-sm"
        >
          San Agustín
        </a>

        {/* Zona 2: Enlaces de navegación en escritorio */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#52605B]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#174C40] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#174C40] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174C40] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal en escritorio y botón móvil */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#mapa-interactivo"
            className="hidden lg:inline-flex items-center justify-center rounded-lg bg-[#174C40] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#10372E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C40]"
          >
            Explorar el mapa
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#174C40]/15 text-[#174C40] transition-colors duration-150 hover:bg-[#F7F4EE] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C40]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú adaptable a móviles y tabletas */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#174C40]/10 bg-white px-4 py-4 sm:px-6 lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#1A2320] transition-colors duration-150 hover:bg-[#F7F4EE] hover:text-[#174C40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C40]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-[#174C40]/10">
              <a
                href="#mapa-interactivo"
                onClick={handleLinkClick}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#174C40] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#10372E]"
              >
                Explorar el mapa
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
