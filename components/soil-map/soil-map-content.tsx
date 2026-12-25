"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, FileText, Layers, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useI18n } from "@/components/i18n/i18n-provider";
import { ImageLightbox } from "@/components/ui/image-lightbox";
import { LaptopMockup } from "@/components/ui/laptop-mockup";
import { GooglePlayIcon, PlatformIcon } from "@/components/ui/platform-icon";
import { ANDROID_DOWNLOAD_URL, WINDOWS_DOWNLOAD_URL } from "@/lib/downloads";
import { recordAndroidPlayButtonClick } from "@/lib/android-play-click";
import { defaultHeroImageClassName, getOtherProvinces, type ProvinceConfig } from "@/lib/provinces";

const downloadButtonClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--primary)] py-3 pl-4 pr-6 text-sm font-semibold text-[var(--on-primary)] shadow-[0_8px_22px_rgb(47_104_66/0.13)] transition-[box-shadow,filter] duration-300 hover:brightness-105 hover:shadow-[0_12px_28px_rgb(47_104_66/0.18)]";
const cardClass = "rounded-[2rem] border border-[var(--outline-variant)] bg-[var(--surface-container)]/72 shadow-[var(--shadow-soft)]";
const h2Class = "text-2xl font-bold tracking-[-0.035em] text-[var(--on-surface)] sm:text-3xl";
const paragraphClass = "text-base leading-7 text-[var(--on-surface-variant)] sm:text-lg sm:leading-8";
const linkClass = "font-medium text-[var(--primary)] underline decoration-[var(--outline-variant)] underline-offset-4 transition-colors hover:decoration-[var(--primary)]";

/** Same easing curve and reveal rhythm used across the home (hero, features, platforms, faq). */
const easing = [0.22, 1, 0.36, 1] as const;
const textItem = { hidden: { opacity: 1, y: 18 }, visible: { opacity: 1, y: 0 } };

/** Purely decorative, not translatable content — paired by index with dictionary.soilMap.glossary. */
const glossaryIcons = [Layers, Tag, FileText] as const;

interface SoilMapContentProps {
  province: ProvinceConfig;
  /** Survey and series names available for the province, rendered in the initial HTML. */
  names: readonly string[];
}

