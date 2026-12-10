/** Fixed result messages for ?ok= / ?err= codes, so pages never echo arbitrary query text. */
const MESSAGES: Record<string, string> = {
  saved: "Saved.",
  created: "Created.",
  deleted: "Deleted.",
  unblocked: "The block was removed.",
  cleaned: "Orphan uploads were removed.",
  imported: "Import finished.",
  invalid: "Some fields are not valid. Check them and try again.",
  slug: "That slug is already used by another item.",
  slugsite: "That slug belongs to an article that is built into the website. Choose another slug.",
  review: "A ⚠️ article needs the owner's review before it can be published. Your changes were saved as a draft.",
  notfound: "That item no longer exists.",
  db: "The database did not accept the change. Try again; if it keeps failing, check the Supabase logs.",
  config: "Supabase is not configured on this server.",
  file: "That file could not be read.",
  image: "The image was rejected (PNG, JPEG or WebP up to 10 MB only).",
};

export const flash = (code: string | string[] | undefined) => (typeof code === "string" ? MESSAGES[code] : undefined);
