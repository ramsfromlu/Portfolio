import type { Metadata, Viewport } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ramil-bonifacio.vercel.app"),
  title: "Ramil Bonifacio | IT Student and Full-Stack Developer",
  description:
    "Portfolio of Ramil Bonifacio, an IT student specializing in business analytics and practical web and mobile development.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ramil Bonifacio",
    description: "IT student and aspiring full-stack developer.",
    type: "website",
    images: [{ url: "/og.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramil Bonifacio",
    description: "IT student and aspiring full-stack developer.",
    images: ["/og.svg"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: "#f7f5ef",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
