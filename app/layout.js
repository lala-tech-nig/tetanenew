import './globals.css';

export const metadata = {
  title: 'Tetane - Master Photography & Videography',
  description: 'Professional photography and cinematography training. Expert 1-on-1 mentorship to master the art of visual storytelling.',
  openGraph: {
    title: 'Tetane - Master Photography & Videography',
    description: 'Professional photography and cinematography training. Expert 1-on-1 mentorship to master the art of visual storytelling.',
    url: 'https://tetane.vercel.app',
    siteName: 'Tetane',
    images: [
      {
        url: '/master.png',
        width: 1200,
        height: 630,
        alt: 'Tetane - Photography & Videography Training',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
