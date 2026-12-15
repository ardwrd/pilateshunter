import {icon,type IconDefinition} from "fa-admin-core";
// Official Font Awesome 7.3.1 SVG core and icon packages, isolated from public v6.
export function AdminIcon({icon:definition,fixedWidth=false}:{icon:IconDefinition;fixedWidth?:boolean}){return <span aria-hidden="true" className="ad-fa" dangerouslySetInnerHTML={{__html:icon(definition,{classes:fixedWidth?["fa-fw"]:[]}).html.join("")}}/>}
