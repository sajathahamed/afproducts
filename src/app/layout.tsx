import type { Metadata } from "next";
import { Playfair_Display, Montserrat, Noto_Sans_Tamil } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-tamil",
  subsets: ["tamil"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://afproducts.vercel.app"),
  title: "AF Products — Premium Pickles & Red Rice Flour",
  description:
    "Order premium Sri Lankan pickles (fish, prawn, chicken, beef) and red rice flour from AF Products. Fresh, hygienic, delicious. Eravur Patru, Sri Lanka.",
  keywords: [
    "AF Products",
    "pickles",
    "Sri Lankan pickles",
    "red rice flour",
    "Eravur",
    "fish pickle",
    "prawn pickle",
  ],
  openGraph: {
    title: "AF Products — Premium Pickles & Red Rice Flour",
    description:
      "Fresh, hygienic, delicious pickles and red rice flour. Order via WhatsApp.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} ${notoTamil.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
