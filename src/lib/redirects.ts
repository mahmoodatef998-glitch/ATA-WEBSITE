/**
 * Permanent (308) redirects for any URL that changes. Add an entry BEFORE renaming a route.
 * Keep chains flat: point old URLs at the final destination.
 */
export const redirects: { source: string; destination: string; permanent: true }[] = [];
