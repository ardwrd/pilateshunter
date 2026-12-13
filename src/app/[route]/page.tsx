import {notFound} from "next/navigation";
import {manifest,getScreen} from "@/lib/design";
import {DesignPage} from "@/components/design-page";
export const dynamicParams=false;
export function generateStaticParams(){
  const routes=Object.keys(manifest()).filter(k=>k!=="homepage");
  return (routes.length?routes:["preview-index"]).map(route=>({route}));
}
export default async function Page({params}:{params:Promise<{route:string}>}){
  const {route}=await params;
  const data=getScreen(route);
  if(!data)notFound();
  return <DesignPage route={route} {...data}/>;
}
