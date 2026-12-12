import { products, type Product } from '../products';
import { fullName } from '../catalog';
import { highRatings, reviewsFor, shopNames, type Review } from '../reviews';
import type { Shop } from '../marketplace-links';
import { asset } from '../host';

const row = (
  <svg viewBox="0 0 100 20" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((n) => <path key={n} transform={`translate(${n * 20} 0)`} d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z" />)}
  </svg>
);

/** Five stars, filled to the rating: an empty row with a filled row over it, cut to width. */
function Stars({ value }: { value: number }) {
  return (
    <span className="stars stars--small" role="img" aria-label={`${value} out of 5 stars`}>
      {row}
      <span className="stars__fill" style={{ width: `${(value / 5) * 100}%` }}>{row}</span>
    </span>
  );
}

// each marketplace's own logo, as in the Marketplaces section; the alt text keeps its name for screen readers
const logoSize: Partial<Record<Shop, [number, number]>> = { amazon: [603, 182], flipkart: [386, 133] };

function ShopLogo({ shop }: { shop: Shop }) {
  const [width, height] = logoSize[shop] ?? [120, 40];
  return <img className={`shop-logo shop-logo--${shop}`} src={asset(`/assets/marketplaces/${shop}.svg`)} alt={shopNames[shop]} width={width} height={height} loading="lazy" />;
}

function Card({ review, here }: { review: Review; here: string }) {
  const about = products.find((p) => p.id === review.product);
  return (
    <li className="review">
      <article>
        <Stars value={review.rating} />
        <h3>{review.title}</h3>
        <blockquote><p>{review.text}</p></blockquote>
        <footer>
          <p className="review__who"><b>{review.name}</b></p>
          <p className="review__src">{review.verified ? 'Verified purchase on' : 'Review on'} <ShopLogo shop={review.source === 'Amazon' ? 'amazon' : 'flipkart'} /></p>
          {about && (
            <p className="review__about">
              About {about.id === here ? 'this pack' : <a href={`/products/${about.id}`}>{fullName(about)}</a>}
            </p>
          )}
        </footer>
      </article>
    </li>
  );
}

export function Reviews({ product }: { product: Product }) {
  const reviews = reviewsFor(product);
  if (reviews.length === 0) return null;

  return (
    <section className="pdp__reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="head">
          <div className="reviews__intro">
            <h2 id="reviews-title" className="display">What buyers say.</h2>
            <p className="reviews__note">
              Reviews of Aeroplane rice and staples, quoted word for word from Amazon and Flipkart. Each one names the pack it is about.
            </p>
          </div>
          <aside className="reviews__tally" aria-label={`${highRatings.shown} buyers rated Aeroplane 4 or 5 stars on Amazon and Flipkart`}>
            <b aria-hidden="true">{highRatings.shown}</b>
            <p aria-hidden="true">buyers rated us <span className="reviews__star">4★</span> or <span className="reviews__star">5★</span></p>
            <p className="reviews__on" aria-hidden="true">
              on {highRatings.shops.map((shop, i) => <span key={shop}>{i > 0 && 'and '}<ShopLogo shop={shop} /></span>)}
            </p>
          </aside>
        </div>
        <ul className="reviews">
          {reviews.map((review) => <Card key={`${review.source}-${review.product}-${review.name}-${review.title}`} review={review} here={product.id} />)}
        </ul>
      </div>
    </section>
  );
}
