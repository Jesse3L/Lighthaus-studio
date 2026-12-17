import { Section } from "@/components/shared/Section"
import { H1, Lead } from "@/components/shared/Typography"
import { PricingPreview } from "@/components/home/PricingPreview"
import { CommercialPricing } from "@/components/home/CommercialPricing"
import { FAQ } from "@/components/home/FAQ"
import { HOME_FAQS, faqSchema as buildFaqSchema } from "@/lib/home-faq"

import { Metadata } from "next"
import Link from "next/link"
import { PACKAGES, TRAVEL_POLICY, TURNAROUND } from "@/lib/business"

const [BASE, PRO, ULTIMATE] = PACKAGES

const COMPARE_ROWS: { label: string; values: [string, string, string] }[] = [
    { label: "Edited HDR photos", values: ["20 to 25", "25 to 30", "25 to 30"] },
    { label: "Drone aerials (FAA Part 107)", values: ["", "Included", "Included"] },
    { label: "Matterport 3D tour", values: ["", "Included", "Included"] },
    { label: "2D floor plan", values: ["", "Included", "Included"] },
    { label: "60 to 90 second walkthrough video", values: ["", "", "Included"] },
    { label: "Vertical cut for Reels and TikTok", values: ["", "", "Included"] },
    { label: "Delivery", values: [`Photos in ${TURNAROUND.photos}`, `Photos ${TURNAROUND.photos}, tour ${TURNAROUND.videoAndTours}`, `Photos ${TURNAROUND.photos}, video ${TURNAROUND.videoAndTours}`] },
]

function PackageComparison() {
    return (
        <section className="bg-neutral-900 py-20 md:py-28">
            <div className="container-custom grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                <div className="space-y-5 text-neutral-300">
                    <h2 className="text-3xl font-bold leading-[1.1] text-neutral-50 sm:text-4xl">What each package includes</h2>
                    <p className="max-w-[52ch] leading-relaxed">
                        Natalie shoots every package herself, and for most homes one 60 to 90 minute visit covers photos, drone, the 3D scan, and video. Pick the one that matches what your buyers need to see, not the biggest one.
                    </p>
                    <h3 id="3d-tour-pricing" className="pt-4 text-xl font-semibold text-neutral-50">3D and 360 tour pricing</h3>
                    <p className="max-w-[52ch] leading-relaxed">
                        A Matterport 3D tour, the walk-through 360 tour buyers open on their phone, comes in the Pro package at ${PRO.price} with 25 to 30 photos, drone aerials, and a 2D floor plan from the same scan. Ultimate at ${ULTIMATE.price} adds the walkthrough video. Larger homes are quoted up front, before you book.
                    </p>
                    <h3 className="pt-4 text-xl font-semibold text-neutral-50">Per square foot or per package?</h3>
                    <p className="max-w-[52ch] leading-relaxed">
                        We price by package, not by the square foot. A typical home fits the package price as listed. For a large home, acreage, or several buildings, you get one total before the shoot. {TRAVEL_POLICY.short}
                    </p>
                    <p className="max-w-[52ch] leading-relaxed">
                        Comparing photographers? Our <Link href="/guides/how-much-does-real-estate-photography-cost" className="text-neutral-100 underline decoration-accent underline-offset-4">real estate photography cost guide</Link> walks through what changes a quote and which add-ons are worth it.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-neutral-800">
                    <table className="w-full min-w-[30rem] text-left text-sm">
                        <caption className="sr-only">Real estate photography packages compared</caption>
                        <thead className="bg-neutral-950 text-neutral-50">
                            <tr>
                                <th scope="col" className="p-4 font-semibold">Package</th>
                                {[BASE, PRO, ULTIMATE].map((p) => (
                                    <th key={p.name} scope="col" className="p-4 font-semibold">
                                        {p.name}
                                        <span className="block font-wide text-lg">${p.price}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800 text-neutral-300">
                            {COMPARE_ROWS.map((row) => (
                                <tr key={row.label}>
                                    <th scope="row" className="p-4 font-medium text-neutral-200">{row.label}</th>
                                    {row.values.map((v, i) => (
                                        <td key={i} className="p-4">{v || <span aria-label="Not included" className="text-neutral-500">Not included</span>}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export const metadata: Metadata = {
    title: "Real Estate Photography Pricing & Packages, $199 to $350",
    description: "Real estate photography packages: $199 for 20 to 25 HDR photos, $275 with drone and a Matterport 3D tour, $350 with video. Lubbock, Clovis, South Plains.",
    alternates: { canonical: "/pricing" },
    openGraph: {
        title: "Real Estate Photography Pricing & Packages, $199 to $350",
        description: "Real estate photography packages: $199 for 20 to 25 HDR photos, $275 with drone and a Matterport 3D tour, $350 with video. Lubbock, Clovis, South Plains.",
    }
}

const pricingFaqSchema = buildFaqSchema(HOME_FAQS, "https://www.lighthausstudio.com/pricing#faq");

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home",      "item": "https://www.lighthausstudio.com/" },
    { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://www.lighthausstudio.com/pricing" }
  ]
};

export default function PricingPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingFaqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <Section className="text-center pb-8" intent="default">
                <H1 className="mb-4">Real Estate Photography Pricing and Packages</H1>
                <Lead className="mx-auto max-w-2xl">
                    Three listing packages from $199 to $350 for Lubbock, Clovis, Portales, and the South Plains. No hidden fees, and teams get 10 to 15% off bulk work.
                </Lead>
            </Section>

            <PricingPreview />
            
            <PackageComparison />

            <CommercialPricing />

            <Section>
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold mb-6 text-center">Add-Ons</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {[
                            { name: "Virtual Staging", price: "$35 / photo", href: "/guides/virtual-staging-for-real-estate" },
                            { name: "Twilight Edit", price: "$25 / photo", href: "/guides/twilight-real-estate-photography" },
                            { name: "Amenities (Pool/Gym)", price: "$50" },
                            { name: "RUSH (Same Day Delivery)", price: "$75" },
                        ].map((addon, i) => (
                            <div key={i} className="flex justify-between items-center p-4 border border-white/10 rounded-lg hover:bg-neutral-800 transition-colors">
                                {addon.href ? (
                                    <Link href={addon.href} className="font-semibold underline decoration-neutral-600 underline-offset-4 hover:decoration-accent">{addon.name}</Link>
                                ) : (
                                    <span className="font-semibold">{addon.name}</span>
                                )}
                                <span className="text-primary font-bold">{addon.price}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            <FAQ />
        </>
    )
}
