import { asset } from '../host';
import { Marketplaces } from './Marketplaces';

const WIDE = { small: '/assets/img/banner-wide-v8-s.webp', smallW: 1600, full: '/assets/img/banner-wide-v8.webp', fullW: 1966 };
const TALL = { small: '/assets/img/banner-tall-v13-s.webp', smallW: 640, full: '/assets/img/banner-tall-v13.webp', fullW: 987 };
const set = (b: typeof TALL) => `${asset(b.small)} ${b.smallW}w, ${asset(b.full)} ${b.fullW}w`;

/**
 * The opening: the campaign banner, edge to edge in what is left of the first screen under the bar.
 * Landscape screens get the wide banner and upright screens the tall one; the buttons sit over the
 * empty counter at its foot.
 */
export function Hero() {
  return (
    <section className="hero" id="top">
      <picture className="hero__banner">
        <source
          media="(max-aspect-ratio: 1/1)"
          srcSet={set(TALL)}
          sizes="max(100vw, (100svh - 7.85rem) * 0.6)" width={987} height={1652}
        />
        <img
          src={asset(WIDE.full)}
          srcSet={set(WIDE)}
          sizes="max(100vw, (100vh - 6.7rem) * 2.6)" width={1966} height={756} fetchPriority="high"
          alt="Rashmika Mandanna presenting Aeroplane La-Taste basmati rice in green and blue bags, with Aeroplane salt, sooji, besan, maida, atta and sugar, in a warm wooden kitchen"
        />
      </picture>

      <div className="wrap hero__intro">
        <div>
          {/* read by search engines and screen readers; the banner says the rest */}
          <h1 className="hero__say">Aeroplane Basmati Rice: Best Quality Basmati Rice in India</h1>
          <p className="label">Four decades. Thirty-seven countries.</p>
        </div>
        <div className="hero__buy">
          <div className="hero__actions">
            <a className="btn btn--yellow" href="#range">Shop the range</a>
            <a className="btn btn--line" href="#heritage">Our heritage</a>
          </div>
          <Marketplaces query="Aeroplane basmati rice" hero />
        </div>
      </div>
    </section>
  );
}
