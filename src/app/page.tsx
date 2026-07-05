import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Order Pickles & Red Rice Flour Online`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Home() {
  return <HomeContent />;
}
