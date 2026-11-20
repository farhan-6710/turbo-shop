import { Alegreya, Barlow, Merriweather } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/extras/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import CartSync from "@/components/extras/CartSync";
import { TooltipProvider } from "@/components/ui/tooltip";
import { rootMetadata, rootViewport, storeJsonLd } from "@/lib/seo";

/** UI labels (nav, buttons, prices): Barlow, drawn from highway signage. */
const barlow = Barlow({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

/** Headings: Alegreya, a calligraphic serif with weight and character. */
const alegreya = Alegreya({
  subsets: ["latin"],
  variable: "--font-alegreya",
  display: "swap",
});

/** Paragraphs: Merriweather, a sturdy screen serif built for long reading. */
const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${barlow.variable} ${alegreya.variable} ${merriweather.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
          <Toaster position="bottom-right" closeButton />
          <CartSync />
        </ThemeProvider>
      </body>
    </html>
  );
}
