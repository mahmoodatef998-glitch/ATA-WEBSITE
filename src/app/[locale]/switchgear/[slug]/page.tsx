import { childRoute } from "@/lib/topic-pages";

const r = childRoute("switchgear");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
