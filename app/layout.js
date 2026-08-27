import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Marquee from "@/components/Marquee";

export const metadata = {
  metadataBase: new URL("https://your-domain.com"),
  title: {
    default: "LUNÉ — Contemporary Fashion",
    template: "%s | LUNÉ",
  },
  description:
    "Contemporary fashion for modern women.",
  openGraph: {
    title: "LUNÉ — Contemporary Fashion",
    description:
      "Contemporary fashion for modern women.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <WishlistProvider>
          <CartProvider>
            <Marquee />

            <Header />

            <div className="page-content-wrapper">
              {children}
            </div>

            <Footer />
            <MobileNav />
          </CartProvider>
        </WishlistProvider>
      </body>
    </html>
  );
}