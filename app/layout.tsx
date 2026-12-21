import type { Metadata, Viewport } from "next";
import "./globals.css";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3002";
export const metadata: Metadata = {
  metadataBase:new URL(siteUrl),
  title:{default:"Team DRSA | Technology Portfolio",template:"%s | Team DRSA"},
  description:"Explore Team DRSA's cybersecurity, infrastructure, software engineering, AI and technology portfolio.",
  applicationName:"Team DRSA",
  openGraph:{type:"website",siteName:"Team DRSA",title:"Team DRSA | Technology Portfolio",description:"Security-first technology and engineering."},
  robots:{index:true,follow:true},
};
export const viewport: Viewport = {width:"device-width",initialScale:1,themeColor:"#0A0A0A",colorScheme:"dark"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><a href="#main-content" className="skip-link">Skip to main content</a>{children}</body></html>;
}
