import type { Metadata } from "next";
import TownWorld from "@/components/town/TownWorld";

export const metadata: Metadata = {
  title: "Neha’s Town | Neha Sharma, Senior UI/UX Designer",
  description: "Take a walk through Neha Sharma’s illustrated town, where every building is a product she designed.",
};

export default function TownPage() {
  return <TownWorld />;
}
