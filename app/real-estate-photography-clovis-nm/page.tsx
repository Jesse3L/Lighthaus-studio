import type { Metadata } from "next";
import Link from "next/link";
import { NearbyAreas } from "@/components/shared/NearbyAreas";

const DESCRIPTION =
  "Listing photos, drone, Matterport 3D tours, and video for Clovis, Portales, and Cannon AFB. Packages $199 to $350 with no travel fee. Photos back in 48 hours.";

export const metadata: Metadata = {
  title: "Real Estate Photographer Clovis NM | Photos in 48 Hours",
  description: DESCRIPTION,
  alternates: {
    canonical: "/real-estate-photography-clovis-nm",
  },
  openGraph: {
    title: "Real Estate Photographer Clovis NM | Photos in 48 Hours",
    description: DESCRIPTION,
    type: "website",
  },
};

// Visible FAQ and FAQPage schema come from the same list so they always match.
const FAQS: { q: string; a: string }[] = [
  {
    q: "Who photographs real estate listings in Clovis NM?",
    a: "Lighthaus Studio photographs listings in Clovis, Portales, Cannon AFB, and the towns around them. Owner-operator Natalie shoots, edits, and delivers every listing herself: HDR photos, Matterport 3D tours, FAA Part 107 drone aerials, and walk-through video. Photos are delivered within 48 hours, video and 3D tours within 72 hours.",
  },
  {
    q: "What does real estate photography cost in Clovis?",
    a: "Base is $199 for 20 to 25 HDR photos. Pro is $275 and adds drone aerials, a Matterport 3D tour, and a 2D floor plan. Ultimate is $350 and adds a 60 to 90 second walk-through video with a vertical cut. Commercial shoots start at $250. There is no travel fee anywhere in Clovis.",
  },
  {
    q: "Do you offer Matterport 3D tours in Clovis and Portales?",
    a: "Yes. Tours are captured on a Matterport Pro3 and come with a 2D floor plan from the same scan. They are part of the Pro and Ultimate packages and are delivered within 72 hours.",
  },
  {
    q: "Can you fly a drone near Cannon AFB?",
    a: "Parts of the Clovis area sit inside controlled airspace around Cannon Air Force Base. Natalie flies under an FAA Part 107 remote pilot certificate and checks the airspace for every address before the shoot, then gets the authorization the FAA requires.",
  },
  {
    q: "Can you shoot a Clovis listing and a Portales listing on the same day?",
    a: "Yes. Portales is about 20 minutes south on US-70, so a morning shoot in Clovis and an afternoon shoot in Portales is a normal day. Neither carries a travel fee.",
  },
  {
    q: "How far ahead should I book to list on a Monday?",
    a: "Photos come back within 48 hours, so a shoot by Thursday puts them in your hands before the weekend. Video and 3D tours take up to 72 hours, so book those a day earlier. If your timeline is tighter, call or text and Natalie will tell you honestly whether it can be done.",
  },
  {
    q: "Do you charge travel for towns outside Clovis?",
    a: "Not within 60 miles of Clovis or Muleshoe. That covers Portales, Cannon AFB, Texico, Farwell, Melrose, and Friona. Farther out, like Tucumcari or Hereford, there is a flat travel fee and you get the exact amount before you book.",
  },
  {
    q: "Do you photograph rent houses and Airbnbs in Clovis?",
    a: "Yes. We photograph rent houses and duplexes for landlords, including homes rented to families moving to Cannon, and Airbnb and VRBO listings for short-term rental hosts. See the rental property and Airbnb pages for what each shoot covers.",
  },
];

const clovisFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.lighthausstudio.com/real-estate-photography-clovis-nm#faq",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.lighthausstudio.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Real Estate Photography in Clovis, NM",
      item: "https://www.lighthausstudio.com/real-estate-photography-clovis-nm",
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id":
    "https://www.lighthausstudio.com/real-estate-photography-clovis-nm#service",
  name: "Real Estate Photography in Clovis, NM",
  serviceType: "Real Estate Photography",
  provider: {
    "@id": "https://www.lighthausstudio.com/#organization",
  },
  areaServed: {
    "@type": "City",
    name: "Clovis",
    containedInPlace: {
      "@type": "State",
      name: "New Mexico",
    },
  },
  url: "https://www.lighthausstudio.com/real-estate-photography-clovis-nm",
  description:
    "HDR real estate photography, Matterport 3D tours, video walk-throughs, and FAA Part 107 drone coverage for listings in Clovis, Portales, and the surrounding eastern New Mexico market.",
};

