import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import type {Metadata, Viewport} from "next";
import type {ReactNode} from "react";
import TripTheme from "@/components/TripTheme";
import "../src/app/globals.css";

export const metadata: Metadata = {
  title: "Trip Recap",
  description: "Turn the GPS and capture times inside your photos and videos into an animated route map and a vertical MP4, entirely in your browser.",
  icons: {icon: "/icon.svg"},
};

// Space is always dark, so the browser chrome matches it.
export const viewport: Viewport = {
  themeColor: "#090b10",
  colorScheme: "dark",
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <TripTheme>{children}</TripTheme>
      </body>
    </html>
  );
}
