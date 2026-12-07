import { notFound } from "next/navigation";

/** Unknown paths under a locale render the localized not-found page (404 status). */
export default function CatchAll() {
  notFound();
}
