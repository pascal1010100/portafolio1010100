import { readFileSync,writeFileSync,cpSync,mkdirSync } from "node:fs"
import { join } from "node:path"
const target=process.argv[2]
if(!target)throw Error("Missing baseline directory")
const source=join(process.cwd(),"src/app")
const dest=join(target,"src/app")
const current=readFileSync(join(source,"RootLayout.tsx"),"utf8")
const original=readFileSync(join(dest,"layout.tsx"),"utf8")
const start=current.indexOf("// Locally hosted, variable originals.")
const end=current.indexOf("export function rootMetadata")
const oldStart=original.indexOf("// Font configuration")
const oldEnd=original.indexOf("export const metadata")
if(start<0||end<=start||oldStart<0||oldEnd<=oldStart||!original.includes('import { Inter, Space_Grotesk } from "next/font/google"'))throw Error("Unexpected font configuration in comparison baseline")
mkdirSync(join(dest,"fonts"),{recursive:true})
cpSync(join(source,"fonts"),join(dest,"fonts"),{recursive:true})
writeFileSync(join(dest,"layout.tsx"),original.replace('import { Inter, Space_Grotesk } from "next/font/google"','import localFont from "next/font/local"').replace(original.slice(oldStart,oldEnd),current.slice(start,end)))
console.log("Baseline uses identical local typefaces; remaining baseline source is unchanged.")
