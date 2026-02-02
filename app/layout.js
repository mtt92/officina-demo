import './globals.css';

export const metadata = {
  title: 'OFFICINA MASTER — Officina 4.0',
  description: 'Diagnosi computerizzata, meccanica di precisione e tagliandi certificati.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
