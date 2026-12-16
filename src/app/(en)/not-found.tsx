import { NotFoundView, notFoundMetadata } from "@/app/NotFoundView"
export const metadata=notFoundMetadata("en")
export default function NotFound(){return <NotFoundView locale="en"/>}
