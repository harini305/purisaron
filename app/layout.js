import './globals.css';
import localFont from 'next/font/local';
const tenor = localFont({ src: './fonts/tenor.woff2', variable: '--f-head', weight: '400', display: 'swap' });
const jakarta = localFont({ src: './fonts/jakarta.woff2', variable: '--f-body', weight: '200 800', display: 'swap' });
export const metadata = {
  title: 'Puri Saron Baruna Beach Lovina | Beach hotel in north Bali',
  description: 'A 40-room beach hotel near Lovina in north Bali, with three pools by the sea, private pool villas and dolphin tours.',
};
export const viewport = { themeColor: '#14224A' };
export default function Layout({ children }) {
  return (<html lang="en" className={`${tenor.variable} ${jakarta.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} /></head>
    <body>{children}</body></html>);
}
