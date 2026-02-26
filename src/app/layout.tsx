import React from "react";
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "AI × Cyber Security Community",
    description: "A professional 3D interactive platform for AI and Cybersecurity enthusiasts.",
};

import { Providers } from "./Providers";
import CursorTrail from "@/components/CursorTrail";
import PageTransition from "@/components/PageTransition";
import PageLoader from "@/components/PageLoader";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
                <Providers>
                    <PageLoader />
                    <CursorTrail />
                    <div className="fixed inset-0 cyber-grid-bg -z-10" />
                    <PageTransition>
                        {children}
                    </PageTransition>
                </Providers>
            </body>
        </html>
    );
}
