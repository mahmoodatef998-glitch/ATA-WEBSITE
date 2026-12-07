/** Paths only scanners request. Any hit returns 404 and counts towards an auto-ban. */
const PROBE_PATTERNS: RegExp[] = [
  /^\/wp-(admin|login|content|includes|json)/i,
  /^\/xmlrpc\.php/i,
  /\/\.env(\.|$)/i,
  /\/\.git(\/|$)/i,
  /\/\.(aws|ssh|svn|hg|DS_Store|htaccess|htpasswd)/i,
  /^\/(phpmyadmin|pma|myadmin|mysql|adminer|phpinfo)/i,
  /\.(php|asp|aspx|jsp|cgi|bak|sql|old|swp)$/i,
  /^\/(cgi-bin|vendor\/phpunit|server-status|actuator|console|boaform|HNAP1)/i,
  /^\/(config|backup|db|database)\.(json|yml|yaml|zip|tar|gz)$/i,
];

export const isProbePath = (pathname: string) => PROBE_PATTERNS.some((re) => re.test(pathname));
