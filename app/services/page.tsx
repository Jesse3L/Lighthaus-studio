import { Section } from "@/components/shared/Section"
import { getSitePhotos } from "@/sanity/lib/site-photos"
import { H1, H2, Lead } from "@/components/shared/Typography"
import { Card } from "@/components/shared/Card"
import { Button } from "@/components/shared/Button"
import Link from "next/link"
import Image from "next/image"
import { Check } from "lucide-react"

import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Real Estate Photography Services | Lighthaus Studio",
    description: "HDR listing photos, Matterport 3D virtual tours, drone photography, 4K video, and floor plans for Clovis NM, Portales NM, Lubbock TX, and Eastern New Mexico. 48-hour delivery.",
    alternates: { canonical: "/services" },
    openGraph: {
        title: "Real Estate Photography Services | Lighthaus Studio",
        description: "HDR listing photos, Matterport 3D virtual tours, drone photography, 4K video, and floor plans for Clovis NM, Portales NM, Lubbock TX, and Eastern New Mexico. 48-hour delivery.",
    }
}

const servicesSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.lighthausstudio.com/services#hdr-photography",
    "name": "HDR Real Estate Photography",
    "serviceType": "Real Estate Photography",
    "description": "HDR interior and exterior photography for residential listings, builders, and short-term rentals in Lubbock, Clovis, and surrounding West Texas communities. Blue-sky replacement included when needed, delivered within 48 hours.",
    "provider": { "@id": "https://www.lighthausstudio.com/#organization" },
    "areaServed": [
      { "@type": "City", "name": "Muleshoe" },
      { "@type": "City", "name": "Lubbock" },
      { "@type": "City", "name": "Clovis" },
      { "@type": "City", "name": "Portales" }
    ],
    "offers": { "@type": "Offer", "priceCurrency": "USD", "price": "199", "availability": "https://schema.org/InStock" }
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.lighthausstudio.com/services#video-tours",
    "name": "Cinematic Real Estate Video Tours",
    "serviceType": "Real Estate Video Production",
    "description": "Cinematic walkthrough video of the property, edited with music and branded intro/outro, delivered within 72 hours of the shoot. Used by agents for social posts, Reels, and MLS video fields.",
    "provider": { "@id": "https://www.lighthausstudio.com/#organization" },
    "areaServed": [
      { "@type": "City", "name": "Muleshoe" },
      { "@type": "City", "name": "Lubbock" },
      { "@type": "City", "name": "Clovis" },
      { "@type": "City", "name": "Portales" }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.lighthausstudio.com/services#aerial-drone",
    "name": "Aerial and Drone Real Estate Photography",
    "serviceType": "Aerial Photography",
    "description": "FAA Part 107-compliant aerial stills and video capturing the lot, roofline, surrounding neighborhood, and acreage context. Useful for rural listings, larger lots, and properties where location matters as much as the structure.",
    "provider": { "@id": "https://www.lighthausstudio.com/#organization" },
    "areaServed": [
      { "@type": "City", "name": "Muleshoe" },
      { "@type": "City", "name": "Lubbock" },
      { "@type": "City", "name": "Clovis" },
      { "@type": "City", "name": "Portales" }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.lighthausstudio.com/services#matterport-3d",
    "name": "Matterport 3D Virtual Tours",
    "serviceType": "Virtual Tour",
    "description": "Matterport-captured 3D walkthrough tours hosted with a shareable link. Buyers explore the floor plan at their own pace, which qualifies serious out-of-market leads and reduces wasted showings.",
    "provider": { "@id": "https://www.lighthausstudio.com/#organization" },
    "areaServed": [
      { "@type": "City", "name": "Muleshoe" },
      { "@type": "City", "name": "Lubbock" },
      { "@type": "City", "name": "Clovis" },
      { "@type": "City", "name": "Portales" }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.lighthausstudio.com/services#floor-plans",
    "name": "2D Floor Plans for Real Estate Listings",
    "serviceType": "Floor Plan Drawing",
    "description": "Branded 2D floor plans with room dimensions for MLS, brochures, and open-house handouts. Generated on-site alongside photo and video capture so no extra visit is needed.",
    "provider": { "@id": "https://www.lighthausstudio.com/#organization" },
    "areaServed": [
      { "@type": "City", "name": "Muleshoe" },
      { "@type": "City", "name": "Lubbock" },
      { "@type": "City", "name": "Clovis" },
      { "@type": "City", "name": "Portales" }
    ]
  }
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home",      "item": "https://www.lighthausstudio.com/" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.lighthausstudio.com/services" }
  ]
};

