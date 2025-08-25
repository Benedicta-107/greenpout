import "./globals.css";
import Link from "next/link";

export const metadata = { title: "GreenPoult", description: "Your Ever Fresh and Green Farm Produce" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Top nav bar over dark green */}
        <div className="band">
          <div className="container flex items-center justify-between py-3">
            <Link href="/" className="text-lg font-semibold">GreenPoult</Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/about" className="hover:underline">About Us</Link>
              <Link href="/services" className="hover:underline">Services</Link>
              <Link href="/produce" className="hover:underline">Our Produce</Link>
              <Link href="/newsfeed" className="hover:underline">Newsfeed</Link>
              <Link href="/contact" className="hover:underline">Contact Us</Link>
            </nav>
            <Link href="/training" className="btn-ghost">Farm Training</Link>
          </div>
        </div>

        {children}

        {/* Footer: two-tone green bar like Figma */}
        <footer className="mt-16">
          <div className="band">
            <div className="container grid md:grid-cols-3 gap-8 py-10">
              <div>
                <div className="text-xl font-semibold">GreenPoult</div>
                <p className="mt-3 text-white/80">Growing with you, supplying fresh produce directly from the farm.</p>
              </div>
              <div>
                <div className="font-semibold mb-2">Quick Links</div>
                <ul className="space-y-1 text-white/90">
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/services">Services</Link></li>
                  <li><Link href="/produce">Our Produce</Link></li>
                  <li><Link href="/newsfeed">Newsfeed</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold mb-2">Subscribe</div>
                <form className="flex gap-2">
                  <input className="w-full rounded-md px-3 py-2 text-black" placeholder="Enter email address" />
                  <button className="btn">Subscribe</button>
                </form>
              </div>
            </div>
          </div>
          <div className="bg-gp-900 text-white/80">
            <div className="container py-4 text-sm">© {new Date().getFullYear()} GreenPoult. All rights reserved.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
