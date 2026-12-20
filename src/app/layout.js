import { Bricolage_Grotesque, Inter_Tight } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';
import './globals.css';

// Variable fonts: no weight arrays. Only the heading font is preloaded; the body font loads normally.
const display = Bricolage_Grotesque({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const body = Inter_Tight({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#F4F1EA' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="tt-skip" href="#main">Skip to the content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
