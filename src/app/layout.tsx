import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GRWM | Get Ready With Me",
    template: "%s | GRWM",
  },
  description: "Portal pembelajaran Sales Astra Motor Kaltim 1.",
  icons: {
    apple: {
      url: "/brand/grwm-icon-180.png",
      sizes: "180x180",
      type: "image/png",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased font-sans">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
