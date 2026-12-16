import { RootLayout, rootMetadata } from "@/app/RootLayout"
export const metadata = rootMetadata("en")
export default function Layout({children}:{children:React.ReactNode}){return <RootLayout locale="en">{children}</RootLayout>}
