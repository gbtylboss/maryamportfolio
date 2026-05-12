import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Maryam Ashfaq | Software & App Developer",
  description:
    "Professional one-page developer portfolio for Maryam Ashfaq, showcasing web development, mobile apps, API integration, and modern frontend expertise.",
  keywords: [
    "Maryam Ashfaq",
    "Software Developer",
    "App Developer",
    "Next.js Portfolio",
    "Freelance Developer",
  ],
  openGraph: {
    title: "Maryam Ashfaq | Software & App Developer",
    description:
      "Modern developer portfolio featuring projects, services, skills, and professional contact details.",
    siteName: "Maryam Ashfaq Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maryam Ashfaq | Software & App Developer",
    description:
      "Modern portfolio for Maryam Ashfaq with projects, services, and contact information.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-950 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
