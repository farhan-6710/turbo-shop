import { Alegreya, Merriweather } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/extras/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import CartSync from "@/components/extras/CartSync";
import { CatalogProvider } from "@/components/providers/CatalogProvider";
import { listMakes } from "@/server/catalog/catalogRepository";
import { TooltipProvider } from "@/components/ui/tooltip";
import { rootMetadata, rootViewport, storeJsonLd } from "@/lib/seo";

/** Headings: Alegreya, a calligraphic serif with weight and character. */
const alegreya = Alegreya({
  subsets: ["latin"],
  variable: "--font-alegreya",
  display: "swap",
});

/** All text other than headings: Merriweather, a sturdy screen serif built for reading. */
const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The make list only feeds navigation, so a database outage degrades it instead of failing every page.
  const makes = await listMakes().catch((error: unknown) => {
    console.error("[layout] listMakes", error);
    return [];
  });

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${alegreya.variable} ${merriweather.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <CatalogProvider makes={makes}>
            <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
          </CatalogProvider>
          <Toaster position="bottom-right" closeButton />
          <CartSync />
        </ThemeProvider>
      </body>
    </html>
  );
}
