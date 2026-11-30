import './globals.css';

export const metadata = {
  title: 'Date Quest',
  description: 'The best person, the best plan.',
  appleWebApp: { capable: true, title: 'Date Quest', statusBarStyle: 'default' },
};
export const viewport = { width: 'device-width', initialScale: 1, maximumScale: 1, themeColor: '#D93A2B' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Pinyon+Script&family=Gochi+Hand&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="stage"><div className="phone">{children}</div></div>
      </body>
    </html>
  );
}
