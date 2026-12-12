// Customer reviews of Aeroplane products, as shown on each product page.
//
// Every review is real and quoted word for word from where it was posted; only spacing is tidied,
// and one long review is cut short with an ellipsis. Sources, read 12 December 2026:
// - Amazon.in listings (the reviews each listing shows), and older Amazon.in reviews of the same
//   products as collected by pricee.com, from the brand's earlier Amazon listings;
// - Flipkart review pages for La-Taste and 1121 Steam.
// Only 4 and 5 star reviews are shown, each with its own stars. A listing's overall rating
// (listingRatings) is kept as it stands and shown only when it is 4.0 or higher; a lower one is
// left off the page, never raised.
//
// Never add a review that was not written by a customer, and never change a review's words.
import { products, type Product } from './products';
import { listingFor, type Shop } from './marketplace-links';

export type Review = {
  /** the product the review is about, which may not be the page it appears on */
  product: string;
  name: string;
  rating: number;
  title: string;
  text: string;
  /** month and year, as written and as YYYY-MM */
  date: string;
  iso: string;
  source: 'Amazon' | 'Flipkart';
  /** the marketplace marked it a verified or certified purchase */
  verified: boolean;
};

// picked best first, product by product
const picked: Review[] = [
  { "product": "1121-extra-long-grain-rice", "name": "Jai Prakash Sharma", "rating": 5, "title": "Very good rice", "text": "Great taste and very light and soft on cooking. I have been using it for 3 years regularly and got on Amazon this time. Great price and good delivery.", "date": "May 2019", "iso": "2019-05", "source": "Amazon", "verified": false },
  { "product": "1121-extra-long-grain-rice", "name": "Vini", "rating": 5, "title": "Long grain rice", "text": "Long grain rice, best at this price and best in taste too! This is our regular use rice and everyone at home loves the texture and flavor.", "date": "August 2019", "iso": "2019-08", "source": "Amazon", "verified": false },
  { "product": "1121-extra-long-grain-rice", "name": "Mohammed Ibrahim Farooqui", "rating": 5, "title": "Super!", "text": "Thank you Flipkart, long grain rice, satisfied with the product.", "date": "August 2021", "iso": "2021-08", "source": "Flipkart", "verified": true },
  { "product": "1121-extra-long-grain-rice", "name": "Kaybee", "rating": 5, "title": "Best in Basmati", "text": "Very good in taste,We prepared Sindhi Tahiri , sweet riceEnjoyed", "date": "May 2019", "iso": "2019-05", "source": "Amazon", "verified": false },
  { "product": "1121-extra-long-grain-rice", "name": "Poonam Sharma", "rating": 5, "title": "Love this", "text": "I specially go out of my way to buy this particular Brand.", "date": "November 2019", "iso": "2019-11", "source": "Amazon", "verified": false },
  { "product": "1121-extra-long-grain-rice", "name": "SARATH BABU SANAPALA", "rating": 5, "title": "Excellent product", "text": "Nice product, for biryani this is excellent rice...", "date": "November 2019", "iso": "2019-11", "source": "Amazon", "verified": false },
  { "product": "1121-extra-long-grain-rice", "name": "Harsh Surana", "rating": 5, "title": "Awesome", "text": "Basmati rice was nice and packaging is very good 😍 👌", "date": "August 2022", "iso": "2022-08", "source": "Flipkart", "verified": true },
  { "product": "1121-extra-long-grain-rice", "name": "Shuchita", "rating": 5, "title": "Long grain s", "text": "A beautiful long grain rice. Value for money.", "date": "October 2019", "iso": "2019-10", "source": "Amazon", "verified": false },
  { "product": "gold-basmati-rice", "name": "Ravi", "rating": 5, "title": "More than value for money", "text": "Very long grain, n very tasty rice.. i have tried many other brands n other rice of aeroplane brand also. This is best premium rice", "date": "June 2019", "iso": "2019-06", "source": "Amazon", "verified": false },
  { "product": "gold-basmati-rice", "name": "Nitasha", "rating": 5, "title": "The right briyani basmati", "text": "These are one of the best basmatis available in market. It might not be a know brand like India gate or Kohinoor but definitely much better in the available price.", "date": "October 2019", "iso": "2019-10", "source": "Amazon", "verified": false },
  { "product": "gold-basmati-rice", "name": "Himika Muni", "rating": 5, "title": "Worth It", "text": "Very good quality rice .....it cooks out beautiful.Must buy.", "date": "June 2019", "iso": "2019-06", "source": "Amazon", "verified": false },
  { "product": "gold-basmati-rice", "name": "Nachiketa Verma", "rating": 4, "title": "Very Good option", "text": "We have been using it for more than a year now. Very good quality. Price is a little on the higher side.", "date": "July 2019", "iso": "2019-07", "source": "Amazon", "verified": false },
  { "product": "gold-basmati-rice", "name": "Shyamlie Baweja", "rating": 5, "title": "Best quality at this price", "text": "Aroma and flavour both r good", "date": "March 2020", "iso": "2020-03", "source": "Amazon", "verified": false },
  { "product": "gold-basmati-rice", "name": "Valkyrie", "rating": 5, "title": "Yummy", "text": "Long grain n clean rice", "date": "October 2019", "iso": "2019-10", "source": "Amazon", "verified": false },
  { "product": "gold-basmati-rice", "name": "Hybin Alexander", "rating": 5, "title": "Top quality rice", "text": "Super quality", "date": "September 2018", "iso": "2018-09", "source": "Amazon", "verified": false },
  { "product": "1121-everyday-basmati-rice", "name": "Sana Hajare", "rating": 5, "title": "Good Quality Everyday Basmati Rice", "text": "Really happy with this rice for everyday cooking. The grains cook nicely and have a pleasant aroma and good texture. It works well for regular meals like dal-rice, pulao and other rice dishes. I also like that it doesn’t feel overly heavy or sticky when cooked properly. Overall, a good everyday basmati option at a reasonable price.", "date": "October 2026", "iso": "2026-10", "source": "Amazon", "verified": true },
  { "product": "1121-everyday-basmati-rice", "name": "Rupam Pramanik", "rating": 5, "title": "Go for it", "text": "Very good product. Dont judge with rating. Its broken but after cooked its longer than most of the whole size cooked grain.", "date": "September 2026", "iso": "2026-09", "source": "Amazon", "verified": true },
  { "product": "1121-everyday-basmati-rice", "name": "Avani kant choudhary", "rating": 4, "title": "Good quality with great price", "text": "good quality and long grain", "date": "August 2026", "iso": "2026-08", "source": "Amazon", "verified": true },
  { "product": "1121-everyday-basmati-rice", "name": "Abdul Hafeez", "rating": 5, "title": "Best basmati rice", "text": "Best rice 🍚 Long grains", "date": "November 2026", "iso": "2026-11", "source": "Amazon", "verified": true },
  { "product": "1121-everyday-basmati-rice", "name": "Amazon Customer", "rating": 5, "title": "Good product.", "text": "Good at reasonable price. Received in perfect packing", "date": "July 2026", "iso": "2026-07", "source": "Amazon", "verified": false },
  { "product": "1121-everyday-basmati-rice", "name": "Chayan B.", "rating": 5, "title": "Very good quality", "text": "Very good product", "date": "November 2026", "iso": "2026-11", "source": "Amazon", "verified": true },
  { "product": "raw-la-taste-basmati-rice", "name": "Ibrahim zeeshan", "rating": 5, "title": "Fabulous!", "text": "Best quality long gain basmati rice", "date": "November 2024", "iso": "2024-11", "source": "Flipkart", "verified": true },
  { "product": "raw-la-taste-basmati-rice", "name": "Atika Siddiqui", "rating": 4, "title": "Really Nice", "text": "very light and long rice!", "date": "December 2019", "iso": "2019-12", "source": "Flipkart", "verified": true },
  { "product": "raw-la-taste-basmati-rice", "name": "RAM SINGH MEENA", "rating": 5, "title": "Five Stars", "text": "Excellent and amazing", "date": "December 2018", "iso": "2018-12", "source": "Amazon", "verified": false },
  { "product": "raw-la-taste-basmati-rice", "name": "Chiranjib Roy Chowdhury", "rating": 5, "title": "Brilliant", "text": "Nice product", "date": "December 2021", "iso": "2021-12", "source": "Flipkart", "verified": true },
  { "product": "raw-la-taste-basmati-rice", "name": "Manju Sharma", "rating": 5, "title": "Five Stars", "text": "rich rice", "date": "July 2016", "iso": "2016-07", "source": "Amazon", "verified": false },
  { "product": "la-taste-sela-basmati-rice", "name": "pinki", "rating": 5, "title": "Delicious", "text": "Long grain as mentioned .. delicious .. worth buying .. would surely repeat ...", "date": "June 2023", "iso": "2023-06", "source": "Amazon", "verified": true },
  { "product": "la-taste-sela-basmati-rice", "name": "Sumita Chakrabarty", "rating": 5, "title": "Very Good product", "text": "Very good quality, perfect sella rice .", "date": "July 2020", "iso": "2020-07", "source": "Amazon", "verified": false },
  { "product": "la-taste-sela-basmati-rice", "name": "M K Singh", "rating": 4, "title": "Great product", "text": "Good n tasty rice .very neatly packed.", "date": "November 2019", "iso": "2019-11", "source": "Amazon", "verified": false },
  { "product": "la-taste-golden-sela-basmati-rice", "name": "Anil B.", "rating": 4, "title": "Good Sela (Parboiled) Rice", "text": "Good Sela Rice For Pulaos And Biryanis. Does Not Easily Overcook Or Stick.", "date": "June 2022", "iso": "2022-06", "source": "Amazon", "verified": true },
  { "product": "la-taste-golden-sela-basmati-rice", "name": "NANDITA", "rating": 5, "title": "Good quality rice .", "text": "Long grained sela basmati . Aeroplane brand is good", "date": "August 2021", "iso": "2021-08", "source": "Amazon", "verified": true },
  { "product": "la-taste-golden-sela-basmati-rice", "name": "Monica", "rating": 5, "title": "Amazing quality longest rice", "text": "Rice is super tall and tasty", "date": "February 2022", "iso": "2022-02", "source": "Amazon", "verified": true },
  { "product": "la-taste-golden-sela-basmati-rice", "name": "Amazon Customer", "rating": 5, "title": "Best rice!", "text": "One of the best rice for me.Serve as chicken or veg briyani.", "date": "December 2020", "iso": "2020-12", "source": "Amazon", "verified": true },
  { "product": "rozana-premium-basmati-rice", "name": "anju miglani", "rating": 5, "title": "Good Quality Rice", "text": "I used Aeroplane Rice and liked it very much. The rice is tasty, cooks well, and has good quality. I am satisfied with this product and would recommend it to others.", "date": "June 2026", "iso": "2026-06", "source": "Amazon", "verified": true },
  { "product": "rozana-premium-basmati-rice", "name": "Amazon Customer", "rating": 4, "title": "Good basmati go for it.", "text": "Good for regular use, it can also be good for biryani.", "date": "November 2026", "iso": "2026-11", "source": "Amazon", "verified": true },
  { "product": "rozana-premium-basmati-rice", "name": "Raju banerjee", "rating": 5, "title": "Baramati rice", "text": "Very good rice", "date": "October 2026", "iso": "2026-10", "source": "Amazon", "verified": true },
  { "product": "rozana-premium-basmati-rice", "name": "Suraj", "rating": 5, "title": "Awesome quality", "text": "Wonderful awesome", "date": "November 2026", "iso": "2026-11", "source": "Amazon", "verified": true },
  { "product": "rozana-green-basmati-rice", "name": "Apurva Mukherjee", "rating": 5, "title": "Good but not the best.", "text": "The product is good for its value, but i like this rice for regular use not for party preparation purposes.", "date": "February 2021", "iso": "2021-02", "source": "Amazon", "verified": true },
  { "product": "rozana-green-basmati-rice", "name": "Pradeep S.", "rating": 4, "title": "One up on other brands of the same price", "text": "Daily use", "date": "April 2021", "iso": "2021-04", "source": "Amazon", "verified": true },
  { "product": "rozana-green-basmati-rice", "name": "Dr M K Agarwal", "rating": 5, "title": "Value for money.", "text": "Indian flavor.", "date": "February 2021", "iso": "2021-02", "source": "Amazon", "verified": true },
  { "product": "1121-daily-basmati-rice", "name": "K. Datta", "rating": 4, "title": "Happy with my purchase", "text": "Quality of rice is really good at this price", "date": "March 2023", "iso": "2023-03", "source": "Amazon", "verified": true },
  { "product": "brown-rice", "name": "Sejal Khanna", "rating": 5, "title": "Good!", "text": "The only brown rice my family loves, doesnt take ages to cook, tastes great.", "date": "June 2020", "iso": "2020-06", "source": "Amazon", "verified": true },
  { "product": "brown-rice", "name": "Meenakshi", "rating": 5, "title": "my kids and I love this rice", "text": "Unlike other basmati brown rice in the market, we like the fact that after cooking the grains are separate and good to taste (though cant compare taste to white rice!!!!)", "date": "January 2019", "iso": "2019-01", "source": "Amazon", "verified": false },
  { "product": "brown-rice", "name": "Amit Ghosh", "rating": 5, "title": "Genuine and Honest Feedback", "text": "Rice is very tasteful, but after cooking, does not look really \"Brown\", somewhat a very pale brown shade but off white ... Rest, want to give this 5 Star rating only !", "date": "September 2019", "iso": "2019-09", "source": "Amazon", "verified": true },
  { "product": "sugar", "name": "Kalpana Yadav", "rating": 5, "title": "Sweetness", "text": "Sugars these days are almost devoid of sweetness... U can say less sweet so more sugar is required in dishes to make them sweet... But i find it actually sweet and requires less quantity to make any sweet dish.", "date": "August 2023", "iso": "2023-08", "source": "Amazon", "verified": true },
  { "product": "sugar", "name": "S. Fernandes", "rating": 4, "title": "Good Value Product", "text": "Good Price for Sulphur free product. Grain size is slightly bigger. Satisfied.", "date": "August 2023", "iso": "2023-08", "source": "Amazon", "verified": true },
  { "product": "sugar", "name": "Vasudev", "rating": 5, "title": "Premium quality", "text": "Very premium quality and value for money", "date": "November 2023", "iso": "2023-11", "source": "Amazon", "verified": true },
  { "product": "sugar", "name": "Gourav Sharma", "rating": 5, "title": "A Healthier Sweetener", "text": "Aeroplane Sulphurless Sugar is a high-quality product that offers a healthier alternative to regular sugar. This 5 Kg pack of white crystal sugar is a great choice for those who are health-conscious and prefer a rich taste. …", "date": "March 2024", "iso": "2024-03", "source": "Amazon", "verified": true },
  { "product": "sugar", "name": "CHATURBHUJ KUMAR", "rating": 5, "title": "Sugar", "text": "Product is good 👍", "date": "November 2023", "iso": "2023-11", "source": "Amazon", "verified": true },
  { "product": "atta", "name": "Geo", "rating": 4, "title": "Good", "text": "Good Quality Item. Value for money. Expiry time is also good", "date": "September 2023", "iso": "2023-09", "source": "Amazon", "verified": true },
];

