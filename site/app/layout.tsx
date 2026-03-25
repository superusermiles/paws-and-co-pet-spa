import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { siteData } from './site-data';

export const metadata: Metadata = {
  title: 'Paws & Co Pet Spa | Grooming, Day Care & Pet Spa in Tauranga',
  description:
    'Warm, premium pet grooming and day care in Tauranga with gentle handling, transparent pricing, and an easy booking enquiry flow.',
  metadataBase: new URL('https://paws-and-co-pet-spa.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Paws & Co Pet Spa | Grooming, Day Care & Pet Spa in Tauranga',
    description:
      'Boutique Tauranga pet spa offering grooming, puppy introductions, day care, and caring appointment experiences for dogs and their people.',
    url: 'https://paws-and-co-pet-spa.vercel.app',
    siteName: 'Paws & Co Pet Spa',
    type: 'website',
  },
};

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/day-care/', label: 'Day Care' },
  { href: '/about/', label: 'About' },
  { href: '/booking/', label: 'Booking' },
  { href: '/contact/', label: 'Contact' },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="min-h-screen bg-cream">
          <header className="border-b border-brand-100 bg-white/90 backdrop-blur">
            <div className="container-shell flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1">
                <Link href="/" className="font-display text-3xl font-semibold tracking-tight text-ink">
                  Paws &amp; Co Pet Spa
                </Link>
                <p className="text-sm text-ink/65">
                  Tauranga grooming, spa care, and supervised day care for happy dogs
                </p>
              </div>
              <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-3 lg:justify-end">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-3 py-2 text-sm font-medium text-ink/75 hover:bg-brand-50 hover:text-brand-800"
                  >
                    {item.label}
                  </Link>
                ))}
                <a href={`tel:${siteData.phoneHref}`} className="btn-secondary">
                  Call {siteData.phoneDisplay}
                </a>
              </nav>
            </div>
          </header>
          <main id="main-content">{children}</main>
          <footer className="border-t border-brand-100 bg-brand-900 text-white">
            <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
              <div className="space-y-4">
                <h2 className="font-display text-3xl font-semibold">Paws &amp; Co Pet Spa</h2>
                <p className="max-w-xl text-sm leading-7 text-white/75">
                  A fictional Tauranga pet grooming and day care brand created as a polished first-pass
                  marketing website focused on trust, gentle care, and easy booking.
                </p>
                <div className="space-y-2 text-sm text-white/75">
                  <p>Phone: {siteData.phoneDisplay}</p>
                  <p>Email: {siteData.email}</p>
                  <p>Hours: {siteData.hoursShort}</p>
                  <p>Location: {siteData.address}</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">Explore</h3>
                <ul className="mt-4 space-y-3 text-sm text-white/75">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="hover:text-white">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">Booking focus</h3>
                <p className="mt-4 text-sm leading-7 text-white/75">
                  Grooming appointments, puppy first visits, tidy-up packages, and day care assessment enquiries.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link href="/booking/" className="btn-primary bg-white text-brand-900 hover:bg-brand-50">
                    Request a Booking
                  </Link>
                  <a href={`mailto:${siteData.email}`} className="text-sm font-semibold uppercase tracking-[0.18em] text-white/85 hover:text-white">
                    Email the Team
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
