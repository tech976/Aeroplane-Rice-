// Copy from the SEO team's optimisation reports (December 2026): the home page, and the basmati
// collection. The page components, scripts/seo.mjs (the HTML Vercel serves to crawlers) and
// scripts/shopify-seo.mjs (the theme's crawler copy and structured data) all read it from here, so
// the words people see and the words search engines are given never drift apart.
//
// Headings are kept exactly as the reports give them. Inline markup (**bold**, [link](/path)) is
// described in article.ts. Where a report left a note in square brackets, see the comment beside it.
import type { ArticleBlock, Question } from './article';
import { rangeLink } from './marketplace-links';

const product = {
  laTaste: '/products/raw-la-taste-basmati-rice',
  steam1121: '/products/1121-extra-long-grain-rice',
  sella: '/products/la-taste-sela-basmati-rice',
  goldenSella: '/products/la-taste-golden-sela-basmati-rice',
  classic: '/products/classic-basmati-rice',
  super: '/products/super-basmati-rice',
  gold: '/products/gold-basmati-rice',
  royal: '/products/royal-basmati-rice',
  dailyPrime: '/products/1121-daily-basmati-rice',
  everydayPrime: '/products/1121-everyday-basmati-rice',
  regularPrime: '/products/1121-regular-basmati-rice',
  rozanaPremium: '/products/rozana-premium-basmati-rice',
  rozanaGreen: '/products/rozana-green-basmati-rice',
  apple: '/products/apple-basmati-rice',
  metro: '/products/metro-basmati-rice',
  mongra: '/products/1121-spl-mongra-basmati-rice',
};

// ---------- home page ----------

export const home = {
  online: {
    heading: 'Buy Basmati Rice Online, Straight From the Mill',
    paragraphs: [
      'The vast majority of rice you buy online has gone through a few hands before it gets to you. Our rice hasn’t. When you buy basmati rice from Aeroplane online the pack ships directly from the very same house that purchased the paddy, rested it, milled it and sealed it.',
      'That’s more important than it sounds. Basmati changes as it ages. The grain that’s just been harvested is going to be soft and quite sticky and it will clump. Give it a winter and a summer in jute and it becomes firm, loses that starchy stickiness and will stretch out quite long when it’s cooked. That’s the rice we sell and that’s why the families in India who are buying basmati rice online will keep coming back to the same blue and green packs.',
    ],
  },
  quality: {
    heading: 'Best Quality Basmati Rice in India',
    paragraphs: [
      'Aeroplane comes from Amir Chand Jagdish Kumar (Exports) Limited and the method has pretty much stayed the same for 50 years. We still source our paddy from the growers in the basmati belt at the foot of the Himalayas. We still allow it to rest prior to it going into the mill and we still sort it grain by grain on Japanese, German and American machinery.',
      'We don’t think the best quality basmati rice in India comes from a secret. It comes from patience, good fields and not cutting any corners when no-one’s looking.',
    ],
  },
  // the five steps of the drawn scroll (components/Journey.tsx), in its order
  journey: {
    heading: 'How a Grain Becomes Aeroplane Rice',
    steps: [
      'The paddy ripens in the autumn at the foot of the Himalayas and is hand cut by the growers.',
      'The grain is beaten free, winnowed and dried in the open air.',
      'Eight months in jute sacks through a winter and a summer. That’s where the long separate grain comes from.',
      'Milled, polished and sorted on machinery from Japan, Germany and the USA.',
      'Weighed and sealed at our own packing house and then dispatched to kitchens right across India and the world.',
    ],
  },
  shop: {
    heading: 'Shop Basmati Rice Online, Every Pack and Size',
    intro: 'Basmati rice shopping should be straightforward really. Choose a type, choose a size and you’re all set. All the packs below are at today’s shop price, from 1kg if you’re just wanting to try something new right up to 25kg for the household that’s cooking rice every day.',
    guideIntro: 'Not sure which one to go for? Here’s a quick guide:',
    guide: [
      '**La-Taste Basmati:** our everyday favourite, soft and fragrant, for dal chawal and jeera rice.',
      '**Basmati 1121 Steam:** our longest grain, made for biryani and dum cooking.',
      '**La-Taste Sella and Golden Sella:** parboiled so the grain remains firm through long cooking and reheating.',
      '**Classic, Super, Gold and Royal Basmati:** everyday basmati at a range of prices.',
    ],
    staples: 'With the rice you’ll also find regional rice, specialities, gift baskets and the usual kitchen basics ([atta](/products/atta), [besan](/products/besan), [sooji](/products/sooji), [sugar](/products/sugar) and [salt](/products/salt)) so you can pretty much fill your entire pantry with one order.',
  },
  apps: {
    heading: 'Prefer your usual app? Find Us There Too',
    // The report ends this sentence "(and [only available in our store if that's actually true])":
    // a note for the client to confirm, so the clause is left out until it is.
    text: `If you’d rather order your rice in via one of the apps you already use then it’s available on [Amazon](${rangeLink('amazon')}), [Flipkart](${rangeLink('flipkart')}), [BigBasket](${rangeLink('bigbasket')}), [Swiggy Instamart](${rangeLink('instamart')}), [Blinkit](${rangeLink('blinkit')}) and [Zepto](${rangeLink('zepto')}). Ordering via our own store gives you all the sizes and varieties in one place.`,
  },
  table: {
    heading: 'Rice for Every Indian Table',
    intro: 'In most Indian homes rice isn’t a side dish at all. It’s the plate everything else is served on and every region has its own way of doing it. Here’s which Aeroplane rice you should be reaching for.',
  },
  house: {
    heading: 'One House, One Name, Proof on Every Pack',
    lede: 'Every Aeroplane pack comes from one house: Amir Chand Jagdish Kumar (Exports) Limited.',
    text: 'Flip any pack over and you’ll see our FSSAI licence (10012011000454) and a lot number which will trace the rice back to the batch. That’s something that’s worth knowing if you’re buying basmati rice online and we’re more than happy for you to.',
  },
  faqHeading: 'FAQs',
};

