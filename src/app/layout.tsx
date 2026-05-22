import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nós Dois — Retrospectiva do casal",
  description:
    "Transforme a história de vocês em uma lembrança eterna. Crie uma retrospectiva personalizada com fotos, momentos e narrativa emocionante.",
  openGraph: {
    title: "Nós Dois — Retrospectiva do casal",
    description:
      "Transforme a história de vocês em uma lembrança eterna.",
    type: "website",
    locale: "pt_BR",
    siteName: "Nós Dois",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nós Dois — Retrospectiva do casal",
    description:
      "Transforme a história de vocês em uma lembrança eterna.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#07070d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} h-full`}>
      <body className="mesh-bg min-h-dvh antialiased">
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
