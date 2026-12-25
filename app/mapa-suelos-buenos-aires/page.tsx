import { SoilMapJsonLd } from "@/components/seo/soil-map-json-ld";
import { SoilMapContent } from "@/components/soil-map/soil-map-content";
import { createPageMetadata } from "@/lib/metadata";
import { buenosAiresProvince } from "@/lib/provinces";
import { buenosAiresSoilNames } from "@/lib/soil-names";

const title = "Mapa y Cartas de Suelo de Buenos Aires";
const description = "Mapa de suelos de Buenos Aires con 386 Cartas de Suelo en PDF y 17 fichas de series de Patagones y Villarino. Cartografía del INTA, también sin conexión.";
export const metadata = createPageMetadata(title, description, buenosAiresProvince.path);

export default function MapaSuelosBuenosAiresPage() {
  return (
    <>
      <SoilMapJsonLd province={buenosAiresProvince} pageTitle={title} pageDescription={description} />
      <SoilMapContent province={buenosAiresProvince} names={buenosAiresSoilNames} />
    </>
  );
}
