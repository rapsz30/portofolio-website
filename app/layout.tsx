
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rafihendryansah.com"),

  title: "Mohamad Rafi Hendryansah | Rafi — Retrospective",

  description:
    "Explore the portfolio of Mohamad Rafi Hendryansah, an Informatics student at Universitas Islam Indonesia, showcasing software development projects, experiences, skills, and achievements.",

  applicationName: "Rafi Retrospective",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Mohamad Rafi Hendryansah | Rafi — Retrospective",
    description:
      "A portfolio as an exhibition. Explore my projects, experiences, skills, and achievements in technology and software development.",
    url: "https://www.rafihendryansah.com",
    siteName: "Rafi Retrospective",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mohamad Rafi Hendryansah | Rafi — Retrospective",
    description:
      "A portfolio as an exhibition. Explore my projects, experiences, and achievements.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@300;400;500&family=Syne:wght@600;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <svg
          width="0"
          height="0"
          style={{ position: "absolute" }}
          aria-hidden
        >
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".8"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0" />
          </filter>
        </svg>
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
