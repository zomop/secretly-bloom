import type { Metadata, Viewport } from "next";
import "@fontsource/caveat/400.css";
import "@fontsource/caveat/600.css";
import "@fontsource/caveat/700.css";
import "@fontsource/patrick-hand/400.css";
import "@fontsource/quicksand/400.css";
import "@fontsource/quicksand/500.css";
import "@fontsource/quicksand/600.css";
import "@fontsource/quicksand/700.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Secretly Bloom ♡",
  description: "a little confession, tucked into a notebook just for you",
  openGraph: {
    title: "Secretly Bloom ♡",
    description: "a little confession, tucked into a notebook just for you",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffe7ef",
};

import { BASE_PATH } from "@/lib/paths";

const backgroundVars = `:root{--notebook-page:url('${BASE_PATH}/images/notebook-page.jpg');--notebook-lines:url('${BASE_PATH}/images/notebook-lines.jpg');}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <style dangerouslySetInnerHTML={{ __html: backgroundVars }} />
      </head>
      <body className="min-h-svh antialiased">{children}</body>
    </html>
  );
}
