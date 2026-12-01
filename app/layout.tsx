import "./globals.css";
import type { Metadata } from "next";
import { Cairo, IBM_Plex_Sans_Arabic, Cormorant_Garamond } from "next/font/google";
const cairo = Cairo({ subsets:["arabic","latin"], weight:["700"], variable:"--f-cairo", display:"swap" });
const plex = IBM_Plex_Sans_Arabic({ subsets:["arabic","latin"], weight:["400","500"], variable:"--f-plex", display:"swap" });
const serif = Cormorant_Garamond({ subsets:["latin"], weight:["600"], variable:"--f-serif", display:"swap" });
const title="ALTIMA STORE | سيرة ذاتية تنفيذية - 15 قالب CV احترافي | 249 ر.س";
const description="15 قالب سيرة ذاتية تنفيذية Word - عربي + انجليزي - جاهز للتعديل في 5 دقايق. قالب CV احترافي يخليك تبرز للوظائف القيادية. توصيل فوري - 249 ر.س فقط.";
export const metadata: Metadata = { metadataBase:new URL("https://altima-store.vercel.app"), title, description,
  openGraph:{ title, description, url:"/", locale:"ar_SA", type:"website", images:["/og.jpg"] }, twitter:{ card:"summary_large_image", title, description } };
export default function Root({children}:{children:React.ReactNode}){
  return <html lang="ar" dir="rtl" className={`${cairo.variable} ${plex.variable} ${serif.variable}`}><body>{children}</body></html>;
}
