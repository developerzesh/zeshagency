import OurProjects from "@/views/OurProjects";
import { getAllCaseStudies } from "@/lib/queries";
import type { Metadata } from "next";

export const revalidate = false;

export const metadata: Metadata = {
  title: 'Our Projects | Zesh Agency Portfolio & Client Work',
  description:
    'Explore Zesh Agency projects across brand identity, digital products, immersive web experiences, and measurable SEO and growth systems.',
  alternates: {
    canonical: '/our-projects',
  },
  openGraph: {
    title: 'Our Projects | Zesh Agency Portfolio & Client Work',
    description:
      'Explore Zesh Agency projects across brand identity, digital products, immersive web experiences, and measurable SEO and growth systems.',
  },
};

export default async function Page() {
  const caseStudies = await getAllCaseStudies();
  return <OurProjects caseStudies={caseStudies} />;
}
