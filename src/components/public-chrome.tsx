"use client";
import {usePathname} from "next/navigation";
import {Header} from "./header";
import {Footer} from "./footer";
export function PublicChrome({children}:{children:React.ReactNode}){
 const path=usePathname();if(path==="/admin"||path?.startsWith("/admin/")||path==="/events/pai-2027"||path?.startsWith("/events/pai-2027/"))return <>{children}</>;
 return <><Header/>{children}<Footer/></>;
}

