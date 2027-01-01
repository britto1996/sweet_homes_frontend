import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "./components/I18n/I18nProvider";
import { CartProvider } from "./components/Cart/CartProvider";
import { WishlistProvider } from "./components/Wishlist/WishlistProvider";
import { AuthProvider } from "./components/Auth/AuthProvider";
import { ToastProvider } from "./components/UI/Toast";
import Header from "./components/Header";
import { SellerPropertiesProvider } from "./components/Seller/SellerPropertiesProvider";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SweetHomes",
  description: "Find your next home faster with SweetHomes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="sweethomes">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <I18nProvider>
          <AuthProvider>
            <ToastProvider>
              <CartProvider>
                <WishlistProvider>
                  <SellerPropertiesProvider>
                    <Header />
                    {children}
                    <Footer footerContent="© 2027 SweetHomes. All rights reserved." />
                  </SellerPropertiesProvider>
                </WishlistProvider>
              </CartProvider>
            </ToastProvider>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
