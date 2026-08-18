import type { Metadata } from "next";
import "./globals.css";
import "./advanced.css";

export const metadata: Metadata = {
  title: "HealthFinance | Executive Finance Command Centre",
  description: "A controlled healthcare finance analytics and automation portfolio project.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
