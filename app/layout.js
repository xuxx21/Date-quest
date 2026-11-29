import './globals.css';

export const metadata = {
  title: 'Date Quest',
  description: 'The best person, the best plan.',
  appleWebApp: { capable: true, title: 'Date Quest', statusBarStyle: 'default' },
};
export const viewport = { width: 'device-width', initialScale: 1, maximumScale: 1, themeColor: '#F5F5F7' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="stage"><div className="phone">{children}</div></div>
      </body>
    </html>
  );
}