const PACKAGE_FIT = [
  {
    listing: "In-town resale or starter home",
    pick: "Base, $199",
    why: "20 to 25 HDR photos covering every key room and the front of the house, MLS-sized and back within 48 hours. Enough for a buyer who can drive by this weekend.",
  },
  {
    listing: "Cannon PCS listing or any buyer shopping from out of state",
    pick: "Pro, $275",
    why: "Adds the Matterport 3D tour, a 2D floor plan from the scan, and drone aerials. The tour and floor plan answer the questions a remote buyer would otherwise ask on a video call.",
  },
  {
    listing: "Acreage, farm and ranch ground, or a higher-end East Clovis home",
    pick: "Ultimate, $350",
    why: "Everything in Pro plus a 60 to 90 second walk-through video with drone and interior footage, and a vertical cut for Reels and TikTok. Video shows the land and the approach in a way stills can't.",
  },
  {
    listing: "Restaurant, retail, office, or shop building",
    pick: "Commercial, from $250",
    why: "Commercial Basic covers interiors, exteriors, and a floor plan, with photos in 48 hours. Commercial Premier, from $350, adds drone, a Matterport 3D tour, and detail shots of signage and finishes.",
  },
];

const CLOVIS_SHOOTS = [
  {
    href: "/portfolio/clovis-country-road-home",
    title: "Clovis country road home",
    note: "HDR photos of a country home exterior and its renovated interior.",
  },
  {
    href: "/portfolio/clovis-residential-home",
    title: "Clovis residential home",
    note: "HDR photos plus a Matterport 3D walk-through.",
  },
  {
    href: "/portfolio/yucca-ave-clovis-residential-home",
    title: "Yucca Ave home",
    note: "A single-story brick home with modern updates.",
  },
  {
    href: "/portfolio/clovis-commercial-property-on-prince-st",
    title: "Commercial property on Prince St",
    note: "A restaurant building with parking and signage, shot for a commercial listing.",
  },
];

const SERVICE_LINKS = [
  {
    href: "/matterport-3d-tours-lubbock-tx-clovis-nm",
    label: "Matterport 3D tours in Clovis",
    note: "Pro3 scans with a floor plan, delivered within 72 hours.",
  },
  {
    href: "/drone-photography-lubbock-tx-clovis-nm",
    label: "Drone photography",
    note: "Part 107 aerials for acreage, farm ground, and big lots.",
  },
  {
    href: "/real-estate-video-lubbock-tx-clovis-nm",
    label: "Walk-through video",
    note: "60 to 90 seconds with a vertical cut for social.",
  },
  {
    href: "/rental-property-photography-lubbock-tx-clovis-nm",
    label: "Rent house photos",
    note: "For landlords and property managers near the base and ENMU.",
  },
  {
    href: "/airbnb-photography-lubbock-tx-clovis-nm",
    label: "Airbnb and VRBO photos",
    note: "Styled coverage for short-term rental hosts.",
  },
  {
    href: "/photography-for-real-estate-agents",
    label: "Teams and brokerages",
    note: "10 to 15% off bulk and multi-property work.",
  },
];

