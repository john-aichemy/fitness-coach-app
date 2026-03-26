import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coach — Your AI Fitness Coach",
  description: "Evidence-based fitness coaching for weightlifting, yoga, nutrition, and movement.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
