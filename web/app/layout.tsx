import "./globals.css"; import Providers from "./providers";
export const metadata={title:"FinCore | Simulated wallet"};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap"/></head><body><Providers>{children}</Providers></body></html>}
