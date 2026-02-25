import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Akshar Munjani | MERN Stack Developer",
  description:
    "Portfolio of Akshar Munjani — a results-driven MERN Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. Building scalable, responsive, and visually stunning web applications.",
  keywords: [
    "Akshar Munjani",
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "Portfolio",
    "Web Developer",
  ],
  openGraph: {
    title: "Akshar Munjani | MERN Stack Developer",
    description:
      "Results-driven web developer creating responsive, user-friendly websites and web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
