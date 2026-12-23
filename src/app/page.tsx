"use client";

import { useRouter } from "@/lib/router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileEnquiryBar } from "@/components/site/MobileEnquiryBar";
import { HomePage } from "@/components/site/pages/HomePage";
import { AboutPage } from "@/components/site/pages/AboutPage";
import { WhyAimsPage } from "@/components/site/pages/WhyAimsPage";
import { CompanyPage } from "@/components/site/pages/CompanyPage";
import { ProductsHubPage } from "@/components/site/pages/ProductsHubPage";
import { BrandPage } from "@/components/site/pages/BrandPage";
import { ServiceSupportPage } from "@/components/site/pages/ServiceSupportPage";
import { IndustriesPage } from "@/components/site/pages/IndustriesPage";
import { LocationsPage } from "@/components/site/pages/LocationsPage";
import { ContactPage } from "@/components/site/pages/ContactPage";
import { AwardsPage } from "@/components/site/pages/AwardsPage";
import { NotFoundPage } from "@/components/site/pages/NotFoundPage";
import { useEffect } from "react";

export default function Home() {
  const { route } = useRouter();

  // Update document title + meta description per route for shareable URLs.
  useEffect(() => {
    const { title, description } = pageMeta(route);
    document.title = title;
    setMetaDescription(description);
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1 pb-[60px] lg:pb-0">
        <RouteView />
      </main>
      <Footer />
      <MobileEnquiryBar />
    </div>
  );
}

function RouteView() {
  const { route } = useRouter();

  switch (route.name) {
    case "home":
      return <HomePage />;
    case "about":
      return <AboutPage />;
    case "why-aims":
      return <WhyAimsPage />;
    case "company":
      return <CompanyPage />;
    case "products":
      return <ProductsHubPage />;
    case "brand":
      return <BrandPage brandKey={route.brandKey} />;
    case "service-support":
      return <ServiceSupportPage />;
    case "industries":
      return <IndustriesPage />;
    case "locations":
      return <LocationsPage />;
    case "contact":
      return <ContactPage />;
    case "awards":
      return <AwardsPage />;
    default:
      return <NotFoundPage />;
  }
}

function pageMeta(route: ReturnType<typeof useRouter>["route"]): {
  title: string;
  description: string;
} {
  switch (route.name) {
    case "home":
      return {
        title: "AIMS Group — Powering Businesses with Equipment, Service & Solutions",
        description:
          "AIMS Group is a B2B distributor of construction equipment, machinery, spare parts, lubricants, tyres, and electric mobility solutions across Gujarat. Authorized partner for L&T, Komatsu, Propel Industries, ExxonMobil, ASCENSO, and PROPEL EV.",
      };
    case "about":
      return {
        title: "About Us | AIMS Group",
        description:
          "AIMS Group is a growing business group focused on equipment, machinery, service, spare parts, lubricants, tyres, and mobility solutions. Read our mission, vision, values, and journey.",
      };
    case "why-aims":
      return {
        title: "Why Choose AIMS | AIMS Group",
        description:
          "Five reasons customers choose AIMS Group — experience, complete support, strong product portfolio, customer-focused approach, and local presence across Gujarat.",
      };
    case "company":
      return {
        title: "Leadership & Group Companies | AIMS Group",
        description:
          "Meet the directors and management team behind AIMS Group, and learn about our group companies — AIMS Sales and Services, AIMS Corporation, and AEON Infra Solutions.",
      };
    case "products":
      return {
        title: "Products & Brands | AIMS Group",
        description:
          "A multi-brand portfolio covering construction equipment, crushing & screening, lubricants, tyres, and electric mobility — L&T, Komatsu, Propel Industries, ExxonMobil, ASCENSO, PROPEL EV.",
      };
    case "brand":
      return brandMeta(route.brandKey);
    case "service-support":
      return {
        title: "Service & Spare Parts Support | AIMS Group",
        description:
          "After-sales service and genuine spare-parts support across every brand AIMS Group represents — covering preventive maintenance, service guidance, parts identification, and more.",
      };
    case "industries":
      return {
        title: "Industries & Applications | AIMS Group",
        description:
          "AIMS Group supports customers across construction, infrastructure, mining & quarrying, crushing & screening, material handling, fleet operations, and electric mobility.",
      };
    case "locations":
      return {
        title: "Our Presence | AIMS Group",
        description:
          "AIMS Group's growing branch network across Gujarat — Ahmedabad Head Office plus branches in Vadodara, Surat, Chikhali, Rajkot, and Bhuj.",
      };
    case "contact":
      return {
        title: "Contact & Enquiry | AIMS Group",
        description:
          "Enquire with AIMS Group about equipment, service support, spare parts, lubricants, tyres, or PROPEL EV. Quick Enquiry and full Product & Service Enquiry forms available.",
      };
    case "awards":
      return {
        title: "Awards & Achievements (Template) | AIMS Group",
        description:
          "Template page for AIMS Group's awards, recognitions, and milestones — pending official award data from the company.",
      };
    default:
      return {
        title: "Page Not Found | AIMS Group",
        description: "The page you're looking for may have moved or no longer exists.",
      };
  }
}

function brandMeta(brandKey: string) {
  const map: Record<string, { title: string; description: string }> = {
    "lt-construction-equipment": {
      title: "L&T Construction Equipment | AIMS Group",
      description:
        "AIMS Group is your authorized partner for L&T Construction Equipment in Gujarat — covering sales, service, and genuine spare parts across the equipment lifecycle.",
    },
    "komatsu-equipment": {
      title: "Komatsu Equipment | AIMS Group",
      description:
        "Sales, service, and spare-parts support for Komatsu construction equipment in Gujarat through AIMS Group — your local authorized partner.",
    },
    "propel-industries": {
      title: "Propel Industries | AIMS Group",
      description:
        "Propel Industries crushing and screening equipment — sales, service, and spare parts in Gujarat through AIMS Group.",
    },
    "exxonmobil-lubricants": {
      title: "ExxonMobil Lubricants | AIMS Group",
      description:
        "ExxonMobil lubricants in Gujarat — sales and application support for equipment, automotive, and industrial use through AIMS Group.",
    },
    "ascenso-tyres": {
      title: "ASCENSO Tyres | AIMS Group",
      description:
        "ASCENSO tyre sales and service for construction and heavy equipment in Gujarat — supported by AIMS Group.",
    },
    "propel-ev": {
      title: "PROPEL EV | AIMS Group",
      description:
        "PROPEL EV electric mobility solutions in Gujarat — sales and product guidance through AIMS Group.",
    },
  };
  return map[brandKey] ?? { title: "Brand | AIMS Group", description: "" };
}

function setMetaDescription(description: string) {
  if (typeof document === "undefined") return;
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", "description");
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", description);
}
