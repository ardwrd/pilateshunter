import {getScreen} from "@/lib/design";
import {DesignPage} from "@/components/design-page";
export default function Home(){
  const data=getScreen("homepage");
  if(!data)return <main className="setup"><h1>Pilates Hunter</h1><p>Approved frontend data has not been imported.</p></main>;
  return <DesignPage route="homepage" {...data}/>;
}
