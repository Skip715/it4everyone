import type { Metadata } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/plus-jakarta-sans'
import './globals.css'
import './redesign.css'
import { CartProvider } from '@/lib/cart-context'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import BackToTop from '@/components/site/BackToTop'
import SmoothScroll from '@/components/site/SmoothScroll'
import Reveals from '@/components/site/Reveals'

export const metadata: Metadata = {
  title: 'IT4Everyone Ltd — Enterprise Hardware, Any Scale',
  description: 'UK independent B2B IT distributor specialising in Dell, HP and Lenovo hardware. Custom procurement, leasing, network installation and certified data wiping.',
  keywords: 'Dell distributor UK, enterprise hardware, B2B IT procurement, HP Lenovo laptops, server supply, IT leasing, data wiping',
  openGraph: {
    title: 'IT4Everyone Ltd — Enterprise Hardware, Any Scale',
    description: 'UK independent B2B IT distributor. Dell, HP, Lenovo and more.',
    url: 'https://it4eo.co.uk',
    siteName: 'IT4Everyone Ltd',
    type: 'website',
  },
}

// Runs before first paint: marks JS on, notes reduced-motion, and skips the opener if it has already played this visit.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('rm');if(sessionStorage.getItem('it4-opener')==='1'&&sessionStorage.getItem('it4-replay')!=='1')d.classList.add('no-op')}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: bootScript }} /></head>
      <body className="font-sans antialiased">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <BackToTop />
          <SmoothScroll />
          <Reveals />
        </CartProvider>
      </body>
    </html>
  )
}
