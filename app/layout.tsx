import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { MessageCircle } from 'lucide-react'
import Navbar from '@/components/navbar'
import { ImageGuard } from '@/components/ImageGuard'
import './globals.css'
import { GoogleAnalytics } from '@next/third-parties/google'
import { TrackedLink } from '@/components/TrackedLink'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

const markIcon = '/images/icono.png'

export const metadata: Metadata = {
  metadataBase: new URL('https://chacinados-milione.ar'),
  title: 'Chacinados Milione | Productos Regionales y Chacinados Artesanales en Chacabuco',
  description:
    'Fábrica artesanal de chacinados y productos regionales en Chacabuco desde 1984. Salames, chorizos secos, bondiolas, fiambres y cortes frescos de elaboración propia.',
  keywords: [
    'chacinados en Chacabuco',
    'productos regionales Chacabuco',
    'salame artesanal Chacabuco',
    'fiambres artesanales Chacabuco',
    'Chacinados Milione',
    'fábrica de chacinados Buenos Aires',
  ],
  icons: { icon: markIcon, shortcut: markIcon, apple: markIcon },
  alternates: {
    canonical: 'https://chacinados-milione.ar',
  },
  openGraph: {
    title: 'Chacinados Milione · Producto Artesanal de Origen en Chacabuco',
    description:
      'La misma receta, las mismas manos. Chacinados, fiambres y productos regionales elaborados en Chacabuco desde 1984.',
    url: 'https://chacinados-milione.ar',
    siteName: 'Chacinados Milione',
    locale: 'es_AR',
    type: 'website',
    images: [
      {
        url: '/images/hero.webp',
        width: 1200,
        height: 630,
        alt: 'Chacinados Milione - Chacabuco',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#170909',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  name: 'Chacinados Milione',
  description:
    'Fábrica artesanal de chacinados, fiambres y productos regionales en Chacabuco desde 1984.',
  url: 'https://chacinados-milione.ar',
  logo: 'https://chacinados-milione.ar/images/icono.png',
  image: 'https://chacinados-milione.ar/images/hero.webp',
  telephone: '+54-2352-47-1745',
  foundingDate: '1984',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Santa Fe 99',
    addressLocality: 'Chacabuco',
    addressRegion: 'Buenos Aires',
    postalCode: 'B6740',
    addressCountry: 'AR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -34.6422175,
    longitude: -60.4660268,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '13:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '17:30',
      closes: '21:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/chacinadosmilione/',
    'https://www.facebook.com/p/Chacinados-Milione-100057484666338/',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-(--wine-dark) text-(--cream) antialiased min-h-screen flex flex-col`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ImageGuard />
        <Navbar />
        
        <main className="grow">
          {children}
        </main>

        <TrackedLink
          className="whatsapp-float"
          href="https://wa.me/5492352469120?text=Hola%2C%20Vengo%20de%20la%20web%20y%20quiero%20hacer%20una%20consulta"
          target="_blank"
          rel="noreferrer"
          aria-label="Consultar por WhatsApp"
          trackAction="whatsapp"
          trackLocation="boton-flotante"
        >
          <MessageCircle aria-hidden="true" />
          <span>Consultas<br />y pedidos</span>
        </TrackedLink>
        
        
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}

      </body>
    </html>
  )
}