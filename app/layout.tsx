import "./globals.css";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";

const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "700", "900"], variable: "--f-cairo", display: "swap" });
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "600", "700"], variable: "--f-plex", display: "swap" });

export const metadata = {
  title: "ALTIMA STORE | سيرة ذاتية تنفيذية - 15 قالب CV احترافي | 249 ر.س",
  description: "15 قالب سيرة ذاتية تنفيذية Word - عربي + انجليزي - جاهز للتعديل في 5 دقايق. قالب CV احترافي يخليك تبرز للوظائف القيادية. توصيل فوري - 249 ر.س فقط.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
