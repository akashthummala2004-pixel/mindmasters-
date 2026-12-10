import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { smoothTransition } from "@/lib/motion-presets";
import { Navbar } from "@/components/site/Navbar";
import { MouseGlow } from "@/components/site/MouseGlow";
import { BuildChooser } from "@/components/site/BuildChooser";
import { DiscussCTA } from "@/components/site/DiscussCTA";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { MobileBottomNav } from "@/components/site/MobileBottomNav";
import { createBreadcrumbSchema, SITE_URL, COMPANY_NAME } from "@/lib/seo-schemas";

const portfolioBreadcrumb = createBreadcrumbSchema([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Portfolio", url: `${SITE_URL}/portfolio` },
]);

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: `Portfolio & Live Projects | ${COMPANY_NAME}` },
      {
        name: "description",
        content:
          "Explore Mind Masters AI Solutions portfolio of live web applications, e-commerce platforms, and custom digital products.",
      },
      {
        name: "keywords",
        content:
          "Mind Masters AI portfolio, live projects showcase, web application portfolio, software development case studies",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: `Portfolio & Live Projects | ${COMPANY_NAME}` },
      {
        property: "og:description",
        content:
          "Explore Mind Masters AI Solutions portfolio of live web applications, e-commerce platforms, and custom digital products.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/portfolio` },
      { property: "og:image", content: `${SITE_URL}/companylogo.png` },
      { property: "og:site_name", content: COMPANY_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `Portfolio & Live Projects | ${COMPANY_NAME}` },
      {
        name: "twitter:description",
        content:
          "Explore Mind Masters AI Solutions portfolio of live web applications, e-commerce platforms, and custom digital products.",
      },
      { name: "twitter:image", content: `${SITE_URL}/companylogo.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/portfolio` }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <MotionConfig reducedMotion="user" transition={smoothTransition}>
      <div className="relative min-h-screen text-foreground bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioBreadcrumb) }}
        />

        <MouseGlow />
        <Navbar />

        {/* Spacer for fixed navbar */}
        <div className="pt-16 sm:pt-20" />

        <BuildChooser />

        <DiscussCTA />
        <Footer />
        <WhatsAppButton />
        <MobileBottomNav />
        {/* Spacer so content doesn't hide under the floating dock + safe area */}
        <div
          className="md:hidden"
          aria-hidden
          style={{
            height:
              "calc(var(--dock-h) + var(--dock-gap) + env(safe-area-inset-bottom, 0px) + 16px)",
          }}
        />
      </div>
    </MotionConfig>
  );
}
