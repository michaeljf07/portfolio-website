import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { DM_Sans, Lora } from "next/font/google";
import NameMark from "@/app/components/NameMark";
import SiteBar from "@/app/components/SiteBar";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import Link from "next/link";

const dmSans = DM_Sans({
    variable: "--font-dm-sans",
    subsets: ["latin"],
});

const lora = Lora({
    variable: "--font-lora",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Michael Ferreira | Software Engineer",
        template: "%s | Michael Ferreira",
    },
    description:
        "Michael Ferreira is a software engineer studying Computer Science at the University of Waterloo and Business at Wilfrid Laurier University.",
    authors: [{ name: "Michael Ferreira", url: SITE_URL }],
    creator: "Michael Ferreira",
    openGraph: {
        type: "website",
        siteName: "Michael Ferreira",
        locale: "en_CA",
    },
    twitter: {
        card: "summary_large_image",
        creator: "@michaeljfer",
    },
};

// Runs before paint so a saved dark theme doesn't flash cream first.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${dmSans.variable} ${lora.variable} antialiased`}
            suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className="font-sans">
                <div className="frame">
                    <header>
                        <h1 className="sr-only">
                            Michael Ferreira, Software Engineer
                        </h1>
                        <NameMark />
                        <SiteBar />
                    </header>
                    <main className="content">{children}</main>
                </div>
                <Analytics />
            </body>
        </html>
    );
}
