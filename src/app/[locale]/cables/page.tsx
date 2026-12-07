import { hubRoute } from "@/lib/topic-pages";

const r = hubRoute("cables");
export const generateMetadata = r.generateMetadata;
export default r.Page;
