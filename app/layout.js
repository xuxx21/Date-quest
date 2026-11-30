import './globals.css';

export const metadata = {
  title: 'Date Quest',
  description: 'The best person, the best plan.',
  appleWebApp: { capable: true, title: 'Date Quest', statusBarStyle: 'default' },
};
export const viewport = { width: 'device-width', initialScale: 1, maximumScale: 1, themeColor: '#E23B2A' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..900&family=Courier+Prime:wght@400;700&family=Great+Vibes&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="stage"><div className="phone">{children}</div></div>
      </body>
    </html>
  );
}