// The report's FAQ was written twice, once for the page and once as FAQPage data, in slightly
// different words. Search engines expect the two to match, so both use the FAQPage wording, which
// is the report's final version; the page keeps the report's links. The "[1.5 to 2]" cups is a
// figure the report marks for checking.
export const homeQuestions: Question[] = [
  ['Can I buy basmati rice online directly from Aeroplane?', 'Yes. You can order every Aeroplane variety and pack size on this website, and it ships from our own packing house. You’ll also find us on Amazon, Flipkart, BigBasket, Swiggy Instamart, Blinkit and Zepto.'],
  ['Which Aeroplane rice is the best for biryani?', `[Basmati 1121 Steam](${product.steam1121}). It’s our extra-long grain and stays firm and separate through dum cooking. If you like a slightly softer bite, [Classic Basmati](${product.classic}) works well too.`],
  ['What makes Aeroplane the best quality basmati rice in India?', 'Time, mostly. Our paddy comes from the basmati belt at the foot of the Himalayas and rests eight months in jute before milling. Then it’s sorted grain by grain, so what reaches you is long, whole and fragrant.'],
  ['Why does aged basmati cook better?', 'As basmati rests, it loses moisture and some of its surface starch. The grain gets firmer, absorbs water more evenly and stretches longer when cooked, instead of breaking or turning sticky.'],
  ['How much water should I use for basmati rice?', 'Rinse the rice until the water runs almost clear, then soak it for 30 minutes. Use about 1.5 to 2 cups of water per cup of rice, cook covered on low heat, and let it rest 10 minutes off the heat before fluffing with a fork.'],
];

// ---------- the basmati collection (/shop/basmati, the store's /collections/basmati) ----------

export type CategoryGuide = { blocks: ArticleBlock[]; faqHeading: string; questions: Question[] };

