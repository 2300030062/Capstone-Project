import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const interSans = Inter({
  variable: "--font-lab-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-lab-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: "NestedTune Guard | Ray scheduling research", template: "%s | NestedTune Guard" },
  description:
    "CP-2 deadlock-aware admission for distributed hyperparameter tuning with nested trainers. " +
    "A deterministic, bounded, reproducible evaluation framework for the Ray #47439 " +
    "placement-group deadlock; FIFO and greedy are frozen CP-1 controls, while CP-2 " +
    "adds child-fit admission checks, infeasibility rejection, and bounded recovery.",
  openGraph: { title: "NestedTune Guard | Ray scheduling research", description: "Reproduce and inspect a nested Ray scheduling deadlock." },
  other: { "page-type": "software", "site-kind": "software" },
  keywords: [
    "Ray", "Ray Tune", "Ray Train", "placement group", "deadlock",
    "distributed training", "XGBoost", "hyperparameter tuning", "CINT-11",
    "NestedTune Guard",
  ],
  authors: [{ name: "CINT-11 Capstone Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-type="software">
      <body
        className={`${interSans.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
