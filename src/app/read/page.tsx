import type { Metadata } from "next";
import ReadMode from "@/components/read/ReadMode";

const TITLE = "Neha Sharma | Senior UI/UX Designer (Read mode)";
const DESCRIPTION = "Selected work, journey and craft of Neha Sharma, Senior UI/UX Designer in Gurugram.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function ReadPage() {
  return <ReadMode />;
}
