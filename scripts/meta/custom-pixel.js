// Aeroplane: Meta events on Shopify's checkout, for pixel 2650341308766021.
// Where it goes: Shopify admin > Settings > Customer events > Add custom pixel > "Meta checkout".
// It sends AddPaymentInfo and Purchase, and InitiateCheckout only when the shop has not already sent it
// (a checkout opened from an email link). Every other event is sent by the theme.
// Names, emails, phones and addresses are hashed (SHA-256) here, before anything leaves the browser.
const PIXEL_ID = '2650341308766021';

// SHA-256, written out because the sandbox this runs in may not offer the browser's own.
function sha256(text) {
  const rotate = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = Array.from(unescape(encodeURIComponent(text)), (c) => c.charCodeAt(0));
  const bits = bytes.length * 8;
  const primes = [];
  for (let n = 2; primes.length < 64; n++) if (primes.every((p) => n % p)) primes.push(n);
  const fraction = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
  const k = primes.map((p) => fraction(Math.cbrt(p)));
  let h = primes.slice(0, 8).map((p) => fraction(Math.sqrt(p)));
  bytes.push(128);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(Math.floor(bits / Math.pow(256, i)) & 255);
  for (let start = 0; start < bytes.length; start += 64) {
    const w = [];
    for (let i = 0; i < 64; i++) {
      if (i < 16) {
        const j = start + i * 4;
        w[i] = (bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3];
      } else {
        const s0 = rotate(w[i - 15], 7) ^ rotate(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotate(w[i - 2], 17) ^ rotate(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
    }
    let [a, b, c, d, e, f, g, z] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (z + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) + ((e & f) ^ (~e & g)) + k[i] + w[i]) | 0;
      const t2 = ((rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      z = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h = h.map((x, i) => (x + [a, b, c, d, e, f, g, z][i]) | 0);
  }
  return h.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

const tidy = (v) => String(v || '').trim().toLowerCase();
const number = (id) => String(id || '').split('/').pop().split('?')[0];
const round = (n) => Math.round(Number(n) * 100) / 100;

function person(checkout, visitor) {
  const ship = checkout.shippingAddress || {};
  const bill = checkout.billingAddress || {};
  const pick = (key) => ship[key] || bill[key];
  const country = tidy(pick('countryCode'));
  let phone = String(checkout.phone || pick('phone') || '').replace(/\D/g, '').replace(/^0+/, '');
  if (phone.length === 10 && (!country || country === 'in')) phone = '91' + phone;
  return {
    em: tidy(checkout.email), ph: phone, fn: tidy(pick('firstName')), ln: tidy(pick('lastName')),
    ct: tidy(pick('city')).replace(/\s/g, ''), st: tidy(pick('provinceCode')), zp: tidy(pick('zip')).replace(/\s/g, ''),
    country, external_id: visitor,
  };
}

function payload(checkout) {
  const lines = (checkout.lineItems || []).filter((l) => l.variant && l.variant.id).map((l) => {
    const quantity = l.quantity || 1;
    const each = l.finalLinePrice && l.finalLinePrice.amount != null ? l.finalLinePrice.amount / quantity : l.variant.price && l.variant.price.amount;
    return { id: number(l.variant.id), quantity, item_price: round(each || 0), name: l.title };
  });
  return {
    content_type: 'product',
    content_ids: lines.map((l) => l.id),
    contents: lines.map(({ id, quantity, item_price }) => ({ id, quantity, item_price })),
    content_name: lines.map((l) => l.name).join(', ').slice(0, 200),
    num_items: lines.reduce((n, l) => n + l.quantity, 0),
    value: round((checkout.totalPrice && checkout.totalPrice.amount) || 0),
    currency: checkout.currencyCode || (checkout.totalPrice && checkout.totalPrice.currencyCode) || 'INR',
  };
}

async function send(name, event, eventID, extra) {
  const checkout = event.data.checkout;
  const cookie = async (key) => { try { return (await browser.cookie.get(key)) || ''; } catch (e) { return ''; } };
  const [fbp, fbc, visitor] = await Promise.all([cookie('_fbp'), cookie('_fbc'), cookie('_aero_vid')]);
  const doc = (event.context && event.context.document) || {};
  const data = { ...payload(checkout), ...extra };
  const query = new URLSearchParams({ id: PIXEL_ID, ev: name, dl: String((doc.location && doc.location.href) || 'https://aeroplanerice.com/checkout').split('?')[0], rl: doc.referrer || '', if: 'false', ts: String(Date.now()), eid: eventID });
  for (const [key, value] of Object.entries(data)) query.set(`cd[${key}]`, typeof value === 'object' ? JSON.stringify(value) : String(value));
  for (const [key, value] of Object.entries(person(checkout, decodeURIComponent(visitor)))) if (value) query.set(`ud[${key}]`, sha256(value));
  if (fbp) query.set('fbp', fbp);
  if (fbc) query.set('fbc', fbc);
  await fetch('https://www.facebook.com/tr/?' + query, { method: 'GET', mode: 'no-cors', credentials: 'include', keepalive: true });
}
const safely = (handler) => async (event) => { try { await handler(event); } catch (error) { console.warn('Meta checkout pixel', error); } };

analytics.subscribe('checkout_started', safely(async (event) => {
  if (await browser.cookie.get('_aero_ic')) return; // the shop has already sent it
  await send('InitiateCheckout', event, 'initiatecheckout.' + event.data.checkout.token);
}));
analytics.subscribe('payment_info_submitted', safely((event) => send('AddPaymentInfo', event, 'addpaymentinfo.' + event.data.checkout.token)));
analytics.subscribe('checkout_completed', safely((event) => {
  const order = number(event.data.checkout.order && event.data.checkout.order.id) || event.data.checkout.token;
  return send('Purchase', event, 'purchase.' + order, { order_id: order }); // the Conversions API uses the same id
}));
