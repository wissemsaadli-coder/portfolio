import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const instrument = Instrument_Serif({ weight: "400", subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  title: "Wissem Saadli — SOC Analyst & Full-Stack Developer",
  description:
    "SOC Analyst and Full-Stack Developer specializing in SIEM, infrastructure monitoring, and secure web applications. MERN stack, TypeScript, Splunk, Datadog, and automation.",
  keywords: [
    "SOC Analyst", "Full-Stack Developer", "SIEM", "Splunk", "LogRhythm",
    "Datadog", "Dynatrace", "Nagios", "MERN", "TypeScript", "React",
    "Node.js", "Security Operations", "Wissem Saadli",
  ],
  authors: [{ name: "Wissem Saadli" }],
  openGraph: {
    title: "Wissem Saadli — SOC Analyst & Full-Stack Developer",
    description: "Security operations meets modern web engineering.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}