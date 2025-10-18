import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tej Kumar G - Backend Developer",
  description: "Backend developer with 5+ years of experience in AI, data engineering, and scalable systems.",
  keywords: ["Backend Developer", "AI Engineer", "Python", "FastAPI", "Next.js"],
  authors: [{ name: "Tej Kumar G" }],
  openGraph: {
    title: "Tej Kumar G - Backend Developer",
    description: "Backend developer with 5+ years of experience in AI, data engineering, and scalable systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
