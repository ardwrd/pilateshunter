import Link from "next/link";
import type {ReactNode} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowRight,faArrowLeft,faAngleLeft,faAngleRight,faAngleDown,faUser,faClock,faChartSimple,faStar,faMagnifyingGlass,faImage,faCalendarDays,faLocationDot,faCheck,faXmark,faCircleExclamation,faCreditCard,faSpinner,faMagnifyingGlassMinus,faTriangleExclamation,faExpand} from "@fortawesome/free-solid-svg-icons";
import {faStar as faStarOutline} from "@fortawesome/free-regular-svg-icons";
const icons={right:faArrowRight,left:faArrowLeft,angleLeft:faAngleLeft,angleRight:faAngleRight,down:faAngleDown,user:faUser,clock:faClock,chart:faChartSimple,star:faStar,starOutline:faStarOutline,search:faMagnifyingGlass,image:faImage,calendar:faCalendarDays,location:faLocationDot,check:faCheck,close:faXmark,warning:faCircleExclamation,creditCard:faCreditCard,spinner:faSpinner,searchEmpty:faMagnifyingGlassMinus,alert:faTriangleExclamation,expand:faExpand};
export function Icon({name}:{name:keyof typeof icons}){return <FontAwesomeIcon icon={icons[name]} aria-hidden="true" fixedWidth/>}
export function Action({href,children,variant="primary",className=""}:{href:string;children:ReactNode;variant?:"primary"|"outline";className?:string}){return <Link href={href} className={"action "+variant+" "+className}>{children}</Link>}
export function TextLink({href,children}:{href:string;children:ReactNode}){return <Link href={href} className="text-link"><span>{children}</span><Icon name="right"/></Link>}
export function Photo({id,alt="",className="",mobileId}:{id:string;alt?:string;className?:string;mobileId?:string}){const image=<img className={className} src={"/images/"+id+".webp"} alt={alt} decoding="async"/>;return mobileId?<picture style={{display:"contents"}}><source media="(max-width:960px)" srcSet={"/images/"+mobileId+".webp"}/>{image}</picture>:image}
