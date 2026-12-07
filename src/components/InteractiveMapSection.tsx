import { useEffect, useState } from 'react';
import { Info, Map as MapIcon, Maximize2, X } from 'lucide-react';
import { getActiveMapConfig, SAN_AGUSTIN_COORDINATES } from '../config/mapConfig';

export function InteractiveMapSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const { embedUrl, isPreviewMode, sourceLabel } = getActiveMapConfig();

  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsExpanded(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExpanded]);

  return (
    <section
      id="mapa-interactivo"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Encabezado centrado sobre el mapa protagonista (80% en computadora) */}
        <div className="mx-auto w-full lg:w-[80%]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-6 border-b border-[#174C40]/12">
            <div>
              <p className="text-xs font-semibold tracking-[0.02em] text-[#729477]">
                01. Cartografía comunitaria
              </p>
              <h2
                className="mt-2 font-display font-medium tracking-tight text-[#174C40] [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Mapa interactivo del distrito
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-[#52605B]">
                Explora la distribución urbana y territorial de San Agustín, Usulután Oeste. Utiliza
                los controles del visor para acercar, alejar o recorrer las vías y puntos del mapa.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start sm:self-auto rounded-lg bg-[#174C40] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#10372E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C40]"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              <span>Ampliar mapa</span>
            </button>
          </div>

          {/* Aviso de vista preliminar cuando UMAP_EMBED_URL no está configurada */}
          {isPreviewMode && (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-xl border border-[#729477]/35 bg-[#F7F4EE] px-4 py-3.5 text-sm text-[#1A2320]"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#174C40]"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <span className="font-semibold text-[#174C40]">Vista preliminar:</span>{' '}
                actualmente se muestra un mapa demostrativo de OpenStreetMap centrado en San
                Agustín, Usulután. Al definir la variable{' '}
                <code className="rounded bg-white px-1.5 py-0.5 text-xs font-medium text-[#174C40] border border-[#174C40]/15">
                  UMAP_EMBED_URL
                </code>{' '}
                en la configuración del proyecto, este espacio cargará el mapa interactivo de uMap.
              </p>
            </div>
          )}

          {/* Barra informativa limpia sin encapsulados */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52605B]">
            <div className="flex items-center gap-2">
              <MapIcon className="h-3.5 w-3.5 text-[#174C40]" aria-hidden="true" />
              <span className="font-medium text-[#1A2320]">{sourceLabel}</span>
              <span aria-hidden="true">·</span>
              <span>San Agustín, Usulután Oeste</span>
            </div>
            <span className="tabular-nums text-[#52605B]">
              Ref. {SAN_AGUSTIN_COORDINATES.label}
            </span>
          </div>

          {/* Contenedor principal del mapa (80% del ancho en computadora) */}
          <div className="mt-3 overflow-hidden rounded-xl border border-[#174C40]/15 bg-[#EFEAE0] shadow-sm">
            <iframe
              title="Mapa interactivo de San Agustín, Usulután Oeste, El Salvador"
              src={embedUrl}
              loading="lazy"
              className="h-[440px] w-full border-0 sm:h-[540px] lg:h-[620px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Modal de mapa ampliado */}
      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="expanded-map-title"
          className="fixed inset-0 z-50 flex flex-col bg-[#0D2B24]/85 p-3 sm:p-6 backdrop-blur-sm"
        >
          <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#174C40]/12 bg-[#F7F4EE] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <h3
                  id="expanded-map-title"
                  className="truncate font-display text-base sm:text-lg font-medium text-[#174C40]"
                >
                  Mapa interactivo · San Agustín, Usulután Oeste
                </h3>
                <p className="truncate text-xs text-[#52605B]">{sourceLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#174C40]/20 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#174C40] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C40]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Cerrar</span>
              </button>
            </div>

            <div className="flex-1 bg-[#EFEAE0]">
              <iframe
                title="Vista ampliada del mapa interactivo de San Agustín"
                src={embedUrl}
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