export function SoilMapContent({ province, names }: SoilMapContentProps) {
  const reducedMotion = useReducedMotion();
  const { dictionary } = useI18n();
  const soilMap = dictionary[province.dictionaryKey];
  const otherProvinces = getOtherProvinces(province);
  const heroImageSrc = province.heroImageSrc ?? province.imageSrc;

  return (
    <main id="contenido" tabIndex={-1} className="outline-none">
      {/* 1. Hero */}
      <section className={`relative isolate overflow-hidden px-5 pt-14 sm:px-8 sm:pt-16 lg:pt-20 ${province.heroScreenshot ? "pb-20 sm:flex sm:min-h-[76svh] sm:flex-col sm:justify-center sm:pb-24 lg:min-h-[92svh] lg:pb-28" : "pb-14 sm:pb-16"}`}>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,var(--hero-glow)_0%,transparent_46%)] opacity-70 dark:opacity-40" aria-hidden="true" />
        {province.heroScreenshot && heroImageSrc ? (
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 1, ease: easing }}
              className="absolute inset-0"
            >
              <Image
                src={heroImageSrc}
                alt={soilMap.imageAlt}
                fill
                priority
                sizes="100vw"
                className={province.heroImageClassName ?? defaultHeroImageClassName}
                style={{
                  maskImage: "radial-gradient(ellipse 85% 72% at 50% 46%, black 30%, transparent 88%)",
                  WebkitMaskImage: "radial-gradient(ellipse 85% 72% at 50% 46%, black 30%, transparent 88%)",
                }}
              />
            </motion.div>
            {/* Broad, soft darkening behind the headline column — a single smooth falloff, never a flat dark core, so edges stay naturally more visible without a hard boundary. */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_50%_42%,var(--surface)_0%,transparent_100%)] opacity-60 dark:opacity-[0.55]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--surface)_0%,transparent_16%,transparent_78%,var(--surface)_100%)]" />
          </div>
        ) : null}
        <motion.div
          className="mx-auto w-full max-w-3xl text-center"
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.085, delayChildren: reducedMotion ? 0 : 0.08 } } }}
        >
          <motion.p variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.5, ease: easing }} className="inline-flex items-center gap-2 rounded-full border border-[var(--outline-variant)] bg-[var(--surface-container)]/72 px-3.5 py-1.5 text-xs font-semibold tracking-[0.04em] text-[var(--on-surface-variant)] shadow-sm backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
            {soilMap.badge}
          </motion.p>
          <motion.h1 variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.62, ease: easing }} className={province.heroScreenshot ? "mt-9 text-5xl font-bold leading-[1.08] tracking-[-0.05em] text-[var(--on-surface)] sm:mt-10 sm:text-6xl sm:leading-[1.05] lg:text-7xl lg:leading-[1.03]" : "mt-7 text-4xl font-bold tracking-[-0.05em] text-[var(--on-surface)] sm:text-5xl lg:text-6xl"}>{soilMap.title}</motion.h1>
          <motion.p variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.56, ease: easing }} className={`mx-auto max-w-2xl ${paragraphClass} ${province.heroScreenshot ? "mt-7 sm:mt-8" : "mt-6"}`}>{soilMap.subtitle}</motion.p>
          <motion.div variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.56, ease: easing }} className={`flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center ${province.heroScreenshot ? "mt-11 sm:mt-12" : "mt-8"}`}>
            <motion.a href={ANDROID_DOWNLOAD_URL} onClick={(event) => recordAndroidPlayButtonClick(event.isTrusted)} className={downloadButtonClass} whileHover={reducedMotion ? undefined : { y: -2, transition: { duration: 0.28, ease: easing } }} whileTap={reducedMotion ? undefined : { scale: 0.99 }}>
              <span className="grid size-6 -translate-x-[3px] shrink-0 place-items-center" aria-hidden="true"><GooglePlayIcon size={25} /></span>
              <span>{dictionary.hero.downloadAndroid}</span>
            </motion.a>
            <motion.a href={WINDOWS_DOWNLOAD_URL} className={downloadButtonClass} whileHover={reducedMotion ? undefined : { y: -2, transition: { duration: 0.28, ease: easing } }} whileTap={reducedMotion ? undefined : { scale: 0.99 }}>
              <span className="grid size-6 -translate-x-[3px] shrink-0 place-items-center" aria-hidden="true"><PlatformIcon platform="windows" size={21} /></span>
              <span>{dictionary.hero.downloadWindows}</span>
            </motion.a>
          </motion.div>
          <motion.div variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.5, ease: easing }}>
            <Link href="/" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-[var(--primary)] transition-colors duration-200 hover:bg-[var(--primary-container)] hover:text-[var(--on-primary-container)]">
              <ArrowLeft aria-hidden="true" size={18} /> {dictionary.legal.backHome}
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Qué es + INTA: bloque informativo principal, con glosario visual, stats y una captura */}
      <section className="px-5 pb-14 sm:px-8 sm:pb-16">
        {province.heroScreenshot && province.imageSrc ? (
          <div className="mx-auto w-full max-w-5xl">
            <motion.div
              className="mx-auto max-w-2xl text-center"
              initial={reducedMotion ? false : { opacity: 1, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: reducedMotion ? 0 : 0.6, ease: easing }}
            >
              <h2 className="text-4xl font-bold tracking-[-0.04em] text-[var(--on-surface)] sm:text-5xl lg:text-6xl">{soilMap.showcase.headline}</h2>
              <p className={`mx-auto mt-4 max-w-xl ${paragraphClass}`}>{soilMap.showcase.supporting}</p>
            </motion.div>

            <motion.div
              className="relative mx-auto mt-12 w-full max-w-4xl sm:mt-14"
              initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reducedMotion ? 0 : 0.7, ease: easing }}
            >
              <div className="pointer-events-none absolute inset-x-10 -bottom-6 -z-10 h-20 rounded-full bg-[var(--primary)] opacity-[0.14] blur-[54px] dark:opacity-[0.09]" aria-hidden="true" />
              <ImageLightbox src={province.imageSrc} alt={soilMap.imageAlt} className="overflow-hidden rounded-[1.75rem] border border-[var(--outline-variant)] shadow-[0_24px_60px_rgb(14_20_14/0.16)] dark:shadow-[0_28px_70px_rgb(0_0_0/0.4)]">
                <Image src={province.imageSrc} alt={soilMap.imageAlt} width={1920} height={1080} className="h-auto w-full" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 86vw, 896px" />
              </ImageLightbox>
            </motion.div>

            <motion.dl
              className="mx-auto mt-10 flex max-w-lg flex-wrap items-start justify-center gap-x-10 gap-y-5 text-center sm:mt-12"
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.08 } } }}
            >
              {soilMap.stats.map((stat) => (
                <motion.div key={stat.label} variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.45, ease: easing }} className="flex flex-col items-center">
                  <dd className="text-xl font-semibold tracking-[-0.03em] text-[var(--on-surface)] sm:text-2xl">{stat.value}</dd>
                  <dt className="mt-1 text-xs font-medium text-[var(--on-surface-variant)]">{stat.label}</dt>
                </motion.div>
              ))}
            </motion.dl>

            <motion.div
              className="mx-auto mt-14 grid max-w-4xl gap-x-8 gap-y-6 border-t border-[var(--outline-variant)] pt-10 sm:mt-16 sm:grid-cols-3 sm:pt-12"
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.08 } } }}
            >
              {soilMap.glossary.map(({ term, description }, index) => {
                const Icon = glossaryIcons[index];
                return (
                  <motion.div key={term} variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.45, ease: easing }} className="flex items-start gap-2.5">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--primary-container)]/70 text-[var(--on-primary-container)]" aria-hidden="true"><Icon size={13} strokeWidth={1.8} /></span>
                    <div>
                      <dt className="text-xs font-semibold text-[var(--on-surface)]">{term}</dt>
                      <dd className="mt-0.5 text-xs leading-5 text-[var(--on-surface-variant)]">{description}</dd>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.p
              className="mx-auto mt-8 max-w-2xl text-center text-xs leading-5 text-[var(--on-surface-variant)] sm:mt-10"
              initial={reducedMotion ? false : { opacity: 1, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: reducedMotion ? 0 : 0.45, ease: easing }}
            >
              {soilMap.inta.paragraph}{" "}
              <Link href="/data-sources" className={linkClass}>{soilMap.inta.linkLabel}</Link>
            </motion.p>
          </div>
        ) : (
          <motion.article
            className={`relative isolate mx-auto w-full max-w-5xl overflow-hidden ${cardClass} p-6 sm:p-10 lg:p-12`}
            initial={reducedMotion ? false : { opacity: 1, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: easing }}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 -z-10 size-72 rounded-full bg-[var(--primary-container)] opacity-25 blur-[90px] dark:opacity-15" aria-hidden="true" />
            <div className="grid gap-10 lg:grid-cols-[0.72fr_1fr] lg:items-center lg:gap-8">
              <div>
                <h2 id="que-es-un-mapa-de-suelos-title" className={h2Class}>{soilMap.intro.title}</h2>
                <p className={`mt-3 ${paragraphClass}`}>{soilMap.intro.paragraph}</p>

                <motion.dl
                  className="mt-7 space-y-4"
                  initial={reducedMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.09 } } }}
                >
                  {soilMap.glossary.map(({ term, description }, index) => {
                    const Icon = glossaryIcons[index];
                    return (
                      <motion.div key={term} variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.48, ease: easing }} className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--primary-container)] text-[var(--on-primary-container)]" aria-hidden="true"><Icon size={17} strokeWidth={1.8} /></span>
                        <div>
                          <dt className="text-sm font-semibold text-[var(--on-surface)]">{term}</dt>
                          <dd className="text-sm leading-6 text-[var(--on-surface-variant)]">{description}</dd>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.dl>
              </div>

              <motion.div
                className="relative"
                initial={reducedMotion ? false : { opacity: 1, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, ease: easing }}
                whileHover={reducedMotion ? undefined : { y: -4, transition: { duration: 0.22, ease: easing } }}
              >
                <div className="pointer-events-none absolute inset-x-6 -bottom-4 -z-10 h-16 rounded-full bg-[var(--primary)] opacity-[0.14] blur-[42px] dark:opacity-[0.1]" aria-hidden="true" />
                {province.imageSrc ? (
                  <ImageLightbox src={province.imageSrc} alt={soilMap.imageAlt}>
                    <LaptopMockup screenSrc={province.imageSrc} screenAlt={soilMap.imageAlt} deviceLabel={soilMap.deviceLabel} className="w-full" />
                  </ImageLightbox>
                ) : (
                  <div
                    role="img"
                    aria-label={soilMap.imageAlt}
                    className="mx-auto h-72 w-full max-w-sm bg-[var(--primary)] sm:h-96"
                    style={{ mask: `url("${province.silhouetteSrc}") center / contain no-repeat`, WebkitMask: `url("${province.silhouetteSrc}") center / contain no-repeat` }}
                  />
                )}
              </motion.div>
            </div>

            <motion.div
              className="mt-10 border-t border-[var(--outline-variant)] pt-8"
              initial={reducedMotion ? false : { opacity: 1, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reducedMotion ? 0 : 0.55, ease: easing }}
            >
              <h2 id="suelosar-y-inta-title" className={h2Class}>{soilMap.inta.title}</h2>
              <p className={`mt-3 max-w-2xl ${paragraphClass}`}>{soilMap.inta.paragraph}{" "}
                <Link href="/data-sources" className={linkClass}>{soilMap.inta.linkLabel}</Link>
              </p>
              <dl className="mt-6 grid max-w-md grid-cols-3">
                {soilMap.stats.map((stat) => (
                  <div key={stat.label} className="flex min-w-0 flex-col border-l border-[var(--outline-variant)] px-3 first:border-l-0 sm:px-4">
                    <dd className="text-2xl font-semibold tracking-[-0.035em] text-[var(--on-surface)] sm:text-3xl">{stat.value}</dd>
                    <dt className="mt-1 text-xs font-medium text-[var(--on-surface-variant)]">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </motion.div>
          </motion.article>
        )}
      </section>

      {/* Para qué sirve + cómo consultar + cobertura: franja compacta de tres columnas */}
      <section className="px-5 pb-14 sm:px-8 sm:pb-16">
        <motion.div
          className="mx-auto grid w-full max-w-5xl gap-8 sm:grid-cols-3"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.1 } } }}
        >
          <motion.div variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.55, ease: easing }}>
            <h2 id="para-que-sirve-title" className="text-lg font-bold tracking-[-0.025em] text-[var(--on-surface)]">{soilMap.usage.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {soilMap.usage.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[var(--on-surface-variant)]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.55, ease: easing }}>
            <h2 id="como-consultar-title" className="text-lg font-bold tracking-[-0.025em] text-[var(--on-surface)]">{soilMap.howTo.title}</h2>
            <p className="mt-4 text-sm leading-6 text-[var(--on-surface-variant)]">{soilMap.howTo.text}{" "}
              <Link href="/#features" className={linkClass}>{soilMap.howTo.linkLabel}</Link>
            </p>
          </motion.div>

          <motion.div variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.55, ease: easing }}>
            <h2 id="cobertura-title" className="text-lg font-bold tracking-[-0.025em] text-[var(--on-surface)]">{soilMap.coverage.title}</h2>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--outline-variant)] bg-[var(--surface-container)]/72 px-3 py-1 text-xs font-semibold text-[var(--on-surface)]">
              <span className="size-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              {soilMap.badge}
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--on-surface-variant)]">{soilMap.coverage.text}</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Listado de cartas y series: siempre en el HTML; se despliega sin JavaScript */}
      <section className="px-5 pb-14 sm:px-8 sm:pb-16" aria-labelledby="listado-title">
        <div className={`mx-auto w-full max-w-5xl ${cardClass} p-6 sm:p-10`}>
          <h2 id="listado-title" className={h2Class}>{soilMap.nameIndex.title}</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--on-surface-variant)]">{soilMap.nameIndex.text}</p>
          <details className="mt-5">
            <summary className="w-fit cursor-pointer rounded-md py-2 text-sm font-semibold text-[var(--primary)]">{soilMap.nameIndex.toggle}</summary>
            <ul className="mt-4 columns-2 gap-x-6 text-sm leading-6 text-[var(--on-surface-variant)] sm:columns-3 lg:columns-4">
              {names.map((name) => <li key={name} className="break-inside-avoid">{name}</li>)}
            </ul>
          </details>
        </div>
      </section>

      {/* FAQ — siempre presente en el HTML, sin depender de interacción JS */}
      <section id="preguntas-frecuentes" className="px-5 pb-14 sm:px-8 sm:pb-16" aria-labelledby="preguntas-frecuentes-title">
        <div className="mx-auto w-full max-w-4xl">
          <motion.h2
            id="preguntas-frecuentes-title"
            className={`text-center ${h2Class}`}
            initial={reducedMotion ? false : { opacity: 1, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, ease: easing }}
          >
            {soilMap.faq.title}
          </motion.h2>
          <motion.div
            className="mt-8 grid gap-3"
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.07 } } }}
          >
            {soilMap.faq.items.map((item) => (
              <motion.div key={item.question} variants={textItem} transition={{ duration: reducedMotion ? 0 : 0.48, ease: easing }} className={`${cardClass} p-5 transition-[background-color,box-shadow] duration-300 hover:bg-[var(--surface-container-high)] hover:shadow-md sm:p-7`}>
                <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--on-surface)] sm:text-lg">{item.question}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--on-surface-variant)] sm:text-base sm:leading-7">{item.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cierre con CTA de descarga y enlaces internos */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <motion.div
          className={`relative isolate mx-auto w-full max-w-6xl overflow-hidden ${cardClass} px-6 py-14 text-center sm:px-10 sm:py-16`}
          initial={reducedMotion ? false : { opacity: 1, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: easing }}
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--primary-container)] opacity-35 blur-[100px] dark:opacity-20" aria-hidden="true" />
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-[-0.045em] text-[var(--on-surface)] sm:text-4xl">{soilMap.closing.title}</h2>
          <p className={`mx-auto mt-5 max-w-2xl ${paragraphClass}`}>{soilMap.closing.text}</p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <motion.a href={ANDROID_DOWNLOAD_URL} onClick={(event) => recordAndroidPlayButtonClick(event.isTrusted)} className={downloadButtonClass} whileHover={reducedMotion ? undefined : { y: -2, transition: { duration: 0.28, ease: easing } }} whileTap={reducedMotion ? undefined : { scale: 0.99 }}>
              <span className="grid size-6 -translate-x-[5px] shrink-0 place-items-center" aria-hidden="true"><GooglePlayIcon size={20} /></span>
              <span>{dictionary.hero.downloadAndroid}</span>
            </motion.a>
            <motion.a href={WINDOWS_DOWNLOAD_URL} className={downloadButtonClass} whileHover={reducedMotion ? undefined : { y: -2, transition: { duration: 0.28, ease: easing } }} whileTap={reducedMotion ? undefined : { scale: 0.99 }}>
              <span className="grid size-6 -translate-x-[5px] shrink-0 place-items-center" aria-hidden="true"><PlatformIcon platform="windows" size={19} /></span>
              <span>{dictionary.hero.downloadWindows}</span>
            </motion.a>
          </div>
          <p className="mt-7 text-sm text-[var(--on-surface-variant)]">
            <Link href="/" className={linkClass}>{dictionary.legal.backHome}</Link>
            {" · "}
            <Link href="/data-sources" className={linkClass}>{dictionary.footer.dataSourcesTitle}</Link>
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {otherProvinces.map(({ slug, path, catalogKey }) => (
              <li key={slug}><Link href={path} className={linkClass}>{dictionary.catalog.provinceLinkPrefix} {dictionary.catalog.cards[catalogKey].title}</Link></li>
            ))}
          </ul>
        </motion.div>
      </section>
    </main>
  );
}
