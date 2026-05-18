import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Forest Noir — Grow forests. Share stories.",
  description:
    "A living digital ecosystem where every planted tree becomes part of a larger movement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="min-h-screen overflow-x-hidden antialiased">
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "var(--glass-medium)",
              border: "1px solid rgba(107, 155, 127, 0.2)",
              color: "var(--accent-warm)",
              backdropFilter: "blur(20px)",
            },
          }}
        />
      </body>
    </html>
  );
}
