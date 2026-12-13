import {getScreen} from "@/lib/design";
import {DesignPage} from "@/components/design-page";
export default function NotFound(){const data=getScreen("404-page");return data?<DesignPage route="404-page" {...data}/>:<main><h1>Page not found</h1></main>;}
