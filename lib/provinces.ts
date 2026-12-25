import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * Content shape a provincial soil-map landing needs. Each province's actual copy lives in its own
 * key inside the i18n dictionary (see `dictionaryKey` below) so the page stays translatable through
 * `useI18n()` — this type only describes the shape, never the content itself.
 */
export type ProvinceSoilMapContent = Dictionary["soilMap"];

interface ProvinceCatalogBase {
  /** URL-safe identifier, e.g. "buenos-aires". */
  slug: string;
  /** Key for this province's translated catalog card copy. */
  catalogKey: keyof Dictionary["catalog"]["cards"];
  /** Verified vector boundary asset used for the catalog silhouette. */
  silhouetteSrc: string;
}

/** A province with a published soil-map landing page. */
export interface ProvinceConfig extends ProvinceCatalogBase {
  availability: "available";
  /** Route this province's landing is served at. */
  path: string;
  /**
   * Verified amount of soil documents in the app. Units differ (Buenos Aires surveys vs. soil series),
   * so they are always shown with their unit and never added together.
   */
  soilData: { count: number; unit: "surveys" | "series" };
  /** Key into the i18n dictionary holding this province's `ProvinceSoilMapContent`. */
  dictionaryKey: "soilMap" | "soilMapSantaFe" | "soilMapCordoba" | "soilMapSanLuis";
  /** Main product screenshot. Omit it until a real capture of this province exists: the page shows the silhouette instead. */
  imageSrc?: string;
  /** Whether the hero also shows a background screenshot above the download buttons. Opt-in per province so existing landings render unchanged. */
  heroScreenshot?: boolean;
  /** Background image for the hero when `heroScreenshot` is true. Falls back to `imageSrc` when omitted. */
  heroImageSrc?: string;
  /**
   * Tailwind classes controlling the hero background image's crop and opacity (object-position +
   * opacity per breakpoint/theme). Each source photo has its own brightness and composition, so this
   * isn't shared — it overrides the default tuned for Santa Fe's image when provided.
   */
  heroImageClassName?: string;
}

/** A visible catalog entry that must not link anywhere until its landing page is published. */
export interface UpcomingProvinceConfig extends ProvinceCatalogBase {
  availability: "coming-soon";
}

export type ProvinceCatalogConfig = ProvinceConfig | UpcomingProvinceConfig;

export const defaultHeroImageClassName = "object-cover object-center opacity-[0.62] dark:opacity-[0.5] sm:opacity-[0.42] dark:sm:opacity-[0.34]";

/** Lighter, sparser maps than Santa Fe's need noticeably higher opacity to read against the background. */
const lightMapHeroImageClassName = "object-cover object-center opacity-[0.78] dark:opacity-[0.65] sm:opacity-[0.65] dark:sm:opacity-[0.55]";

export const buenosAiresProvince: ProvinceConfig = {
  slug: "buenos-aires",
  path: "/mapa-suelos-buenos-aires",
  availability: "available",
  catalogKey: "buenosAires",
  silhouetteSrc: "/images/provinces/buenos-aires.svg",
  soilData: { count: 386, unit: "surveys" },
  dictionaryKey: "soilMap",
  imageSrc: "/images/screenshots/captura-buenos-aires.png",
  heroImageSrc: "/images/screenshots/hero-buenos-aires.png",
  heroScreenshot: true,
  heroImageClassName: lightMapHeroImageClassName,
};

export const santaFeProvince: ProvinceConfig = {
  slug: "santa-fe",
  path: "/mapa-suelos-santa-fe",
  availability: "available",
  catalogKey: "santaFe",
  silhouetteSrc: "/images/provinces/santa-fe.svg",
  soilData: { count: 213, unit: "series" },
  dictionaryKey: "soilMapSantaFe",
  imageSrc: "/images/screenshots/captura-santa-fe.png",
  heroImageSrc: "/images/screenshots/hero-santa-fe.png",
  heroScreenshot: true,
};

export const cordobaProvince: ProvinceConfig = {
  slug: "cordoba",
  path: "/mapa-suelos-cordoba",
  availability: "available",
  catalogKey: "cordoba",
  silhouetteSrc: "/images/provinces/cordoba.svg",
  soilData: { count: 409, unit: "series" },
  dictionaryKey: "soilMapCordoba",
  imageSrc: "/images/screenshots/captura-cordoba.png",
  heroImageSrc: "/images/screenshots/hero-cordoba.png",
  heroScreenshot: true,
  heroImageClassName: lightMapHeroImageClassName,
};

export const sanLuisProvince: ProvinceConfig = {
  slug: "san-luis",
  path: "/mapa-suelos-san-luis",
  availability: "available",
  catalogKey: "sanLuis",
  silhouetteSrc: "/images/provinces/san-luis.svg",
  soilData: { count: 70, unit: "series" },
  dictionaryKey: "soilMapSanLuis",
  imageSrc: "/images/screenshots/captura-san-luis.png",
  heroImageSrc: "/images/screenshots/hero-san-luis.png",
  heroScreenshot: true,
  heroImageClassName: lightMapHeroImageClassName,
};

/**
 * Catalog registry for provinces that are available or in preparation. Available entries carry
 * their published route and page content; upcoming entries remain non-interactive until activated.
 */
export const provinces: readonly ProvinceCatalogConfig[] = [buenosAiresProvince, santaFeProvince, cordobaProvince, sanLuisProvince];

/** Province being worked on: outlined, never colored, on the coverage map. No date is promised. */
export const nextProvince = { slug: "entre-rios", name: "Entre Ríos" } as const;

/** Provinces with a published page, in catalog order. */
export const publishedProvinces: readonly ProvinceConfig[] = provinces.filter(
  (province): province is ProvinceConfig => province.availability === "available",
);

/** Every other published province, used for the internal links between landings. */
export function getOtherProvinces(current: ProvinceConfig): readonly ProvinceConfig[] {
  return publishedProvinces.filter(({ slug }) => slug !== current.slug);
}
