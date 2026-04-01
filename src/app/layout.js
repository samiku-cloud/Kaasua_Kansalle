import "./globals.css";

export const metadata = {
  title: "Kaasua Kansalle - Biokaasuasemat Suomessa",
  description: "Löydä Suomen biokaasun tankkausasemat kätevästi yhdeltä kartalta.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fi">
      <body>
        {children}
      </body>
    </html>
  );
}
