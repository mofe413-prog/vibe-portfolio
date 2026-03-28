import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adesida Mofeoluwa | Personal Portfolio",
  description: "Personal portfolio and newsletter for Adesida Mofeoluwa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-black antialiased font-body">
        <header className="py-8 px-6 md:px-12 lg:px-24">
          <nav className="max-w-4xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-heading font-bold tracking-tighter hover:text-accent transition-colors">
              ADESIDA MOFEOLUWA
            </Link>
            <div className="flex gap-8 font-heading text-lg font-bold tracking-tighter">
              <Link href="/about" className="hover:text-accent transition-colors">ABOUT</Link>
              <Link href="/projects" className="hover:text-accent transition-colors">PROJECTS</Link>
            </div>
          </nav>
        </header>

        <main className="flex-grow px-6 md:px-12 lg:px-24">
          <div className="max-w-4xl mx-auto py-12 md:py-24">
            {children}
          </div>
        </main>

        <footer className="py-12 px-6 md:px-12 lg:px-24 border-t border-black/5">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-heading font-bold text-sm tracking-widest uppercase">
              &copy; {new Date().getFullYear()} ADESIDA MOFEOLUWA
            </p>
            <div className="flex gap-8 font-heading font-bold text-sm tracking-widest">
              <a href="#" className="hover:text-accent transition-colors uppercase">Twitter</a>
              <a href="#" className="hover:text-accent transition-colors uppercase">LinkedIn</a>
              <a href="#" className="hover:text-accent transition-colors uppercase">Github</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
