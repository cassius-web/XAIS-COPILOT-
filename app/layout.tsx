import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CASSIUS COPILOT",
  description: "Repository-aware AI software development platform",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
