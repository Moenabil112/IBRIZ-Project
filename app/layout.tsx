import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/noto-kufi-arabic/400.css";
import "@fontsource/noto-kufi-arabic/600.css";
import "@fontsource/noto-kufi-arabic/700.css";
import "./globals.css";
export const metadata:Metadata={title:"IBRIZ Financial Technology | Institutional Gold Infrastructure",description:"Saudi institutional infrastructure for allocated-gold ownership, digital assurance and bank-embedded GaaS.",other:{"codex-preview":"development"},icons:{icon:"/brand/ibriz-allocated-portal-mark-v1.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
