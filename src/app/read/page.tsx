import type { Metadata } from "next";
import ReadMode from "@/components/read/ReadMode";

export const metadata: Metadata = {
  title: "Neha Sharma · Read mode",
  description: "Selected work, journey and craft of Neha Sharma, Senior UI/UX Designer in Gurugram.",
};

export default function ReadPage() {
  return <ReadMode />;
}