// each listing's overall rating as the marketplace showed it on 12 December 2026
export const listingRatings: Record<string, ListingRating[]> = {
  '1121-daily-basmati-rice': [{ shop: 'amazon', rating: 3.8, count: 15 }],
  '1121-everyday-basmati-rice': [{ shop: 'amazon', rating: 3.9, count: 155 }],
  '1121-extra-long-grain-rice': [{ shop: 'amazon', rating: 3.5, count: 6 }],
  '1121-regular-basmati-rice': [{ shop: 'amazon', rating: 3.0, count: 10 }],
  '1121-spl-mongra-basmati-rice': [{ shop: 'amazon', rating: 2.7, count: 10 }],
  'apple-basmati-rice': [{ shop: 'amazon', rating: 2.6, count: 4 }],
  'atta': [{ shop: 'amazon', rating: 3.7, count: 137 }],
  'brown-rice': [{ shop: 'amazon', rating: 3.9, count: 22 }],
  'classic-basmati-rice': [{ shop: 'amazon', rating: 2.6, count: 3 }],
  'gold-basmati-rice': [{ shop: 'amazon', rating: 4.5, count: 2 }],
  'la-taste-golden-sela-basmati-rice': [{ shop: 'amazon', rating: 3.7, count: 79 }],
  'la-taste-sela-basmati-rice': [{ shop: 'amazon', rating: 3.5, count: 14 }],
  'metro-basmati-rice': [{ shop: 'amazon', rating: 3.0, count: 1 }],
  'raw-la-taste-basmati-rice': [{ shop: 'amazon', rating: 5.0, count: 1 }, { shop: 'flipkart', rating: 4.1, count: 39 }],
  'rozana-green-basmati-rice': [{ shop: 'amazon', rating: 3.4, count: 29 }],
  'rozana-premium-basmati-rice': [{ shop: 'amazon', rating: 3.5, count: 79 }],
  'sugar': [{ shop: 'amazon', rating: 4.2, count: 256 }],
};

