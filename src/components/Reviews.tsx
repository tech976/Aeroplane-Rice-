import { products, type Product } from '../products';
import { fullName } from '../catalog';
import { ratingsFor, reviewsFor, shopNames, type Review } from '../reviews';
import type { Shop } from '../marketplace-links';
import { asset } from '../host';

const row = (
  <svg viewBox="0 0 100 20" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((n) => <path key={n} transform={`translate(${n * 20} 0)`} d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z" />)}
  </svg>
);

/** Five stars, filled to the rating: an empty row with a filled row over it, cut to width. */
function Stars({ value, size = 'small' }: { value: number; size?: 'small' | 'large' }) {
  return (
    <span className={`stars stars--${size}`} role="img" aria-label={`${value} out of 5 stars`}>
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
  const about = review.product !== here ? products.find((p) => p.id === review.product) : undefined;
  return (
    <li className="review">
      <article>
        <Stars value={review.rating} />
        <h3>{review.title}</h3>
        <blockquote><p>{review.text}</p></blockquote>
        <footer>
          <p className="review__who"><b>{review.name}</b></p>
          <p className="review__src">{review.verified ? 'Verified purchase on' : 'Review on'} <ShopLogo shop={review.source === 'Amazon' ? 'amazon' : 'flipkart'} /></p>
          {about && <p className="review__about">About <a href={`/products/${about.id}`}>{fullName(about)}</a></p>}
        </footer>
      </article>
    </li>
  );
}

export function Reviews({ product }: { product: Product }) {
  const { reviews, own } = reviewsFor(product);
  const ratings = ratingsFor(product.id);
  if (reviews.length === 0) return null;
  const name = fullName(product);

  return (
    <section className="pdp__reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="head">
          <h2 id="reviews-title" className="display">What buyers say.</h2>
          <div className="reviews__sum">
            {ratings.length > 0 && (
              <ul className="reviews__scores">
                {ratings.map((r) => (
                  <li key={r.shop}>
                    <b>{r.rating.toFixed(1)}</b>
                    <span><Stars value={r.rating} size="large" /><span className="reviews__count">{r.count.toLocaleString('en-IN')} {r.count === 1 ? 'rating' : 'ratings'} on <ShopLogo shop={r.shop} /></span></span>
                  </li>
                ))}
              </ul>
            )}
            <p className="reviews__note">
              {own === reviews.length
                ? `Reviews of ${name}, quoted word for word from Amazon and Flipkart.`
                : own > 0
                  ? `${own === 1 ? 'One review' : `${own} reviews`} of ${name}, then reviews of other Aeroplane packs, each marked with the pack it is about. All quoted word for word from Amazon and Flipkart.`
                  : 'Reviews of other Aeroplane packs, each marked with the pack it is about. All quoted word for word from Amazon and Flipkart.'}
            </p>
            {ratings.map((r) => (
              <a key={r.shop} className="btn btn--line btn--small" href={r.url} target="_blank" rel="noopener">Read every review on {shopNames[r.shop]}</a>
            ))}
          </div>
        </div>
        <ul className="reviews">
          {reviews.map((review) => <Card key={`${review.product}-${review.name}-${review.iso}`} review={review} here={product.id} />)}
        </ul>
      </div>
    </section>
  );
}
