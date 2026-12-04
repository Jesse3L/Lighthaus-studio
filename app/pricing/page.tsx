import { Section } from "@/components/shared/Section"
import { H1, Lead } from "@/components/shared/Typography"
import { PricingPreview } from "@/components/home/PricingPreview"
import { CommercialPricing } from "@/components/home/CommercialPricing"
import { FAQ } from "@/components/home/FAQ"
import { HOME_FAQS, faqSchema as buildFaqSchema } from "@/lib/home-faq"

import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Real Estate Photography Pricing & Packages | Lighthaus",
    description: "Real estate photography pricing for Clovis NM and Lubbock TX: Base $199, Pro $275, Ultimate $350. HDR photos, 3D tours, drone, and video. No hidden fees.",
    alternates: { canonical: "/pricing" },
    openGraph: {
        title: "Real Estate Photography Pricing & Packages | Lighthaus",
        description: "Real estate photography pricing for Clovis NM and Lubbock TX: Base $199, Pro $275, Ultimate $350. HDR photos, 3D tours, drone, and video. No hidden fees.",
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
                <H1 className="mb-4">Real Estate Photography Pricing — Clovis NM & Lubbock TX</H1>
                <Lead className="mx-auto max-w-2xl">
                    Straightforward pricing with no hidden fees. Serving Clovis NM, Portales NM, and Lubbock TX. Volume discounts available for teams.
                </Lead>
            </Section>

            <PricingPreview />
            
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
