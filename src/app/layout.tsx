import type {Metadata} from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import "./academy.css";
import "./support.css";
import "./workshops.css";
import "./booking.css";
import "./schedule.css";
import "./directory-fidelity.css";
import "./detail-fidelity.css";
import "./editorial-fidelity.css";
import {Header} from "@/components/header";
import {Footer} from "@/components/footer";
export const metadata:Metadata={title:"Pilates Hunter",description:"Find your flow with Pilates Hunter."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
