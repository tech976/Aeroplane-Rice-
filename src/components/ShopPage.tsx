import { useEffect } from 'react';
import { categoryByName } from '../catalog';
import { products } from '../products';
import { setSeo } from '../seo';
import { Crumbs } from './Crumbs';
import { Range } from './Range';
import { Marketplaces } from './Marketplaces';
import { Band } from './ui';
import { Longform } from './Article';
import { categoryGuides } from '../seo-content';

/** /shop, and each category's landing page at /shop/<category>. */
export function ShopPage({ category = 'All' }: { category?: string }) {
  const landing = category === 'All' ? undefined : categoryByName(category);
  const path = landing ? `/shop/${landing.slug}` : '/shop';
  const guide = landing ? categoryGuides[landing.slug] : undefined;

  useEffect(() => {
    setSeo(landing
      ? { title: landing.seoTitle, description: landing.seoDescription, path }
      : {
        title: 'Shop Basmati Rice, Atta & Kitchen Staples Online | Aeroplane',
        description: `Every Aeroplane pack in one place: ${products.length} products across basmati, regional rice, speciality rice, gift baskets and kitchen staples, with free delivery across India.`,
        path,
      });
  }, [landing, path]);

  return (
    <main id="main" className="shop-page light">
      <div className="wrap shop-page__head">
        <Crumbs path={path} className="page__crumb" />
      </div>
      <Range key={category} page={category} />
      {guide && (
        // the category's buying guide, from the SEO team (seo-content.ts), under its products
        <section className="guide post light" aria-label={`About ${landing!.name.toLowerCase()} rice`}>
          <Longform blocks={guide.blocks} faqHeading={guide.faqHeading} questions={guide.questions} label="In this guide">
            <div className="page__promo dark">
              <div className="pattern" aria-hidden="true" />
              <p className="label">Aged eight months</p>
              <p>Every pack above is free to deliver across India.</p>
              <a className="btn btn--yellow btn--small" href="#range">Back to the packs</a>
            </div>
          </Longform>
        </section>
      )}
      <Band art="kitchen" tone="rice" />
      <Marketplaces query="Aeroplane basmati rice" />
    </main>
  );
}
