import type {Metadata} from "next";
import "./pai.css";
export const metadata:Metadata={title:"From New York to Jakarta | Pilates Hunter × PAI 2027",description:"6–8 Juni 2027 · Pilates Hunter Kemang. Belajar bersama kedua pendiri Pilates Academy International.",robots:{index:false,follow:false}};
// The supplied Como webfonts are provisioned privately, not redistributed in
// the public repository. Enable only when licensed webfont files are present.
const comoFaces=[
 [400,"Como"],[500,"Como-Medium"],[600,"Como-SemiBold"],[700,"Como-Bold"]
].map(([weight,name])=>`@font-face{font-family:ComoWeb;src:url('/events/pai-2027/fonts/${name}.woff2') format('woff2');font-weight:${weight};font-display:swap}`).join("");
export default function PaiLayout({children}:{children:React.ReactNode}){
 return <>{process.env.PAI_COMO_WEBFONTS==="1"&&<style>{comoFaces+".pai-site{--pai-font:ComoWeb,Como,'Plus Jakarta Sans',Arial,sans-serif}"}</style>}{children}</>;
}
