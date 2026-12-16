import { ProjectPage, projectMetadata, generateStaticParams as staticParams } from "@/app/projects/[slug]/ProjectPage"
type Props = {params:Promise<{slug:string}>}
export const generateStaticParams=staticParams
export function generateMetadata(props:Props){return projectMetadata({...props,locale:"es"})}
export default function Page(props:Props){return <ProjectPage {...props} locale="es"/>}
