import { Metadata } from "next"
import Link from "next/link"
import { PortfolioGallery } from "./PortfolioGallery"
import { getAllProperties } from "@/sanity/lib/queries"

export const metadata: Metadata = {
    title: "Real Estate Photography Portfolio — West TX & NM | Lighthaus",
    description: "Real estate, Airbnb, and aerial photography for agents across Lubbock, Clovis, Muleshoe, and the West Texas–Eastern NM market. HDR, Matterport, drone.",
    alternates: { canonical: "/portfolio" },
    openGraph: {
        title: "Real Estate Photography Portfolio — West TX & NM | Lighthaus",
        description: "Real estate, Airbnb, and aerial photography for agents across Lubbock, Clovis, Muleshoe, and the West Texas–Eastern NM market. HDR, Matterport, drone.",
    }
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home",      "item": "https://www.lighthausstudio.com/" },
    { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": "https://www.lighthausstudio.com/portfolio" }
  ]
};

export default async function PortfolioPage() {
    const properties = await getAllProperties();
    
    const collectionSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": "https://www.lighthausstudio.com/portfolio#collection",
      "url": "https://www.lighthausstudio.com/portfolio",
      "name": "Real Estate Photography Portfolio — West Texas & Eastern NM",
      "description": "Real estate, Airbnb, and aerial photography portfolio. Booking shoots in Lubbock, Clovis, Portales, and the West Texas–Eastern New Mexico corridor.",
      "isPartOf": { "@id": "https://www.lighthausstudio.com/#localbusiness" },
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": properties.length,
        "itemListElement": properties.map((p, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "url": `https://www.lighthausstudio.com/portfolio/${p.slug}`,
          "name": p.title,
          "image": `https://www.lighthausstudio.com${p.images[0].src}`
        }))
      }
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
            <PortfolioGallery properties={properties}>
                <section className="border-t border-neutral-800 bg-neutral-950 py-16 md:py-20">
                    <div className="container-custom max-w-4xl">
                        <h2 className="text-3xl font-bold leading-[1.1] text-neutral-50 sm:text-4xl">How to use this real estate photography portfolio</h2>
                        <div className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-300">
                            <p className="max-w-[68ch]">
                                Every shoot above is a real listing, photographed and edited by Natalie. Open one to see the full set the agent received,
                                along with a short note about the shoot. That is the best way to judge what your
                                own listing would look like: not one hero photo, but the whole gallery, including the small bedrooms and the hall bath.
                            </p>
                            <p className="max-w-[68ch]">
                                Use the filters to compare listing types, and notice how HDR keeps bright windows and darker interiors balanced in the
                                same frame. If you are comparing photographers, look
                                for straight vertical lines, true colors on walls and floors, and windows that show the view instead of a white glare.
                            </p>
                            <p className="max-w-[68ch]">
                                Looking for work near you? See our pages for{" "}
                                <Link href="/real-estate-photography-lubbock-tx" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Lubbock real estate photography</Link>,{" "}
                                <Link href="/real-estate-photography-clovis-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Clovis real estate photography</Link>,{" "}
                                <Link href="/real-estate-photography-muleshoe-tx" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Muleshoe real estate photography</Link>, and{" "}
                                <Link href="/real-estate-photography-amarillo-tx" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Amarillo real estate photography</Link>,
                                or read about our{" "}
                                <Link href="/drone-photography-lubbock-tx-clovis-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">drone photography</Link> and{" "}
                                <Link href="/matterport-3d-tours-lubbock-tx-clovis-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Matterport 3D tours</Link>.
                            </p>
                        </div>
                    </div>
                </section>
            </PortfolioGallery>
        </>
    )
}
