// Notify IndexNow (Bing, Yandex, Seznam, Naver -> feeds ChatGPT Search) of all canonical hillmade.uk URLs.
// Usage: node scripts/ping-indexnow.mjs
const HOST = "hillmade.uk";
const KEY = "50088bbc8c124630683805690098ddeb";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/flatrate-vat-invoices`,
  `https://${HOST}/tools/vat-invoice-checker`,
  `https://${HOST}/tools/shopify-invoice-app-cost-calculator`,
  `https://${HOST}/for-accountants`,
  `https://${HOST}/guides/shopify-legacy-order-printer-migration`,
  `https://${HOST}/guides/shopify-uk-eu-vat-invoice-requirements`,
  `https://${HOST}/guides/shopify-credit-notes-refunds-uk-eu`,
  `https://${HOST}/guides/shopify-bulk-download-vat-invoices`,
  `https://${HOST}/guides/shopify-b2b-eu-reverse-charge-invoices`,
  `https://${HOST}/compare/order-printer-pro-alternative`,
  `https://${HOST}/compare/sufio-alternative`,
  `https://${HOST}/compare/shopify-native-vat-invoices`,
  `https://${HOST}/compare/vify-alternative`,
  `https://${HOST}/compare/fordeer-alternative`,
  `https://${HOST}/about`,
  `https://${HOST}/privacy`,
  `https://${HOST}/support`,
];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  }),
});

const body = await res.text();
console.log(`IndexNow HTTP ${res.status} (${URL_LIST.length} URLs)${body ? `: ${body}` : ""}`);
if (res.status !== 200 && res.status !== 202) {
  process.exit(1);
}
