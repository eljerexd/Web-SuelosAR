import { SoilMapJsonLd } from "@/components/seo/soil-map-json-ld";
import { SoilMapContent } from "@/components/soil-map/soil-map-content";
import { createPageMetadata } from "@/lib/metadata";
import { sanLuisProvince } from "@/lib/provinces";
import { sanLuisSoilNames } from "@/lib/soil-names";

const title = "Mapa y Cartas de Suelo de San Luis";
const description = "Mapa de suelos de San Luis con 70 series de suelo y la composición de cada unidad, basado en Cartas de Suelos del INTA. Gratis para Android y Windows.";

export const metadata = createPageMetadata(title, description, sanLuisProvince.path);

export default function MapaSuelosSanLuisPage() {
  return (
    <>
      <SoilMapJsonLd province={sanLuisProvince} pageTitle={title} pageDescription={description} />
      <SoilMapContent province={sanLuisProvince} names={sanLuisSoilNames} />
    </>
  );
}
