import { hubRoute } from "@/lib/topic-pages";

const r = hubRoute("switchgear");
export const generateMetadata = r.generateMetadata;
export default r.Page;
