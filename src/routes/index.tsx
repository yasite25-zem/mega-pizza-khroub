import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Categories } from "@/components/site/Categories";
import { MenuSection } from "@/components/site/MenuSection";
import { About } from "@/components/site/About";
import { Reviews } from "@/components/site/Reviews";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { RESTAURANT } from "@/data/menu";

const title = "La Mega Pizza Khroub | Order Pizza, Tacos & Seafood in El Khroub";
const description =
  "Order wood-fired pizza, French tacos, seafood, pasta, grilled dishes and desserts from La Mega Pizza Khroub in El Khroub, Constantine. Fresh daily, outdoor seating, affordable prices.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.name,
  telephone: RESTAURANT.phoneTel,
  priceRange: "DZD 100-1000",
  servesCuisine: ["Pizza", "Italian", "Seafood", "Grill", "Fast Food"],
  paymentAccepted: "Cash",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7H8M+GPH",
    addressLocality: RESTAURANT.addressLocality,
    addressRegion: RESTAURANT.addressRegion,
    addressCountry: RESTAURANT.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: RESTAURANT.geo.lat,
    longitude: RESTAURANT.geo.lng,
  },
  url: "/",
  sameAs: [RESTAURANT.facebook, RESTAURANT.instagram],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday",
      ],
      opens: "11:00",
      closes: "22:00",
    },
  ],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Outdoor seating", value: true },
    { "@type": "LocationFeatureSpecification", name: "All-you-can-eat", value: true },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: RESTAURANT.rating,
    reviewCount: RESTAURANT.reviewCount,
    bestRating: 5,
    worstRating: 1,
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "La Mega Pizza Khroub, Pizza El Khroub, Order Pizza Constantine, Tacos El Khroub, Seafood Constantine, Restaurant El Khroub, Delivery Algeria" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "restaurant" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Categories />
      <MenuSection />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