const basmati: CategoryGuide = {
  blocks: [
    { t: 'h', id: 'best-basmati', nav: 'The best basmati', text: 'What makes the best Basmati rice in India?' },
    { t: 'p', text: 'Ask five families which basmati is best and you’ll get five different answers. It really does depend on what you’re cooking that night. The rice they all end up buying though has the same four things about it.' },
    { t: 'list', items: [
      '**It’s aged.** Fresh basmati is soft and a bit starchy so it clumps. After a few months in the rest it firms up and cooks into long, distinct strands. Every Aeroplane lot rests for 8 months in jute before it gets to the mill.',
      '**It grows long when it cooks.** Good basmati will lengthen in the pot rather than just get fatter. A good grain will almost double in length.',
      '**It smells of basmati.** You’ll pick up that smell when you open the pack and again when the lid comes off. Not a fragrance at all, just that distinct warm nutty aroma.',
      '**Most of the grains are whole.** The fewer the broken grains the cleaner the plate and the more even the cook.',
    ] },

    { t: 'h', id: 'spot-quality', nav: 'Spotting quality', text: 'How to Spot the Best Quality of Basmati Rice' },
    { t: 'p', text: 'You don’t need a lab to work out which is the best quality basmati. Just turn the packet over and check four things.' },
    { t: 'ol', items: [
      '**FSSAI licence.** Each Aeroplane pack has our licence on it: 10012011000454.',
      '**Lot number.** That enables the rice to be traced back to the batch.',
      '**A solid, robust pack.** The smell will fade once any air or moisture has got in.',
      '**The brand.** Aeroplane comes from Amir Chand Jagdish Kumar (Exports) Limited who have been milling basmati for 50 years.',
    ] },
    { t: 'p', text: 'When all four check out you’re looking at the very best quality basmati rice in India, not some mix that’s sold under the name.' },

    { t: 'h', id: 'which-basmati', nav: 'Which basmati for you', text: 'Which Aeroplane Basmati is right for you?' },
    { t: 'p', text: 'Every pack in this range is aged basmati so it’s all down to the grain size, the texture and how much you’re cooking.' },
    { t: 'table', caption: 'Which Aeroplane basmati to choose for what you are cooking', hideCaption: true, head: ['If you’re cooking', 'Choose', 'Why'], rows: [
      ['Biryani, pulao, dum dishes', `[Basmati 1121 Steam](${product.steam1121})`, '1121 is one of the longest basmati grains grown. It stays firm and separate under the lid'],
      ['Rice that gets reheated, catering, fried rice', `[La-Taste Sella](${product.sella}), [La-Taste Golden Sella](${product.goldenSella})`, 'Parboiled, so the grain keeps its shape through long cooking'],
      ['Everyday basmati chawal, jeera rice, dal chawal', `[La-Taste Basmati](${product.laTaste}), [Classic Basmati](${product.classic}), [Super Basmati](${product.super}), [Gold Basmati](${product.gold}), [Royal Basmati](${product.royal})`, 'Soft, fragrant and quick to cook'],
      ['Large households, bulk buying', `[Daily Prime](${product.dailyPrime}), [Everyday Prime](${product.everydayPrime}), [Regular Prime](${product.regularPrime})`, 'In 5 to 30 kg packs'],
      // The report asks to confirm whether Spl Mongra is broken grain and, if so, to say so. The shop
      // lists it as "Spl Mongra Broken Rice", aged broken basmati, so it is described as such.
      ['Value everyday basmati', `[Rozana Premium](${product.rozanaPremium}), [Rozana Green](${product.rozanaGreen}), [Apple Basmati](${product.apple}), [Metro Basmati](${product.metro}), [Spl Mongra](${product.mongra})`, 'Daily basmati at a lower price per kg. Spl Mongra is broken basmati, aged like the rest'],
    ] },

    { t: 'h', id: 'why-1121', nav: 'Why 1121', text: 'Why 1121 Is Often Called the Best Long Basmati Rice' },
    { t: 'p', text: `If you’re after grain length then [1121 Basmati Rice](${product.steam1121}) is hard to beat. It’s the variety that most people will go for when they’re looking for the very best long grain basmati for biryani; it’s the slimmest, longest grain of all and will stretch out in the pot and still stay separate after it’s been dummed. Our Basmati 1121 Steam is steamed prior to milling which gives it a firmer grain and makes it much less likely to break.` },

    { t: 'h', id: 'basmati-chawal', nav: 'Basmati chawal', text: 'Basmati Chawal for Every Kind of Cooking' },
    { t: 'p', text: 'In most Indian homes basmati chawal isn’t hoarded for guests. It’s Sunday biryani, Tuesday dal chawal, a quick jeera rice when no one in the house wants to cook and the pulao that turns your leftovers into dinner. That’s why you’ve got your range from 1kg packs for if you’re just wanting to try something new right through to 25 and 30kg sacks for the family that cook rice every day.' },
    { t: 'p', text: 'For most kitchens the basmati best rice is simply a single pack for everyday use and a pack of 1121 for the biryani days.' },

    { t: 'h', id: 'how-to-cook', nav: 'How to cook it', text: 'How to Cook Basmati So Every Grain Stands Apart' },
    // "[1.5 to 2]" cups is a figure the report marks for checking
    { t: 'ol', items: [
      'Rinse two or three times until the water runs almost clear.',
      'Soak for 30 minutes. The grain will absorb the water and won’t break when it’s cooking.',
      'Use about 1.5 to 2 cups of water per cup of rice (this will vary according to the variety).',
      'Cook on low heat, then rest 10 minutes off the heat. Fluff with a fork, don’t stir.',
    ] },

    { t: 'h', id: 'bring-home', nav: 'Bring it home', text: 'Bring Home the Best Basmati Chawal' },
    { t: 'p', text: 'Aged 8 months, packed at our own packing house and traceable by lot number. If you’re after the very best basmati chawal for your kitchen then start with any pack above. You can also take a look at our full range of [Basmati Rice Online](/shop) (including regional rice, specialities and the usual kitchen staples).' },
  ],
  faqHeading: 'FAQs',
  // As on the home page, the page and the FAQPage data share the report's FAQPage wording, with the
  // page's links kept.
  questions: [
    ['Which is the best basmati rice in India?', `It depends on what you cook. For biryani, an aged extra-long grain like [1121 Basmati Rice](${product.steam1121}) works best. For everyday basmati chawal, a soft, fragrant aged basmati such as La-Taste Basmati is the better fit. Whatever you pick, look for rice that has been aged before milling.`],
    ['What is the best quality basmati rice in India for daily use?', `For daily meals, choose an aged everyday basmati that cooks quickly and stays soft, such as [La-Taste](${product.laTaste}), [Classic Basmati](${product.classic}) or [Rozana Premium](${product.rozanaPremium}). Buying a 5 kg or larger pack also brings the price per kg down.`],
    ['Which is the best long basmati rice for biryani?', '1121 basmati. It’s among the longest basmati grains grown and keeps its length through dum cooking. Our Basmati 1121 Steam is steamed before milling, so the grains stay whole and separate.'],
    ['What is basmati chawal?', 'Basmati chawal is simply the Hindi name for basmati rice, the long, fragrant rice grown in the foothills of the Himalayas. In most homes it’s the rice used for biryani, pulao, jeera rice and everyday dal chawal.'],
    ['Is aged basmati rice better than new rice?', 'Yes, for most dishes. As basmati rests, it loses moisture and surface starch, so it cooks firmer, longer and less sticky. Every Aeroplane lot is aged eight months in jute before milling.'],
    ['How can I check if basmati rice is genuine?', 'Look for long, slim, mostly whole grains and a clear aroma when you open the pack. Check the FSSAI licence and lot number on the back. Once cooked, real basmati grows in length rather than swelling sideways.'],
  ],
};

/** The SEO guide under a shop category's products, by the category's slug. */
export const categoryGuides: Record<string, CategoryGuide> = { basmati };
