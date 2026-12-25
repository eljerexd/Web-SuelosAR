import { SoilMapJsonLd } from "@/components/seo/soil-map-json-ld";
import { SoilMapContent } from "@/components/soil-map/soil-map-content";
import { createPageMetadata } from "@/lib/metadata";
import { cordobaProvince } from "@/lib/provinces";
import { cordobaSoilNames } from "@/lib/soil-names";

const title = "Mapa y Cartas de Suelo de Córdoba";
const description = "Mapa de suelos de Córdoba con 409 series de suelo descriptas en PDF, basado en las Cartas de Suelos del INTA y el Gobierno de Córdoba. Gratis en SuelosAR.";

export const metadata = createPageMetadata(title, description, cordobaProvince.path);

export default function MapaSuelosCordobaPage() {
  return (
    <>
      <SoilMapJsonLd province={cordobaProvince} pageTitle={title} pageDescription={description} />
      <SoilMapContent province={cordobaProvince} names={cordobaSoilNames} />
    </>
  );
}
