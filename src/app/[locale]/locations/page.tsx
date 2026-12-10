import { hubRoute } from "@/lib/topic-pages";

const r = hubRoute("locations");
export const generateMetadata = r.generateMetadata;
export default r.Page;
