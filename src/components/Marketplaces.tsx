// Where else Aeroplane is sold. The logos are each company's own artwork (from Wikimedia Commons), shown unaltered.
// Beside a product, each link goes straight to that product's own listing, and a marketplace
// without one is left out. Elsewhere the links open the Aeroplane brand page, or a brand search
// where a marketplace has no brand page (see marketplace-links.ts).
import { brandPages, listingFor, searches, type Shop } from '../marketplace-links';
import { asset } from '../host';
import { Rich } from './Rich';

const marketplaces: { name: string; logo: Shop; search: (q: string) => string }[] = [
  { name: 'Amazon', logo: 'amazon', search: searches.amazon },
  { name: 'Flipkart', logo: 'flipkart', search: searches.flipkart },
  { name: 'BigBasket', logo: 'bigbasket', search: searches.bigbasket },
  // no Instamart logo file to hand yet, so the tile shows Swiggy's logo with the name beneath it
  { name: 'Swiggy Instamart', logo: 'instamart', search: searches.instamart },
  { name: 'Blinkit', logo: 'blinkit', search: searches.blinkit },
  { name: 'Zepto', logo: 'zepto', search: searches.zepto },
];

const Out = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 16 17 7M9 7h8v8" />
  </svg>
);

/**
 * Links to the marketplaces. The full section sits on the home and shop pages; `compact` is the row
 * beside a product's buy buttons, and `hero` the light row over the opening film.
 */
export function Marketplaces({ query, productId, compact = false, hero = false, heading, text }: { query: string; productId?: string; compact?: boolean; hero?: boolean; heading?: string; text?: string }) {
  const q = encodeURIComponent(query);
  const shown = productId ? marketplaces.filter((shop) => listingFor(productId, shop.logo)) : marketplaces;
  if (!shown.length) return null;
  const links = shown.map((shop) => {
    const exact = productId ? listingFor(productId, shop.logo) : brandPages[shop.logo] ?? null;
    return (
    <li key={shop.name}>
      <a
        href={exact ?? shop.search(q)}
        target="_blank"
        rel="noopener"
        data-exact={exact ? '' : undefined}
      >
        {!compact && !hero && <span className="label">Shop on</span>}
        <img className={`markets__logo markets__logo--${shop.logo}`} src={asset(`/assets/marketplaces/${shop.logo}.svg`)} alt={shop.name} loading="lazy" />
        {shop.logo === 'instamart' && <span className="markets__sub" aria-hidden="true">Instamart</span>}
        <Out />
        {/* spoken after what is shown, so the visible words stay at the front of the link's name */}
        <span className="sr">{productId ? `, buy ${query}` : `, ${query}`} (opens in a new tab)</span>
      </a>
    </li>
    );
  });

  if (compact || hero) {
    return (
      <div className={`markets markets--compact${hero ? ' markets--hero' : ''}`}>
        <p className="label">{hero ? 'Also on' : 'Or buy it on'}</p>
        <ul>{links}</ul>
      </div>
    );
  }
  return (
    <section className="markets light" aria-labelledby="markets-title">
      <div className="wrap">
        {heading
          ? (
            <div className="markets__head">
              <h2 className="markets__title" id="markets-title">{heading}</h2>
              {text && <p><Rich text={text} /></p>}
            </div>
          )
          : <h2 className="label" id="markets-title">Also on the apps you already use</h2>}
        <ul>{links}</ul>
      </div>
    </section>
  );
}
