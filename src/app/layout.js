import "./globals.css";
import ClientScript from "@/components/ClientScript";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "My Blog App",
  description: "A simple blog application built with Next.js and Bootstrap",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <ClientScript />
      </body>
    </html>
  );
}
