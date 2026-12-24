import type { Metadata } from "next";
import TownWorld from "@/components/town/TownWorld";

const TITLE = "Neha’s Town | Neha Sharma, Senior UI/UX Designer";
const DESCRIPTION = "Take a walk through Neha Sharma’s illustrated town, where every building is a product she designed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function TownPage() {
  return <TownWorld />;
}
