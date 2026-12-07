import { hubRoute } from "@/lib/topic-pages";

const r = hubRoute("brands");
export const generateMetadata = r.generateMetadata;
export default r.Page;
