import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TrustPay India – Milestone-Based Escrow for Freelancers & Clients",
  description:
    "India's first smart escrow platform for freelancers. GitHub & Figma auto-verification, Razorpay + UPI native payments, and portable Trust Scores. Stop ghosting. Start trusting.",
  keywords: [
    "freelancer escrow",
    "milestone payment india",
    "razorpay escrow",
    "upi freelance",
    "github webhook payment",
    "trustpay",
  ],
  openGraph: {
    title: "TrustPay India",
    description: "Milestone-based escrow built for Indian freelancers",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
