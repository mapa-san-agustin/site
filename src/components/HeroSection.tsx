import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/portalData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-[#10372E]"
    >
      {/* Fotografía panorámica del municipio */}
      <div className="absolute inset-0 -z-10">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fallbackLabel="San Agustín, Usulután Oeste, El Salvador"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D2B24]/92 via-[#10372E]/58 to-[#10372E]/32"
        />
      </div>

      <div className="mx-auto flex min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] max-w-[1440px] flex-col justify-end px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium tracking-[0.04em] text-[#EFEAE0]">
            <span>San Agustín</span>
            <span aria-hidden="true">·</span>
            <span>Usulután Oeste</span>
          </div>

          <h1
            className="font-display text-white font-medium tracking-tight leading-[1.08] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4rem)' }}
          >
            Descubre San Agustín
          </h1>

          <div className="mt-8">
            <a
              href="#mapa-interactivo"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#174C40] shadow-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explorar el mapa</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
