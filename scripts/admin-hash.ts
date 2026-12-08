/**
 * Prints the bcrypt hash for ADMIN_PASSWORD_HASH and a fresh ADMIN_SESSION_SECRET.
 *   npm run admin:hash            (prompts; the password is not echoed or stored)
 * The password is never written to disk or to shell history.
 */
import { randomBytes } from "node:crypto";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import bcrypt from "bcryptjs";

const MIN = 14;

let muted = false;
const rl = createInterface({
  input: process.stdin,
  // Typed characters are echoed through this stream; it stays silent while a password is typed.
  output: new Writable({
    write(chunk, _enc, cb) {
      if (!muted) process.stdout.write(chunk);
      cb();
    },
  }),
  terminal: Boolean(process.stdin.isTTY),
});
const queued: string[] = [];
const waiting: ((line: string) => void)[] = [];
rl.on("line", (line) => (waiting.length ? waiting.shift()!(line) : queued.push(line)));
rl.on("close", () => waiting.forEach((w) => w("")));

/** Prompts without echoing what is typed. */
function ask(question: string): Promise<string> {
  process.stdout.write(question);
  muted = true;
  return new Promise((resolve) => {
    const take = (line: string) => {
      muted = false;
      process.stdout.write("\n");
      resolve(line);
    };
    if (queued.length) take(queued.shift()!);
    else waiting.push(take);
  });
}

async function main() {
  const pw = await ask("New admin password: ");
  if (pw.length < MIN) {
    console.error(`Use at least ${MIN} characters (a passphrase of 3–4 random words works well).`);
    rl.close();
    process.exit(1);
  }
  const again = await ask("Repeat it: ");
  rl.close();
  if (again !== pw) {
    console.error("The two entries do not match.");
    process.exit(1);
  }
  const hash = await bcrypt.hash(pw, 12);
  const secret = randomBytes(32).toString("base64url");
  console.log(`
Vercel → Settings → Environment Variables (Production), paste as-is:
  ADMIN_PASSWORD_HASH  ${hash}
  ADMIN_SESSION_SECRET ${secret}

.env.local (Next expands "$", so each one is escaped):
ADMIN_PASSWORD_HASH=${hash.replace(/\$/g, "\\$")}
ADMIN_SESSION_SECRET=${secret}

Changing ADMIN_SESSION_SECRET signs everyone out.`);
}

main();
