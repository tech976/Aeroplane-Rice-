// The blog. Each post is plain data, read by the page (components/BlogPage.tsx), the breadcrumbs and
// scripts/seo.mjs, which writes the post's HTML for search engines from the same words. The blocks
// and their inline markup are described in article.ts.
import { blockTexts, plain, type ArticleBlock, type Question } from './article';

export type Post = {
  slug: string;
  /** the short name used in breadcrumbs */
  nav: string;
  title: string;
  lede: string;
  seoTitle: string;
  seoDescription: string;
  /** ISO date */
  published: string;
  image: { name: string; alt: string; width: number; height: number };
  blocks: ArticleBlock[];
  faq: Question[];
};

export const BLOG = {
  path: '/blog',
  nav: 'Blog',
  title: 'Guides from the mill.',
  lede: 'How to choose, buy, cook and store basmati, written by the people who age and mill it.',
  seoTitle: 'Basmati Rice Guides and Buying Tips | Aeroplane Rice Blog',
  seoDescription: 'Guides from Aeroplane Rice on choosing, buying, cooking and storing basmati rice in India: varieties, Sella and steam rice, ageing and FSSAI standards.',
};

export const posts: Post[] = [
  {
    slug: 'how-to-buy-basmati-rice-online-in-india',
    nav: 'How to buy basmati rice online',
    title: 'How to Buy Basmati Rice Online in India: What to Check Before You Order',
    lede: 'Ten checks for choosing basmati on a screen, using the standards FSSAI and APEDA have set for it.',
    seoTitle: 'How to Buy Basmati Rice Online in India: 10 Key Checks',
    seoDescription: 'Buying basmati rice online? Check variety, grain length, ageing, processing type and FSSAI label details before you order. A guide for Indian kitchens.',
    published: '2026-12-17',
    image: {
      name: 'blog-buy-basmati-online',
      alt: 'A 5 kg pack of Aeroplane La-Taste basmati beside a brass bowl of cooked rice and a laptop showing the Aeroplane shop, with the words “How to buy basmati rice online in India: 10 key checks”',
      width: 1536,
      height: 1024,
    },
    blocks: [
      { t: 'p', text: 'You open a grocery app to order rice for Sunday’s biryani and find forty basmati listings. One says “extra long”, another says “aged”, a third says “Sella”, and the prices range from about ₹100 to over ₹200 a kilo. All of them look the same in the photos.' },
      { t: 'answer', text: 'Here is the short answer. **Before you buy basmati rice online in India, check five things: the variety (1121 or traditional), the processing type (raw, steam or Sella), whether the rice is aged, the label details required by law, and the price per kilo for the quality you are getting.** Match those to the dish you cook most often, and the choice becomes much simpler.' },
      { t: 'p', text: 'This guide explains each check in plain language, using the standards that the Food Safety and Standards Authority of India (FSSAI) and APEDA have set for basmati rice.' },

      { t: 'h', id: 'why-it-matters', nav: 'Why the choice matters', text: 'Why is choosing the right basmati rice important?' },
      { t: 'p', text: 'Basmati is not one product. It is a family of varieties, processed in different ways, and each behaves differently in the pot. The wrong pick for a dum biryani can mean grains that break, turn sticky or lose their aroma under the weight of the masala.' },
      { t: 'p', text: 'The right rice affects four things you will notice at the table:' },
      { t: 'list', items: [
        '**Length after cooking.** Good basmati grows mainly in length, not width, so each grain looks long and slender on the plate.',
        '**Separation.** Grains should stay apart rather than clump, which matters most in biryani and pulao.',
        '**Aroma.** Genuine basmati has a natural fragrance. FSSAI does not allow artificial fragrance in basmati.',
        '**Texture.** Some rice stays firm through long, layered cooking. Some is softer and better for a quick weekday meal.',
      ] },
      { t: 'p', text: 'Basmati also costs more than ordinary rice. Choosing well means you pay for qualities you will actually use.' },

      { t: 'h', id: 'ten-checks', nav: '10 checks before you buy', text: '10 things to check before buying basmati rice online' },
      { t: 'step', n: 1, text: 'Check the basmati rice variety' },
      { t: 'p', text: 'The product title or description should name the variety, such as 1121 or a traditional type. Variety decides grain length, aroma and how the rice cooks. If a listing only says “premium basmati” with no variety anywhere, treat that as a gap and look for a seller who is more specific.' },
      { t: 'step', n: 2, text: 'Look at grain length and appearance' },
      { t: 'p', text: 'FSSAI’s basmati standard requires milled grains to average at least 6.61 mm before cooking, with a length-to-breadth ratio of 3.5 or more. In practice, look for close-up photos of uncooked grains. They should be long, slim, uniform in size and free of chalky white patches. Many broken pieces or mixed sizes in the photo are a warning sign.' },
      { t: 'step', n: 3, text: 'Check whether the rice is aged' },
      { t: 'p', text: 'Aged basmati is paddy stored for months before milling. Ageing lets moisture settle in the grain, so the rice tends to cook drier, elongate better and stay separate. Freshly milled rice is more likely to turn sticky. If ageing matters to you, look for a stated period in the product description rather than just the word “aged”.' },
      { t: 'step', n: 4, text: 'Understand raw, steam and Sella' },
      { t: 'p', text: 'This is about processing, not variety. Raw rice is milled without heat treatment. Steam rice is lightly steamed before milling, which firms the grain. Sella (parboiled) rice is soaked, steamed and dried in the husk, which makes it the sturdiest for long cooking. The [section on types below](#types) compares them side by side.' },
      { t: 'step', n: 5, text: 'Check the aroma and natural characteristics' },
      { t: 'p', text: 'You cannot smell rice through a screen, so read the label instead. FSSAI requires basmati to have its natural fragrance and to be free of artificial colouring, polishing agents and artificial fragrance. Be wary of listings that promise unusually strong “added” aroma. When the pack arrives, a gentle, nutty fragrance on opening is a good sign.' },
      { t: 'step', n: 6, text: 'Understand broken grains and overall grain quality' },
      { t: 'p', text: 'FSSAI caps broken grains and fragments at 5% in whole basmati, and damaged or discoloured grains at 1%. Broken basmati is legally allowed only under named grades: Tibar, Dubar, Mini Dubar, Mogra and Mini Mogra. If you see “Tibar” on a pack, you are buying the larger broken pieces. These grades are cheaper and work well for everyday rice, khichdi or kheer, but they will not give you biryani-style long grains.' },
      { t: 'step', n: 7, text: 'Read the packaging and label information' },
      { t: 'p', text: 'Under the Legal Metrology (Packaged Commodities) Rules, an online seller must show the mandatory label declarations on the product page. These include the manufacturer’s name and address, country of origin, generic name, net quantity, MRP, best before date and consumer care details. The date of manufacture or packing is the one item that need not appear online. If several of these are missing from a listing, ask why. Once the pack arrives, check the FSSAI licence number printed on it.' },
      { t: 'step', n: 8, text: 'Compare price by quality and quantity' },
      { t: 'p', text: 'Compare the price per kilo, not the price per pack. Then compare like with like: an aged 1121 Sella should not be judged against a Tibar grade on price alone. Larger packs usually cost less per kilo, but only buy what your household will use within a few months, since rice stored badly can pick up moisture and pests.' },
      { t: 'step', n: 9, text: 'Check the brand’s credibility and quality standards' },
      { t: 'p', text: 'A credible brand names its company, gives a clear product range with uses for each rice, and shows its FSSAI licence. Look for an “About” or “Company” page that says where the rice is sourced and how lots are checked. Vague brands with only a logo and a price give you nothing to hold them to.' },
      { t: 'step', n: 10, text: 'Review delivery, return and replacement policies' },
      { t: 'p', text: 'Read the shipping, cancellation and refund pages before you order, especially for 10 kg or 25 kg bags. Check what happens if a bag arrives torn, wet or infested, how long you have to report it, and whether photos are needed. A seller with clear, written policies is easier to deal with if something goes wrong.' },

      { t: 'h', id: 'types', nav: 'Types of basmati', text: 'Understanding different types of basmati rice before you buy' },
      { t: 'p', text: 'Every basmati pack answers two separate questions: which variety is it, and how was it processed? Traditional and 1121 are varieties. Raw, steam, Sella and brown are processing methods. So “1121 Golden Sella” means the 1121 variety, parboiled until it takes on a golden tint.' },
      { t: 'p', text: '**Traditional basmati** covers the older, classic varieties such as Basmati 370 and Type-3 (Dehradun basmati). Grains are shorter than 1121 but are prized for their aroma and delicate texture.' },
      { t: 'p', text: '**1121 basmati** (Pusa Basmati 1121) was developed by the Indian Agricultural Research Institute. It is known for extra-long grains that stretch noticeably on cooking, which is why it dominates biryani rice listings.' },
      { t: 'p', text: '**Raw, steam and Sella** describe how the paddy was treated before milling. Heat treatment hardens the starch inside the grain, so the more heat a rice has seen, the firmer it holds up during long cooking. FSSAI sets a slightly lower minimum elongation ratio for parboiled basmati (1.5) than for milled basmati (1.7), which reflects this firmer structure.' },
      { t: 'p', text: '**Brown basmati** has only the husk removed, so the bran layer stays on. FSSAI requires brown basmati grains to average at least 7.0 mm. It is chewier, nuttier and needs more water and time.' },
      { t: 'table', caption: 'Types of basmati rice compared', head: ['Type', 'What it is', 'How it cooks', 'Best suited for'], rows: [
        ['Traditional basmati', 'Classic varieties, e.g. Basmati 370, Type-3', 'Strong aroma, soft and delicate grains', 'Pulao, jeera rice, plain steamed rice'],
        ['1121 basmati', 'Extra-long-grain variety from IARI', 'Very long, slender grains with high elongation', 'Biryani, festive pulao, restaurant-style rice'],
        ['Raw basmati', 'Milled without heat treatment', 'Softer, most aromatic, can break under rough handling', 'Pulao, jeera rice, everyday rice'],
        ['Steam basmati', 'Paddy lightly steamed before milling', 'Firmer, separates well, whiter than Sella', 'Biryani, fried rice, everyday use'],
        ['Sella (parboiled)', 'Paddy soaked, steamed and dried in the husk; golden Sella is heated longer', 'Firmest and most forgiving, grains rarely break', 'Dum biryani, bulk cooking, weddings and caterers'],
        ['Brown basmati', 'Husk removed, bran retained', 'Chewy, nutty, longer cooking time', 'Grain bowls, mixed-grain meals'],
      ] },

      { t: 'h', id: 'by-dish', nav: 'Which rice for which dish', text: 'Which basmati rice should you buy for different dishes?' },
      { t: 'p', text: 'Match the rice to how long and how hard it will be cooked. Layered, slow-cooked dishes need firm, extra-long grains. Quick dishes reward aroma and softness.' },
      { t: 'list', items: [
        '**Biryani:** Choose 1121 steam or Sella. The grains must survive par-boiling, layering and dum without breaking, and still look long on the plate.',
        '**Pulao:** Raw or steam basmati works well. Pulao cooks in one pot with measured water, so aroma and even cooking matter more than extreme length.',
        '**Jeera rice:** Traditional or raw basmati. The rice is the star here, so aroma counts most.',
        '**Everyday meals:** A mid-priced raw or steam basmati, or a Tibar grade if you want basmati flavour at a lower cost and do not mind shorter grains.',
        '**Festive and special-occasion cooking:** Aged 1121 Sella or golden Sella for large batches. It holds well in a handi or chafing dish and stays separate for hours.',
      ] },
      { t: 'table', caption: 'The right basmati for each dish', head: ['Dish', 'What matters most', 'Recommended type'], rows: [
        ['Dum biryani', 'Grain strength, length, separation', '1121 Sella or golden Sella'],
        ['Home-style biryani', 'Length, separation', '1121 steam'],
        ['Veg or meat pulao', 'Aroma, even cooking', 'Raw or steam basmati'],
        ['Jeera rice', 'Aroma, soft texture', 'Traditional or raw basmati'],
        ['Daily dal-chawal', 'Value, soft texture', 'Raw basmati or Tibar grade'],
        ['Weddings and large gatherings', 'Holding time, no breakage', 'Aged Sella'],
      ] },

      { t: 'h', id: 'genuine', nav: 'Spotting genuine basmati', text: 'How to identify genuine and good-quality basmati rice' },
      { t: 'p', text: 'Genuine basmati is defined by law, not just by marketing. India’s first regulatory standard for basmati, notified by FSSAI in January 2023 and enforced from 1 August 2023, sets measurable limits for grain size, elongation and purity. These are the main ones a buyer can relate to:' },
      { t: 'table', caption: 'FSSAI standards for milled basmati rice', head: ['FSSAI parameter', 'Requirement for milled basmati'], rows: [
        ['Average grain length before cooking', '6.61 mm or more (7.0 mm for brown)'],
        ['Average grain length after cooking', '12.0 mm or more'],
        ['Length-to-breadth ratio', '3.5 or more'],
        ['Elongation ratio after cooking', 'At least 1.7 (1.5 for parboiled)'],
        ['Broken grains and fragments', 'Maximum 5%'],
        ['Other non-basmati rice', 'Maximum 15%'],
        ['Moisture', 'Maximum 14%'],
        ['Fragrance', 'Natural only; no artificial colour, polish or fragrance'],
      ] },
      { t: 'source', text: 'Source: [FSSAI basmati rice standards](https://cdd.fssai.gov.in/viewFile.php?id=130) and [PIB release, 12 January 2023](https://pib.gov.in/PressReleasePage.aspx?PRID=1890710).' },
      { t: 'p', text: 'At home, you can check the same qualities in a simpler way:' },
      { t: 'list', items: [
        '**Natural aroma:** A mild, pleasant fragrance when you open the pack and while cooking. A sharp or perfumed smell is a warning sign.',
        '**Length and slenderness:** Raw grains should be long, thin and similar in size.',
        '**Elongation:** Cooked grains should be close to twice their raw length, growing longways rather than swelling fat.',
        '**Separation:** Properly cooked basmati stays fluffy, with grains that do not paste together.',
      ] },
      { t: 'p', text: 'Origin matters too. APEDA holds India’s [Geographical Indication registration for basmati](https://apeda.gov.in/node/60), covering the Indo-Gangetic plain areas of Punjab, Haryana, Himachal Pradesh, Delhi, Uttarakhand, western Uttar Pradesh and Jammu and Kashmir. A brand that says where its paddy comes from gives you something you can verify.' },
      { t: 'note', text: '**Note the difference between law and advice.** The FSSAI limits above are legal requirements every basmati seller must meet. The home checks are practical buying tips, not official tests.' },

      { t: 'h', id: 'mistakes', nav: 'Common mistakes', text: 'Common mistakes to avoid when buying basmati rice online' },
      { t: 'list', items: [
        '**Choosing only by price.** The cheapest listing may be a broken grade, a blend or fresh, unaged rice. Compare price per kilo across products of the same type.',
        '**Assuming every long-grain rice is basmati.** Many long-grain rices are not basmati. Look for the word “basmati” in the product name and on the label, not just “long grain”.',
        '**Ignoring the variety.** “Premium” tells you nothing. 1121 and traditional basmati cook very differently.',
        '**Skipping the product description.** The description is where sellers state ageing, processing and recommended uses. If it is empty, you are buying blind.',
        '**Not checking the packaging.** Missing manufacturer details, no FSSAI licence or no best before date should stop the purchase.',
        '**Ignoring how you will cook it.** Raw basmati is lovely in pulao but may break in a heavy dum biryani. Sella is sturdy but can feel too firm for soft everyday rice.',
        '**Buying from unreliable sellers.** Prefer the brand’s own store or an authorised seller with clear return policies. Third-party resellers with no company details are harder to hold accountable.',
      ] },

      { t: 'h', id: 'brand', nav: 'Checking the brand', text: 'Why should you check the brand before ordering basmati rice?' },
      { t: 'p', text: 'Online, the brand is your main stand-in for the miller. It decides where the paddy comes from, how long it is aged, how the lots are checked and what goes on the label. A brand with a named company, a defined range and published policies gives you a clear party to hold accountable.' },
      { t: 'p', text: 'Aeroplane Rice is one example of what that transparency looks like. The brand belongs to [Amir Chand Jagdish Kumar (Exports) Ltd.](/company), which sources its basmati from Punjab and Haryana and exports to more than 37 countries. The company states that its lots are tested before they are bagged, and that its basmati is rested for eight months before milling. Its range is organized by use, with separate biryani rice and pulao and boiled rice categories, which makes matching a rice to a dish easier.' },

      { t: 'h', id: 'aeroplane', nav: 'Aeroplane basmati', text: 'Why consider Aeroplane basmati rice?' },
      { t: 'p', text: 'The Aeroplane Rice range covers the main buying needs in this guide:' },
      { t: 'list', items: [
        '**For biryani:** [Aeroplane Basmati 1121 Steam Rice](/products/1121-extra-long-grain-rice) is an extra-long-grain 1121 steam rice, sold in 1 kg, 5 kg and 25 kg packs. For dum biryani or large batches, the [La Taste Golden Sella](/products/la-taste-golden-sela-basmati-rice) and [La Taste Sella](/products/la-taste-sela-basmati-rice) basmati are listed under biryani rice; Golden Sella comes in 1 kg to 20 kg packs.',
        '**For pulao and long cooking:** [Aeroplane Raw La-Taste Basmati Rice](/products/raw-la-taste-basmati-rice) is an extra-long-grain raw basmati that the brand recommends for vegetable and meat pulao and for large gatherings. It is available from 1 kg to 20 kg.',
        '**For everyday cooking:** [Aeroplane Classic](/products/classic-basmati-rice), [Aeroplane Gold](/products/gold-basmati-rice) and [Aeroplane Rozana Premium](/products/rozana-premium-basmati-rice) sit in the pulao and boiled rice category in 1 kg and 5 kg packs.',
        '**For value:** [Daily Prime (Tibar)](/products/1121-daily-basmati-rice) and [Everyday Prime (Tibar)](/products/1121-everyday-basmati-rice) are Tibar grades. As explained above, Tibar means larger broken basmati pieces, a sensible pick for daily rice when long grains are not the priority.',
      ] },
      { t: 'products', ids: ['1121-extra-long-grain-rice', 'la-taste-golden-sela-basmati-rice', 'raw-la-taste-basmati-rice', '1121-daily-basmati-rice'] },
      { t: 'p', text: 'Before ordering, read the store’s [shipping policy](/shipping-policy) and [refund and returns policy](/cancellation-policy), just as you would with any seller.' },
    ],
    faq: [
      ['How do I choose the best basmati rice online?', 'Start with the dish you cook most. Then check the variety (1121 or traditional), processing (raw, steam or Sella), ageing, and the label details on the product page. Compare price per kilo only between products of the same type, and buy from a brand that names its company and publishes return policies.'],
      ['Which basmati rice is best for biryani?', 'For most home cooks, 1121 steam or 1121 Sella basmati is the safest choice for biryani. Both have extra-long grains that stay firm through par-boiling and dum cooking. Sella, especially aged Sella, is the most forgiving for large batches because its grains rarely break.'],
      ['What is the difference between 1121 and traditional basmati rice?', '1121 is a variety developed by IARI with extra-long grains that elongate a lot on cooking. Traditional basmati, such as Basmati 370 or Type-3, has shorter grains but is valued for its aroma and softer texture. Pick 1121 for biryani presentation and traditional for aroma-led dishes like jeera rice.'],
      ['Is aged basmati rice better?', 'For most dishes, yes. Ageing paddy for several months lowers its moisture, so the rice cooks drier, elongates better and stays separate. Freshly milled basmati is more likely to turn sticky. Check the product description for the actual ageing period.'],
      ['What is Sella basmati rice?', 'Sella is parboiled basmati. The paddy is soaked, steamed and dried before milling, which sets the starch and makes the grain very firm. It is the most break-resistant type and is popular with caterers. Golden Sella is heated longer, giving it a light golden color.'],
      ['How can I identify genuine basmati rice?', 'Look for long, slim, uniform grains with a natural fragrance and no artificial aroma. Cooked grains should grow close to twice their length and stay separate. FSSAI sets legal limits on grain size, elongation, broken grains and non-basmati content, so buy from brands with an FSSAI license and clear labels.'],
      ['How should basmati rice be stored after purchase?', 'Transfer it to a clean, dry, airtight container and keep it away from moisture, heat and sunlight. Use a dry scoop every time. Many Indian households add dried neem leaves or a few dried red chilies to the container to help keep insects away.'],
      ['Where can I buy basmati rice online in India?', 'You can buy from brand-owned stores, large grocery apps and marketplaces. Brand stores, such as the [Aeroplane Rice shop](/shop), give you full product information and direct policies. On marketplaces, check that the seller is the brand or an authorized distributor.'],
    ],
  },
];

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postPath = (post: Post) => `${BLOG.path}/${post.slug}`;

/** Minutes to read a post, at 220 words a minute. */
export function readingMinutes(post: Post) {
  const texts = [post.lede, ...post.faq.flat(), ...blockTexts(post.blocks)];
  const words = texts.map(plain).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** A date as people in India write it: 17 December 2026. */
export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
