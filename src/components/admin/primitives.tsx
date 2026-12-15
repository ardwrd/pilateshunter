"use client";
import * as React from "react";
import {Slot,DropdownMenu} from "radix-ui";
import {cva,type VariantProps} from "class-variance-authority";
import {clsx,type ClassValue} from "clsx";
import {twMerge} from "tailwind-merge";
import {faAngleDown,faCheck} from "fa-admin-solid";
import {AdminIcon} from "./admin-icon";
// shadcn/ui source-owned Button, Input and DropdownMenu patterns. Scoped CSS
// instead of a global Tailwind preflight to preserve the approved storefront.
function cn(...inputs:ClassValue[]){return twMerge(clsx(inputs))}
const buttonVariants=cva("ad-button",{variants:{variant:{default:"primary",outline:"outline",ghost:"ad-ghost"}},defaultVariants:{variant:"default"}});
export function Button({className,variant,asChild=false,...props}:React.ComponentProps<"button">&VariantProps<typeof buttonVariants>&{asChild?:boolean}){const Comp=asChild?Slot.Root:"button";return <Comp data-slot="button" className={cn(buttonVariants({variant}),className)} {...props}/>}
export function Input({className,...props}:React.ComponentProps<"input">){return <input data-slot="input" className={cn("ad-input",className)} {...props}/>}
export function AdminSelect({label,value,options,onChange}:{label:string;value:string;options:string[];onChange:(value:string)=>void}){return <DropdownMenu.Root><DropdownMenu.Trigger asChild><button type="button" className="ad-select" aria-label={label}><span>{value||options[0]}</span><AdminIcon icon={faAngleDown}/></button></DropdownMenu.Trigger><DropdownMenu.Portal><DropdownMenu.Content className="ad-select-menu" align="start" sideOffset={5}><DropdownMenu.RadioGroup value={value||options[0]} onValueChange={onChange}>{options.map(o=><DropdownMenu.RadioItem className="ad-select-item" key={o} value={o}><span>{o}</span><DropdownMenu.ItemIndicator><AdminIcon icon={faCheck}/></DropdownMenu.ItemIndicator></DropdownMenu.RadioItem>)}</DropdownMenu.RadioGroup></DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root>}
