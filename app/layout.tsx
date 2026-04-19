import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI Skills Gap Analysis & Reskilling Roadmap",
  description: "Identify your skills gap and build a personalized reskilling roadmap with AI",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
