import "./globals.css";
import type { Metadata } from "next";
import {
  Navbar,
  NavBody,
  NavbarLogo,
  NavItems,
} from "@/components/ui/resizable-navbar";

export const metadata: Metadata = {
  title: "HI INFOTECHS",
  description: "Media Company Website",
};

const navItems = [
  { name: "Services", link: "#services" },
  { name: "Portfolio", link: "#portfolio" },
  { name: "Pricing", link: "#pricing" },
  { name: "Gallery", link: "#gallery" },
  { name: "Contact", link: "#contact" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-black dark:bg-black dark:text-white">
        {/* 🌐 Floating Navbar */}
        <Navbar>
          <NavBody>
            <NavbarLogo />
            <NavItems items={navItems} />
          </NavBody>
        </Navbar>

        {/* 📄 Page Content */}
        <main className="pt-28 px-4 md:px-12">{children}</main>
      </body>
    </html>
  );
}