export default function ClovisPage() {
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* HERO */}
      <section className="px-6 py-20 md:py-28 max-w-5xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-neutral-400 mb-4">
          Clovis NM real estate photographer serving Clovis, Portales, Cannon AFB, and eastern New Mexico
        </p>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
          Real Estate Photographer in Clovis, NM
        </h1>
        <p className="text-lg md:text-xl text-neutral-300 max-w-3xl mb-8">
          HDR listing photos, Matterport 3D virtual tours, aerial drone photography, and walk-through video for agents in Clovis NM, Portales NM, and Cannon AFB. Photos are delivered within 48 hours, video and 3D tours within 72. Packages start at $199.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-accent-foreground font-semibold rounded hover:bg-accent-hover"
          >
            Book Your Clovis Shoot
          </Link>
          <Link
            href="/pricing"
            className="inline-block px-8 py-4 border border-neutral-600 text-neutral-50 font-medium rounded hover:bg-neutral-900"
          >
            See Packages and Pricing
          </Link>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="px-6 py-12 border-y border-neutral-800 bg-neutral-900">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <p className="text-3xl font-semibold mb-2 text-neutral-50">48 hours</p>
            <p className="text-neutral-300">
              Photos are back within 48 hours of the shoot. Video and Matterport
              tours follow within 72 hours, so you can plan the go-live date
              instead of guessing.
            </p>
          </div>
          <div>
            <p className="text-3xl font-semibold mb-2 text-neutral-50">No travel fee</p>
            <p className="text-neutral-300">
              Clovis, Portales, Cannon AFB, Texico, Farwell, and Melrose are all
              inside the 60-mile no-travel-fee zone. One photographer on both
              sides of the state line.
            </p>
          </div>
          <div>
            <p className="text-3xl font-semibold mb-2 text-neutral-50">One photographer</p>
            <p className="text-neutral-300">
              Natalie shoots and edits every listing, so your photos look the
              same from one listing to the next. Files come MLS-sized and
              print-ready.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-neutral-50 text-3xl md:text-4xl font-semibold mb-4">
          Real estate media services for Clovis NM listings
        </h2>
        <p className="text-neutral-300 mb-10 max-w-3xl">
          A lot of Clovis buyers never see the house in person before they make
          an offer, especially military families moving to Cannon. The photos,
          tour, and video have to do the walk-through for you. One visit of 60
          to 90 minutes covers photos, drone, the 3D scan, and video for most
          homes.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-neutral-700 p-6 rounded">
            <h3 className="text-neutral-50 text-xl font-semibold mb-2">HDR listing photos</h3>
            <p className="text-neutral-300">
              Hand-blended HDR frames that hold window detail on bright
              west-facing rooms without blowing out. Shot on a leveled tripod so
              walls stay straight and floors read flat. Every package includes
              MLS-sized files.
            </p>
          </div>
          <div className="border border-neutral-700 p-6 rounded">
            <h3 className="text-neutral-50 text-xl font-semibold mb-2">3D virtual tours</h3>
            <p className="text-neutral-300">
              <Link href="/matterport-3d-tours-lubbock-tx-clovis-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Matterport 3D tours</Link>{" "}
              captured on a Matterport Pro3, so a buyer with orders to Cannon can
              walk the house from another state and measure a bedroom before
              they ever fly in.
            </p>
          </div>
          <div className="border border-neutral-700 p-6 rounded">
            <h3 className="text-neutral-50 text-xl font-semibold mb-2">Walk-through video</h3>
            <p className="text-neutral-300">
              A stabilized{" "}
              <Link href="/real-estate-video-lubbock-tx-clovis-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">60 to 90 second walk-through video</Link>{" "}
              with drone and interior footage, plus a vertical cut for Reels and
              TikTok. It comes with the Ultimate package.
            </p>
          </div>
          <div className="border border-neutral-700 p-6 rounded">
            <h3 className="text-neutral-50 text-xl font-semibold mb-2">Aerial drone photography</h3>
            <p className="text-neutral-300">
              <Link href="/drone-photography-lubbock-tx-clovis-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">FAA Part 107 drone aerials</Link>{" "}
              for acreage west of Clovis, farm ground around Melrose and Texico,
              and big lots in Portales where the land is the selling point.
            </p>
          </div>
          <div className="border border-neutral-700 p-6 rounded md:col-span-2">
            <h3 className="text-neutral-50 text-xl font-semibold mb-2">Floor plans</h3>
            <p className="text-neutral-300">
              A 2D floor plan pulled from the Matterport scan, so the room sizes
              match the tour. Helpful for relocating families comparing two
              homes without a second walk-through.
            </p>
          </div>
        </div>
      </section>

      {/* PACKAGE FIT */}
      <section className="px-6 py-20 border-y border-neutral-800 bg-neutral-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-neutral-50 text-3xl md:text-4xl font-semibold mb-4">
            Which package fits your Clovis listing
          </h2>
          <p className="text-neutral-300 mb-10 max-w-3xl">
            Pick by who the buyer is and where they are shopping from, not by
            the size of the house. There is no travel fee in Clovis on any of
            these.
          </p>
          <div className="space-y-6">
            {PACKAGE_FIT.map((row) => (
              <div key={row.listing} className="border-l-2 border-accent pl-5">
                <h3 className="text-neutral-50 text-lg font-semibold">
                  {row.listing}: <span className="whitespace-nowrap">{row.pick}</span>
                </h3>
                <p className="text-neutral-300 mt-1">{row.why}</p>
              </div>
            ))}
          </div>
          <p className="text-neutral-300 mt-10 max-w-3xl">
            Add-ons and the full package lists are on the{" "}
            <Link href="/pricing" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">pricing page</Link>.
            For a breakdown of what drives the price, read{" "}
            <Link href="/guides/how-much-does-real-estate-photography-cost" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">what real estate photography costs in West Texas</Link>.
          </p>
        </div>
      </section>

      {/* NEIGHBORHOODS */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-neutral-50 text-3xl md:text-4xl font-semibold mb-4">
          Neighborhoods and areas we cover around Clovis
        </h2>
        <p className="text-neutral-300 mb-10 max-w-3xl">
          The light changes from street to street and the buyer changes from
          one subdivision to the next, so the shoot plan changes with them.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">Established Clovis</h3>
            <p className="text-neutral-300 mb-3">
              Colonial Park near Hillcrest Park, Raintree along the Clovis
              Municipal Golf Course, and the Norris area hold much of the
              upper-mid single-family inventory. Mature trees mean darker
              interiors, so these rooms need more fill light than newer builds
              on the east side.
            </p>
            <p className="text-neutral-300">
              Mesa, Zia, and Sandzen cover the family-home and first-time-buyer
              tier. These homes photograph best with tighter interior framing
              that shows how the rooms connect.
            </p>
          </div>
          <div>
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">East and southeast Clovis</h3>
            <p className="text-neutral-300 mb-3">
              East Clovis holds much of the newer inventory. Exterior shots work
              best early in the morning, before the afternoon wind picks up dust
              that shows in the sky.
            </p>
            <p className="text-neutral-300">
              Southeast Clovis is where a lot of Cannon families start their
              search. For these listings we lean on room-by-room clarity and the
              3D tour, because the buyer is usually out of state.
            </p>
          </div>
          <div>
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">Cannon AFB corridor</h3>
            <p className="text-neutral-300">
              Cannon Air Force Base sits west of Clovis on US-60/84. Steady PCS
              turnover means a steady flow of listings that have to work for
              buyers shopping from another state or overseas. See{" "}
              <Link href="/real-estate-photography-cannon-afb-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">real estate photography for Cannon AFB moves</Link>{" "}
              for how we shoot those.
            </p>
          </div>
          <div>
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">Portales and ENMU</h3>
            <p className="text-neutral-300">
              Portales is about 20 minutes south and home to Eastern New Mexico
              University. The market mixes faculty housing near campus, rentals
              that turn over with the school year, and rural property outside
              town where yard condition and fence lines matter to buyers. More
              on the{" "}
              <Link href="/real-estate-photography-portales-nm" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Portales page</Link>.
            </p>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">Surrounding towns</h3>
            <p className="text-neutral-300">
              We also cover Melrose, Texico, Farwell, Friona, Muleshoe, and the
              small towns along US-60 and US-84. Anything within 60 miles of
              Clovis has no travel fee. Heading the other way, we also shoot{" "}
              <Link href="/real-estate-photography-lubbock-tx" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Lubbock real estate photography</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* RECENT CLOVIS SHOOTS */}
      <section className="px-6 py-20 border-y border-neutral-800 bg-neutral-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-neutral-50 text-3xl md:text-4xl font-semibold mb-4">
            Recent shoots in Clovis
          </h2>
          <p className="text-neutral-300 mb-10 max-w-3xl">
            See the finished photos before you book. Each shoot page shows the
            full gallery and what was delivered.
          </p>
          <ul className="grid gap-6 sm:grid-cols-2">
            {CLOVIS_SHOOTS.map((s) => (
              <li key={s.href} className="border-l border-neutral-700 pl-4">
                <Link href={s.href} className="font-semibold text-neutral-50 underline decoration-accent underline-offset-4">
                  {s.title}
                </Link>
                <p className="mt-1 text-sm text-neutral-400">{s.note}</p>
              </li>
            ))}
          </ul>
          <p className="text-neutral-300 mt-8">
            More work from across the area is in the{" "}
            <Link href="/portfolio" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">portfolio</Link>.
          </p>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-neutral-50 text-3xl md:text-4xl font-semibold mb-10">
          Who we work with in eastern New Mexico
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">
              Clovis and Portales listing agents
            </h3>
            <p className="text-neutral-300">
              Agents listing homes from Clovis to Portales get MLS-sized files
              and photos back within 48 hours, so the listing goes live on the
              date you told your seller.
            </p>
          </div>
          <div>
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">Cannon AFB relocation agents</h3>
            <p className="text-neutral-300">
              If your buyer is making the decision from a laptop in another
              state, we build the shoot around that: 3D tour first, floor plan
              second, video third, stills last.
            </p>
          </div>
          <div>
            <h3 className="text-neutral-50 text-xl font-semibold mb-3">Brokerages, landlords, and hosts</h3>
            <p className="text-neutral-300">
              Teams and brokerages get 10 to 15% off bulk and multi-property
              work. Landlords and short-term rental hosts get coverage built for
              renters and guests. Same photographer on every shoot.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES AND GUIDES */}
      <section className="px-6 py-20 border-y border-neutral-800 bg-neutral-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-neutral-50 text-3xl md:text-4xl font-semibold mb-4">
            Services and guides for Clovis agents, hosts, and landlords
          </h2>
          <p className="text-neutral-300 mb-10 max-w-3xl">
            Each service page explains exactly what is included and how it is
            delivered.
          </p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_LINKS.map((s) => (
              <li key={s.href} className="border-l border-neutral-700 pl-4">
                <Link href={s.href} className="font-semibold text-neutral-50 underline decoration-accent underline-offset-4">
                  {s.label}
                </Link>
                <p className="mt-1 text-sm text-neutral-400">{s.note}</p>
              </li>
            ))}
          </ul>
          <p className="text-neutral-300 mt-10 max-w-3xl">
            Renting out a house near the base? The{" "}
            <Link href="/guides/rent-house-listing-photos" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">rent house photo guide</Link>{" "}
            covers which rooms to shoot. Listing land outside town? Read{" "}
            <Link href="/guides/drone-photography-for-land-listings" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">drone photography for land listings</Link>.
            Hosting guests? Start with the{" "}
            <Link href="/guides/airbnb-vrbo-photography-tips" className="underline decoration-accent underline-offset-4 hover:text-neutral-50">Airbnb and VRBO photo tips</Link>.
          </p>
        </div>
      </section>

      <NearbyAreas heading="Also serving towns around Clovis" slugs={["real-estate-photography-portales-nm", "real-estate-photography-cannon-afb-nm", "real-estate-photography-friona-tx", "real-estate-photography-muleshoe-tx", "real-estate-photography-hereford-tx", "real-estate-photography-tucumcari-nm"]} />

      {/* FAQ with FAQPage schema */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clovisFaqSchema) }}
        />
        <h2 className="text-neutral-50 text-3xl md:text-4xl font-semibold mb-10">
          Clovis NM real estate photographer FAQ
        </h2>
        <div className="space-y-8">
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="text-neutral-50 text-lg font-semibold mb-2">{f.q}</h3>
              <p className="text-neutral-300">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-20 border-t border-neutral-800 bg-neutral-950 text-neutral-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-neutral-50 text-3xl md:text-5xl font-semibold mb-6">
            Real estate photographer in Clovis NM, starting at $199
          </h2>
          <p className="text-lg text-neutral-300 mb-10">
            Request a shoot for your Clovis or Portales listing and Natalie will
            confirm the time by email. Photos come back within 48 hours, video
            and 3D tours within 72. Call or text (806) 341-9922, Monday to
            Friday, 9 to 6.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-accent text-accent-foreground font-semibold rounded hover:bg-accent-hover"
            >
              Request a Shoot
            </Link>
            <Link
              href="/pricing"
              className="inline-block px-8 py-4 border border-neutral-600 text-neutral-50 font-medium rounded hover:bg-neutral-900"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
