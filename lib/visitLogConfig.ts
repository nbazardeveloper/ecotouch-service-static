// Constants shared with proxy.ts. Kept apart from lib/visitLog.ts because that
// file imports the `pg` driver, which must not be loaded eagerly in the proxy.
export const AD_CLICK_PARAMS = ["gclid", "gbraid", "wbraid"];
