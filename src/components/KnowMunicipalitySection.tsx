import { GALLERY_PHOTOS } from '../data/portalData';
import { ResilientImage } from './ResilientImage';

export function KnowMunicipalitySection() {
  const [featuredPhoto, ...secondaryPhotos] = GALLERY_PHOTOS;

  return (
    <section
      id="conoce-san-agustin"
      className="border-t border-[#174C40]/10 bg-[#F7F4EE] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Encabezado de galería */}
        <div className="pb-10 border-b border-[#174C40]/12">
          <p className="text-xs font-semibold tracking-[0.02em] text-[#729477]">
            03. Identidad y territorio
          </p>
          <h2
            className="mt-2 font-display font-medium tracking-tight text-[#174C40] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Conoce San Agustín
          </h2>
        </div>

        {/* Diseño tipo galería editorial */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Fotografía destacada */}
          {featuredPhoto && (
            <figure className="flex flex-col lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#174C40]/12 bg-[#EFEAE0] aspect-[4/3] lg:flex-1 lg:aspect-auto">
                <ResilientImage
                  src={featuredPhoto.src}
                  alt={featuredPhoto.alt}
                  fallbackLabel={featuredPhoto.aspectLabel}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#52605B]">
                <span className="font-semibold text-[#174C40]">
                  {featuredPhoto.aspectLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="italic">{featuredPhoto.caption}</span>
              </figcaption>
            </figure>
          )}

          {/* Cuadrícula de apoyo */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {secondaryPhotos.map((photo) => (
              <figure
                key={photo.id}
                className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center"
              >
                <div className="overflow-hidden rounded-xl border border-[#174C40]/12 bg-[#EFEAE0] aspect-[4/3] sm:col-span-6">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.aspectLabel}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="sm:col-span-6">
                  <p className="text-xs font-semibold text-[#174C40]">
                    {photo.aspectLabel}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#52605B]">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
