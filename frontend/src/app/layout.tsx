import type { Metadata, Viewport } from "next";
import "../styles/globals.css";

const description =
  "Software engineer: pipelines, release gates and AWS/Azure delivery. Java/Spring Boot, C#/.NET and TypeScript. NJ / NYC metro.";

export const metadata: Metadata = {
  metadataBase: new URL("https://adithiya-portfolio.vercel.app"),
  title: "Adithiya Srinivasan · Software Engineer",
  description,
  openGraph: {
    title: "Adithiya Srinivasan · Software Engineer",
    description,
    type: "website",
    url: "/",
    images: [{ url: "/media/launchpad-demo-poster.jpg", width: 1280, height: 720, alt: "LaunchPad Readiness Board" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body bg-ink text-paper antialiased">{children}</body>
    </html>
  );
}
