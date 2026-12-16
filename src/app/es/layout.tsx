import { RootLayout, rootMetadata } from "@/app/RootLayout"
export const metadata = rootMetadata("es")
export default function Layout({children}:{children:React.ReactNode}){return <RootLayout locale="es">{children}</RootLayout>}