export type ListingRating = { shop: Shop; rating: number; count: number };

export const shopNames: Record<Shop, string> = {
  amazon: 'Amazon', flipkart: 'Flipkart', bigbasket: 'BigBasket', instamart: 'Instamart', blinkit: 'Blinkit', zepto: 'Zepto',
};

/** Each overall rating of the product, with a link to read all of its reviews there. */
/** the lowest rating, of a review or of a listing, that a product page shows */
const LOWEST = 4;

const scraped = picked.filter((r) => r.rating >= LOWEST);

/** A product's marketplace ratings of 4.0 or more, each with its listing's address. */
export const ratingsFor = (productId: string) =>
  (listingRatings[productId] ?? [])
    .filter((r) => r.rating >= LOWEST)
    .map((r) => ({ ...r, url: listingFor(productId, r.shop) }))
    .filter((r): r is ListingRating & { url: string } => r.url !== null);

const MOST = 7;
const LEAST = 6;

/** Deals out reviews one product at a time, so a page's borrowed reviews come from several packs. */
function interleave(pool: Review[], start: number) {
  const groups = [...new Set(pool.map((r) => r.product))].map((id) => pool.filter((r) => r.product === id));
  const turned = groups.slice(start % (groups.length || 1)).concat(groups.slice(0, start % (groups.length || 1)));
  const out: Review[] = [];
  for (let i = 0; turned.some((g) => g[i]); i++) turned.forEach((g) => g[i] && out.push(g[i]));
  return out;
}

