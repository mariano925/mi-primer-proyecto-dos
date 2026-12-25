
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CULTURA_CONTENT,
  EVENTOS_CONTENT,
  GASTRONOMIA_CONTENT,
  IMAGES,
  NATURALEZA_CONTENT,
  SERVICIOS_CONTENT,
} from '@/data/content';
import { useLanguage } from './LanguageContext';
import { PageHero } from './PageHero';
import { EditorialGallery } from './EditorialGallery';
import { EditorialCardGrid } from './EditorialCardGrid';
import { CityFactsStrip } from './CityFactsStrip';
import { ContactSection } from './ContactSection';
import { ConstructionBanner } from './ConstructionBanner';
import { Reveal, SafeEditorialImage, SectionHeading } from './MotionPrimitives';

export function NaturalezaView() {
  const { t } = useLanguage();

  return (
    <main>
      <PageHero
        chapterIndex="01"
        title={t(NATURALEZA_CONTENT.heroTitle)}
        description={t(NATURALEZA_CONTENT.heroDesc)}
        image="https://media.lacapital.com.ar/p/7ff458e6629845a231c16acdf24eddda/adjuntos/205/imagenes/030/725/0030725777/1200x675/smart/puerto-ruizjpg.jpg"
        imageAlt={t(NATURALEZA_CONTENT.heroTitle)}
      />

      <section className="py-20 sm:py-28 bg-[#f5f4f0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-7">
            <figure className="h-full flex flex-col">
              <div className="relative aspect-[16/10] lg:flex-1 overflow-hidden bg-[#141416] border border-black/10">
                <iframe
                  title={t(NATURALEZA_CONTENT.costaneraTitle)}
                  src="https://maps.google.com/maps?q=-33.158722,-59.306222&t=k&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=-33.158722,-59.306222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 bg-[#0a0a0b]/90 hover:bg-[#b84a14] px-3 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#f5f4f0] backdrop-blur-sm border border-white/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
                >
                  <span>Ver en Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono-tech text-xs text-[#5c5852]">
                <span>{t(NATURALEZA_CONTENT.costaneraTitle)}</span>
                <span>FIG. 01</span>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal
            delay={0.08}
            className="lg:col-span-5 flex flex-col justify-center border-t border-black/15 pt-8 space-y-5"
          >
            <SectionHeading
              index="01"
              kicker="Ribera"
              title={t(NATURALEZA_CONTENT.costaneraTitle)}
            />
            <p className="text-base leading-relaxed text-[#44413c]">
              {t(NATURALEZA_CONTENT.costaneraP1)}
            </p>
            <p className="text-base leading-relaxed text-[#44413c]">
              {t(NATURALEZA_CONTENT.costaneraP2)}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#0a0a0b] text-[#f5f4f0] border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <Reveal>
            <SectionHeading
              index="02"
              kicker="Entre Ríos"
              title={t(NATURALEZA_CONTENT.rioTitle)}
              description={t(NATURALEZA_CONTENT.rioText)}
              tone="dark"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <figure>
              <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#141416]">
                <SafeEditorialImage
                  src="https://images.pagina12.com.ar/styles/focal_3_2_960x640/public/2021-06/172291-whatsapp-20image-202021-06-22-20at-2019-05-15-2018c.jpeg?itok=yffaC_HX"
                  alt={t(NATURALEZA_CONTENT.rioCaption)}
                  className="object-center"
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono-tech text-xs text-white/55">
                <span>{t(NATURALEZA_CONTENT.rioCaption)}</span>
                <span>33°08′54″S 59°20′18″W</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <EditorialGallery
        index="03"
        kicker="Archivo visual"
        title={t(NATURALEZA_CONTENT.galleryTitle)}
        items={NATURALEZA_CONTENT.gallery}
      />

      <EditorialCardGrid
        index="04"
        title={t(NATURALEZA_CONTENT.enjoyTitle)}
        cards={NATURALEZA_CONTENT.enjoyCards}
        tone="limestone"
      />

      <EditorialCardGrid
        index="05"
        title={t(NATURALEZA_CONTENT.curiousTitle)}
        cards={NATURALEZA_CONTENT.curiousCards}
        tone="light"
      />

      <CityFactsStrip />
      <ContactSection />
    </main>
  );
}

export function GastronomiaView() {
  const { t } = useLanguage();

  return (
    <main>
      <PageHero
        chapterIndex="02"
        title={t(GASTRONOMIA_CONTENT.heroTitle)}
        description={t(GASTRONOMIA_CONTENT.heroDesc)}
        image={IMAGES.asado}
        imageAlt={t(GASTRONOMIA_CONTENT.heroTitle)}
      />

      <section className="py-20 sm:py-28 bg-[#f5f4f0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative aspect-[4/3] lg:flex-1 overflow-hidden bg-[#141416]">
                <SafeEditorialImage
                  src={IMAGES.galletas}
                  alt={t(GASTRONOMIA_CONTENT.mainFig)}
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono-tech text-xs text-[#5c5852]">
                <span>{t(GASTRONOMIA_CONTENT.mainFig)}</span>
                <span>FIG. 01</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-6 flex flex-col justify-between border-t border-black/15 pt-8 space-y-8"
          >
            <div className="space-y-5">
              <SectionHeading
                index="01"
                kicker="Tradición culinaria"
                title={t(GASTRONOMIA_CONTENT.mainTitle)}
                description={t(GASTRONOMIA_CONTENT.mainText)}
              />
            </div>

            <div className="space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#b84a14]">
                {t(GASTRONOMIA_CONTENT.listTitle)}
              </h3>
              <ul className="divide-y divide-black/10 border-t border-b border-black/10">
                {GASTRONOMIA_CONTENT.dishes.map((dish, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between py-3.5 text-sm sm:text-base font-medium text-[#111113]"
                  >
                    <span>{t(dish)}</span>
                    <span className="font-mono-tech text-xs text-[#5c5852]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <EditorialGallery
        index="02"
        kicker="Mesa entrerriana"
        title={t(GASTRONOMIA_CONTENT.galleryTitle)}
        items={GASTRONOMIA_CONTENT.gallery}
        columns={5}
      />

      <EditorialCardGrid
        index="03"
        title={t(GASTRONOMIA_CONTENT.appetiteTitle)}
        cards={GASTRONOMIA_CONTENT.appetiteCards}
        tone="dark"
      />

      <EditorialCardGrid
        index="04"
        title={t(GASTRONOMIA_CONTENT.curiousTitle)}
        cards={GASTRONOMIA_CONTENT.curiousCards}
        tone="light"
      />

      <CityFactsStrip />
      <ContactSection />
    </main>
  );
}

export function CulturaView() {
  const { t } = useLanguage();

  return (
    <main>
      <PageHero
        chapterIndex="05"
        title={t(CULTURA_CONTENT.heroTitle)}
        description={t(CULTURA_CONTENT.heroDesc)}
        image={IMAGES.cultura}
        imageAlt={t(CULTURA_CONTENT.heroTitle)}
      />

      <section className="py-20 sm:py-28 bg-[#f5f4f0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-center border-t border-black/15 pt-8 space-y-5 order-2 lg:order-1">
            <SectionHeading
              index="01"
              kicker="Identidad"
              title={t(CULTURA_CONTENT.identidadTitle)}
            />
            <p className="text-base leading-relaxed text-[#44413c]">
              {t(CULTURA_CONTENT.identidadP1)}
            </p>
            <p className="text-base leading-relaxed text-[#44413c]">
              {t(CULTURA_CONTENT.identidadP2)}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 order-1 lg:order-2">
            <figure className="h-full flex flex-col">
              <div className="relative aspect-[4/3] lg:flex-1 overflow-hidden bg-[#141416]">
                <SafeEditorialImage
                  src="https://static.excelenciasgourmet.com/cdn/ff/aNuatwpPyYNrkbWJ_9YqGSHt0ZagK3NSxTaczCWHsuY/1780503383/public/articulos/2026-06/ritual-del-mate.png"
                  alt={t(CULTURA_CONTENT.identidadFig)}
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono-tech text-xs text-[#5c5852]">
                <span>{t(CULTURA_CONTENT.identidadFig)}</span>
                <span>FIG. 01</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <EditorialCardGrid
        index="02"
        kicker="Patrimonio y arte"
        title={t(CULTURA_CONTENT.manifestTitle)}
        cards={CULTURA_CONTENT.manifestCards}
        tone="limestone"
      />

      <EditorialCardGrid
        index="03"
        title={t(CULTURA_CONTENT.connectTitle)}
        cards={CULTURA_CONTENT.connectCards}
        tone="dark"
      />

      <EditorialCardGrid
        index="04"
        title={t(CULTURA_CONTENT.curiousTitle)}
        cards={CULTURA_CONTENT.curiousCards}
        tone="light"
      />

      <CityFactsStrip />
      <ContactSection />
    </main>
  );
}

export function EventosView() {
  const { t } = useLanguage();

  return (
    <main>
      <PageHero
        chapterIndex="04"
        title={t(EVENTOS_CONTENT.heroTitle)}
        description={t(EVENTOS_CONTENT.heroDesc)}
        image={IMAGES.carnaval}
        imageAlt={t(EVENTOS_CONTENT.heroTitle)}
      />

      <section className="py-20 sm:py-28 bg-[#f5f4f0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-center border-t border-black/15 pt-8 space-y-5">
            <SectionHeading
              index="01"
              kicker="Calendario local"
              title={t(EVENTOS_CONTENT.fiestasTitle)}
              description={t(EVENTOS_CONTENT.fiestasText)}
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <figure className="h-full flex flex-col">
              <div className="relative aspect-[16/10] lg:flex-1 overflow-hidden bg-[#141416]">
                <SafeEditorialImage
                  src={IMAGES.carnaval}
                  alt={t(EVENTOS_CONTENT.fiestasFig)}
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono-tech text-xs text-[#5c5852]">
                <span>{t(EVENTOS_CONTENT.fiestasFig)}</span>
                <span>FIG. 01</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <EditorialCardGrid
        index="02"
        kicker="Destacados"
        title={t(EVENTOS_CONTENT.destacadosTitle)}
        cards={EVENTOS_CONTENT.destacadosCards}
        tone="dark"
        columns={2}
      />

      <EditorialCardGrid
        index="03"
        title={t(EVENTOS_CONTENT.cercaTitle)}
        cards={EVENTOS_CONTENT.cercaCards}
        tone="limestone"
      />

      <EditorialCardGrid
        index="04"
        title={t(EVENTOS_CONTENT.curiousTitle)}
        cards={EVENTOS_CONTENT.curiousCards}
        tone="light"
      />

      <CityFactsStrip />
      <ContactSection />
    </main>
  );
}

export function ServiciosView() {
  const { t } = useLanguage();

  return (
    <main>
      <PageHero
        chapterIndex="03"
        title={t(SERVICIOS_CONTENT.heroTitle)}
        description={t(SERVICIOS_CONTENT.heroDesc)}
        image={IMAGES.plaza}
        imageAlt={t(SERVICIOS_CONTENT.heroTitle)}
      />

      <ConstructionBanner tone="light" />

      {SERVICIOS_CONTENT.sections.map((section, idx) => (
        <EditorialCardGrid
          key={section.index}
          index={section.index}
          title={t(section.title)}
          cards={section.cards}
          tone={idx === 1 ? 'limestone' : idx === 2 ? 'dark' : 'light'}
        />
      ))}

      <EditorialCardGrid
        index="04"
        title={t(SERVICIOS_CONTENT.orgTitle)}
        cards={SERVICIOS_CONTENT.orgCards}
        tone="light"
      />

      <EditorialCardGrid
        index="05"
        title={t(SERVICIOS_CONTENT.curiousTitle)}
        cards={SERVICIOS_CONTENT.curiousCards}
        tone="limestone"
      />

      <CityFactsStrip />
      <ContactSection variant="services" />
    </main>
  );
}
