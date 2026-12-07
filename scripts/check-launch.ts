/** Lists owner inputs still pending. Fails while any remain, so it is a launch gate, not a CI gate. */
import { OWNER_PENDING } from "../src/lib/site";

const open = OWNER_PENDING.filter((i) => !i.resolved);
if (open.length) {
  console.error(`Launch blocked: ${open.length} owner input(s) pending\n${open.map((i) => `- [${i.key}] ${i.question}`).join("\n")}`);
  process.exit(1);
}
console.log("All owner inputs resolved.");
