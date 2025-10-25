import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Agrovicamp - Gestión de Residuos Agroindustriales',
  description: 'Sistema integral para la gestión, análisis y visualización de información relacionada con la recepción, transformación y distribución de residuos agroindustriales.',
  keywords: 'residuos agroindustriales, gestión ambiental, sostenibilidad, compostaje, biogás, reciclaje',
  authors: [{ name: 'Agrovicamp' }],
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: '/agrovi.png',
    shortcut: '/agrovi.png',
    apple: '/agrovi.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/agrovi.png" type="image/png" />
        <link rel="shortcut icon" href="/agrovi.png" type="image/png" />
        <link rel="apple-touch-icon" href="/agrovi.png" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
