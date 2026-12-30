import './globals.css';

export const metadata = {
  title: 'Seer Energie | Installations photovoltaïques à Sfax',
  description: 'Seer Energie, fondée en 2018 : photovoltaïque pour maisons, commerces, industrie, pompage solaire et éclairage.',
  icons: {
    icon: '/icons.png',
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
