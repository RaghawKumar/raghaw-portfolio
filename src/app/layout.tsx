import type {Metadata} from 'next';
import './globals.css';
import {ThemeProvider} from '@/components/theme-provider';
import {Shell} from '@/components/site';
export const metadata:Metadata={metadataBase:new URL('https://raghaw.dev'),title:{default:'Raghaw Kumar — Mobile Application Developer',template:'%s — Raghaw Kumar'},description:'Raghaw Kumar is a mobile application developer building thoughtful digital products with Flutter, React Native and modern backend integrations.',openGraph:{title:'Raghaw Kumar — Mobile Application Developer',description:'Building thoughtful mobile products, from the first interface to the systems that make them work.',type:'website'},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><ThemeProvider><Shell>{children}</Shell></ThemeProvider></body></html>}