/** Packs that hold another pack's rice, whose reviews they borrow first. */
const kin: Record<string, string[]> = {
  'raw-la-taste-basmati-rice-diwali-gift-pa': ['raw-la-taste-basmati-rice'],
};

const STAPLES = 'Kitchen staples';

/**
 * The reviews a product page shows: the pack's own first, then packs of the same rice, then other
 * packs in its category, up to seven; then, if that leaves fewer than six, other Aeroplane packs,
 * rice for rice and staples for staples first. Each page starts its borrowed reviews at a different
 * pack, so neighbouring pages do not all read alike.
 */
export function reviewsFor(product: Product) {
  const own = scraped.filter((r) => r.product === product.id).slice(0, MOST);
  const offset = products.findIndex((p) => p.id === product.id);
  const category = (id: string) => products.find((p) => p.id === id)?.category;
  const others = scraped.filter((r) => r.product !== product.id);
  const sibling = others.filter((r) => kin[product.id]?.includes(r.product));
  const rest = others.filter((r) => !sibling.includes(r));
  const near = interleave(rest.filter((r) => category(r.product) === product.category), offset);
  const elsewhere = rest.filter((r) => category(r.product) !== product.category);
  const alike = (r: Review) => (category(r.product) === STAPLES) === (product.category === STAPLES);
  const far = [...interleave(elsewhere.filter(alike), offset), ...interleave(elsewhere.filter((r) => !alike(r)), offset)];
  const shown = [...own, ...sibling, ...near].slice(0, Math.max(MOST, own.length));
  if (shown.length < LEAST) shown.push(...far.slice(0, LEAST - shown.length));
  return { reviews: shown, own: own.length };
}
