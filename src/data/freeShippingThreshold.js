// Single source of truth for the free-shipping cutoff shown on the Cart
// page and the Shop banner. Keep in sync with FREE_SHIPPING_THRESHOLD_CENTS
// in server/routes/checkout.js, which is what actually grants it.
export const FREE_SHIPPING_THRESHOLD = 40;

// Orders at or over this amount (merchandise subtotal, before discounts)
// get a free mystery market-exclusive item packed in by hand. Nothing is
// added to the Stripe order - the webhook just logs a reminder to include it.
// Keep in sync with MYSTERY_ITEM_THRESHOLD_CENTS in server/routes/webhook.js.
export const MYSTERY_ITEM_THRESHOLD = 40;
