import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, Caveat, Patrick_Hand, JetBrains_Mono, Jersey_10 } from "next/font/google";
import "./globals.css";
import "./town.css";
import "./read.css";
import Background3D from "@/components/Background3D";

const spaceGrotesk = Space_Grotesk({
  variable: "--nf-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--nf-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

// Handwritten fonts for town signs and notes; mono for small labels
const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-hand-body",
  subsets: ["latin"],
  weight: ["400"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-spec",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// readable retro-game display font (headings, bubbles, signs)
const pixelify = Jersey_10({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
});

const SITE_TITLE = "Neha Sharma | Senior UI/UX Designer";
const SITE_DESCRIPTION =
  "Portfolio of Neha Sharma, Senior UI/UX Designer in Gurugram, India. Role-based dashboards, GovTech portals and B2B commerce for automotive and enterprise teams.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ["Neha Sharma", "UI/UX Designer", "Senior UI/UX Designer", "Product Designer", "Enterprise UX", "Dashboard Design", "GovTech UX", "Portfolio", "Gurugram"],
  authors: [{ name: "Neha Sharma" }],
  creator: "Neha Sharma",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${caveat.variable} ${patrickHand.variable} ${jetbrainsMono.variable} ${pixelify.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  if (savedTheme === 'light') {
                    document.documentElement.setAttribute('data-theme', 'light');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-transparent text-[var(--foreground)] transition-colors duration-200">
        <Background3D />
        {children}
      </body>
    </html>
  );
}
