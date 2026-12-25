import { siteConfig } from "@/lib/site";
import { ANDROID_DOWNLOAD_URL, WINDOWS_DOWNLOAD_URL } from "@/lib/downloads";

export function SoftwareApplicationJsonLd() {
  const organizationId = `${siteConfig.url}/#organization`;
  const applicationId = `${siteConfig.url}/#software-application`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "SuelosAR",
        url: siteConfig.url,
        logo: `${siteConfig.url}/icon.png`,
        email: siteConfig.contactEmail,
        sameAs: [siteConfig.githubUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "SuelosAR",
        alternateName: "SuelosAR GIS",
        inLanguage: "es-AR",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": applicationId,
        name: "SuelosAR",
        alternateName: "SuelosAR GIS",
        url: siteConfig.url,
        image: `${siteConfig.url}/opengraph-image`,
        screenshot: [
          `${siteConfig.url}/images/screenshots/hero-windows.png`,
          `${siteConfig.url}/images/screenshots/hero-android.png`,
        ],
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "GIS Application",
        operatingSystem: ["Android 10 or later", "Windows 10", "Windows 11"],
        softwareRequirements: "Android 10 or later, or Windows 10/11",
        downloadUrl: [
          ANDROID_DOWNLOAD_URL,
          new URL(WINDOWS_DOWNLOAD_URL, siteConfig.url).toString(),
        ],
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "ARS",
          availability: "https://schema.org/OnlineOnly",
        },
        publisher: { "@id": organizationId },
        areaServed: ["Buenos Aires", "Santa Fe", "Córdoba", "San Luis"].map((name) => ({
          "@type": "AdministrativeArea",
          name: `Provincia de ${name}`,
          containedInPlace: { "@type": "Country", name: "Argentina" },
        })),
        description: "Aplicación GIS independiente para consultar mapas de suelos, Cartas de Suelo y series de suelo de las Provincias de Buenos Aires, Santa Fe, Córdoba y San Luis, basados en cartografía del INTA y organismos provinciales.",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c") }}
    />
  );
}
