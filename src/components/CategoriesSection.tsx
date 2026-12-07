import {
  Church,
  GraduationCap,
  HeartPulse,
  Landmark,
  Route,
  Trees,
} from 'lucide-react';
import {
  INTEREST_CATEGORIES,
  type CategoryIconId,
} from '../data/portalData';

function renderCategoryIcon(iconId: CategoryIconId) {
  const iconClass = 'h-5 w-5 text-[#174C40]';
  switch (iconId) {
    case 'landmark':
      return <Landmark className={iconClass} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'church':
      return <Church className={iconClass} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={iconClass} aria-hidden="true" />;
    case 'trees':
      return <Trees className={iconClass} aria-hidden="true" />;
    case 'route':
      return <Route className={iconClass} aria-hidden="true" />;
  }
}

export function CategoriesSection() {
  return (
    <section
      id="lugares-interes"
      className="border-t border-[#174C40]/10 bg-[#F3F4F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.02em] text-[#729477]">
            02. Organización territorial
          </p>
          <h2
            className="mt-2 font-display font-medium tracking-tight text-[#174C40] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Lugares de interés
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52605B]">
            El mapa comunitario reúne las principales categorías de infraestructura, servicios y
            espacios de encuentro presentes en el distrito de San Agustín.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {INTEREST_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="flex flex-col justify-between rounded-xl border border-[#174C40]/12 bg-white p-6 sm:p-7 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#174C40]/12 bg-[#F7F4EE]">
                  {renderCategoryIcon(category.icon)}
                </div>
                <h3 className="mt-5 font-display text-xl font-medium tracking-tight text-[#174C40]">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52605B]">
                  {category.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
