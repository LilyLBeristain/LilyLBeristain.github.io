import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liliana Beristain — Software Engineer",
  description:
    "Software Engineer focused on applied AI systems, computer vision pipelines, and scalable ML infrastructure.",
  keywords: [
    "Software Engineer",
    "Machine Learning",
    "Computer Vision",
    "FastAPI",
    "Python",
    "Applied AI",
  ],
  authors: [{ name: "Liliana Beristain" }],
  openGraph: {
    title: "Liliana Beristain — Software Engineer",
    description:
      "Software Engineer focused on applied AI systems, computer vision pipelines, and scalable ML infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
