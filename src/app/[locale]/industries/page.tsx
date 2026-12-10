import { hubRoute } from "@/lib/topic-pages";

const r = hubRoute("industries");
export const generateMetadata = r.generateMetadata;
export default r.Page;