export default async function ServicesPage() {
    const { services: sp } = await getSitePhotos()
    const services = [
        {
            id: "hdr-photography",
            title: "HDR Photography",
            desc: "Hand-blended HDR frames shot with a Canon R8 on a leveled tripod. Window light holds, verticals stay vertical, floors read flat. Blue-sky replacement is included for the days the West Texas sky does not cooperate.",
            more: { href: "/photography-for-real-estate-agents", label: "How we work with agents and brokerages" },
            features: ["Blue Sky Guarantee", "TV Screen Replacement", "Fireplace Fire Addition", "Window View Clarity"],
            photo: sp.hdr
        },
        {
            id: "video",
            title: "Cinematic Video Tours",
            desc: "Stabilized 4K video walk-throughs with licensed music, delivered as a 16:9 cut for MLS and a 9:16 vertical for Reels and stories. One shoot, every format an agent actually posts.",
            more: { href: "/real-estate-video-lubbock-tx-clovis-nm", label: "Real estate video in Lubbock & Clovis" },
            features: ["4K Resolution", "Licensed Music", "Branded & Unbranded Links", "Social Media Cut (Vertical)"],
            photo: sp.video
        },
        {
            id: "drone",
            title: "Aerial / Drone",
            desc: "FAA Part 107-compliant aerial stills and 4K video, flown to show the lot line, the roof condition, and the approach from the main road. Useful on acreage, corner lots, and rural listings where the structure is only half the story.",
            more: { href: "/drone-photography-lubbock-tx-clovis-nm", label: "Drone photography in Lubbock & Clovis" },
            features: ["High-Res Stills", "4K Aerial Video", "Lot and Approach Context", "Roof Condition Coverage"],
            photo: sp.drone
        },
        {
            id: "matterport",
            title: "Matterport 3D Tours",
            desc: "Captured with a Matterport Pro3 so buyers walk the floor plan themselves, measure rooms, and see the doll-house view before they ever book a showing. Cuts the tire-kicker tours out of your calendar.",
            more: { href: "/matterport-3d-tours-lubbock-tx-clovis-nm", label: "Matterport 3D tours in Lubbock & Clovis" },
            features: ["Dollhouse View", "Measurement Tool", "Schematic Floor Plan Generation", "VR Compatible"],
            photo: sp.matterport
        }
    ]

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            {servicesSchema.map((s) => (
              <script
                key={s["@id"]}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
              />
            ))}
            <Section className="bg-neutral-900 text-white text-center" intent="dark">
                <H1 className="text-white mb-4">Real Estate Photography, Drone & 3D Tours — Clovis NM & Lubbock TX</H1>
                <Lead className="text-neutral-400 mx-auto max-w-2xl">
                    Five deliverables, one photographer. Photos in 48 hours, video and 3D tours in 72. Book one package, mix and match, or build a custom shoot around the listing in front of you.
                </Lead>
                <div className="mt-6 mx-auto max-w-2xl">
                    <p className="text-neutral-300">
                        Serving real estate agents across Clovis NM, Portales NM, Cannon AFB, and Lubbock TX — most shoots happen in <Link href="/real-estate-photography-lubbock-tx" className="text-accent hover:underline font-medium">Lubbock</Link>, <Link href="/real-estate-photography-clovis-nm" className="text-accent hover:underline font-medium">Clovis NM</Link>, and the surrounding MLS coverage area.
                    </p>
                </div>
            </Section>

            <Section>
                <div className="space-y-24">
                    {services.map((s, i) => (
                        <div key={i} id={s.id} className={`scroll-mt-28 grid gap-12 lg:grid-cols-2 items-center ${i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                            <div className={`${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                                <H2 className="mb-4">{s.title}</H2>
                                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                    {s.desc}
                                </p>
                                <ul className="space-y-3 mb-8">
                                    {s.features.map((f, idx) => (
                                        <li key={idx} className="flex items-center text-sm md:text-base">
                                            <Check className="mr-3 h-5 w-5 text-accent" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap items-center gap-5">
                                    <Link href="/pricing">
                                        <Button variant="outline">View Pricing</Button>
                                    </Link>
                                    <Link href={s.more.href} className="text-accent font-medium hover:underline">
                                        {s.more.label} &rarr;
                                    </Link>
                                </div>
                            </div>
                            <div className={`${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                                <div className="relative aspect-video rounded-lg overflow-hidden bg-neutral-800">
                                    <Image
                                        src={s.photo.src}
                                        alt={s.photo.alt}
                                        style={s.photo.position ? { objectPosition: s.photo.position } : undefined}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>


                {/* Floor Plan Feature */}
                <div id="floor-plans" className="mt-32 scroll-mt-28 grid gap-12 lg:grid-cols-2 lg:items-center">
                    <div>
                        <H2 className="mb-6">Clear Layouts for Buyers</H2>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                            Clean schematic 2D floor plans with room dimensions, generated from the Matterport scan so the numbers on the plan match the tour. Delivered as JPG and PDF for MLS, brochures, and open-house handouts.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center"><Check className="mr-3 h-5 w-5 text-accent" /> Professional 2D Layout</li>
                            <li className="flex items-center"><Check className="mr-3 h-5 w-5 text-accent" /> Room Measurements</li>
                            <li className="flex items-center"><Check className="mr-3 h-5 w-5 text-accent" /> Delivered in JPG & PDF</li>
                        </ul>
                    </div>
                    <div className="bg-neutral-800 p-8 rounded-lg">
                        <img
                            src={sp.floorPlan.src}
                            alt={sp.floorPlan.alt}
                            className="w-full h-auto shadow-lg rounded"
                        />
                    </div>
                </div>
            </Section >

            <Section className="border-t border-white/5">
                <H2 className="mb-4">Photography for every kind of property</H2>
                <p className="text-lg text-muted-foreground mb-10 max-w-3xl leading-relaxed">
                    Listings are most of what we shoot, but the same gear and eye work for short-term rentals, rent houses, and commercial space.
                </p>
                <ul className="grid gap-px overflow-hidden rounded-xl border border-neutral-800 bg-neutral-800 sm:grid-cols-2">
                    {[
                        { href: "/airbnb-photography-lubbock-tx-clovis-nm", title: "Airbnb & VRBO photography", body: "Hero shots, amenity details, and twilight exteriors that win the click in search results." },
                        { href: "/rental-property-photography-lubbock-tx-clovis-nm", title: "Rental property photography", body: "Fast, honest photos for rent houses, duplexes, and apartments, with volume pricing for landlords." },
                        { href: "/commercial-photography-lubbock-tx-clovis-nm", title: "Commercial photography", body: "Offices, retail, restaurants, shops, and multifamily, with drone and 3D options." },
                        { href: "/photography-for-real-estate-agents", title: "For agents & brokerages", body: "Easy booking, 48-hour delivery, and 10 to 15% off for teams with steady volume." },
                    ].map((c) => (
                        <li key={c.href} className="bg-neutral-900">
                            <Link href={c.href} className="block h-full p-7 hover:bg-neutral-950">
                                <h3 className="text-lg font-semibold text-neutral-50">{c.title}</h3>
                                <p className="mt-2 text-neutral-400 leading-relaxed">{c.body}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section className="bg-neutral-900 border-t border-white/5 text-center py-20 lg:py-32" intent="dark">
                <H2 className="text-white mb-6">Not sure what you need?</H2>
                <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-8 data-fade-in">
                    Reach out and let us know about your listing. We'll help you build the perfect media package.
                </p>
                <div className="flex justify-center gap-4">
                    <Link href="/contact">
                        <Button size="lg" variant="beam">Request a quote</Button>
                    </Link>
                </div>
            </Section>
        </>
    )
}
