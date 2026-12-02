import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about", "About Us", "Learn about RoozTextile, a Burdwan textile business helping customers explore fabrics, clothing and wholesale orders.");

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
