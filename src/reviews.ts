// Customer reviews of Aeroplane products, shown on every product page as reviews of the brand.
//
// Every review is real and quoted word for word from where it was posted; only spacing is tidied,
// and one long review is cut short with an ellipsis. Sources, read 12 December 2026:
// - Amazon.in listings (the reviews each listing shows), and older Amazon.in reviews of the same
//   products as collected by pricee.com, from the brand's earlier Amazon listings;
// - Flipkart review pages (Flipkart shows the first ten reviews of each listing).
// Only 4 and 5 star reviews are kept: the best 50 from Amazon and every usable one from Flipkart.
// Each page shows six of them, picked at random but the same on every visit, and each card names
// and links the pack it is about.
//
// Never add a review that was not written by a customer, and never change a review's words.
import type { Product } from './products';
import type { Shop } from './marketplace-links';

export type Review = {
  /** the product the review is about, which may not be the page it appears on */
  product: string;
  name: string;
  rating: number;
  title: string;
  text: string;
  source: 'Amazon' | 'Flipkart';
  /** the marketplace marked it a verified or certified purchase */
  verified: boolean;
};

/** the best Amazon reviews, best first */
const amazon: Review[] = [
  {"product": "brown-rice", "name": "Meenakshi", "rating": 5, "title": "my kids and I love this rice", "text": "Unlike other basmati brown rice in the market, we like the fact that after cooking the grains are separate and good to taste (though cant compare taste to white rice!!!!)", "source": "Amazon", "verified": false},
  {"product": "rozana-premium-basmati-rice", "name": "anju miglani", "rating": 5, "title": "Good Quality Rice", "text": "I used Aeroplane Rice and liked it very much. The rice is tasty, cooks well, and has good quality. I am satisfied with this product and would recommend it to others.", "source": "Amazon", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "Jai Prakash Sharma", "rating": 5, "title": "Very good rice", "text": "Great taste and very light and soft on cooking. I have been using it for 3 years regularly and got on Amazon this time. Great price and good delivery.", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Vini", "rating": 5, "title": "Long grain rice", "text": "Long grain rice, best at this price and best in taste too! This is our regular use rice and everyone at home loves the texture and flavor.", "source": "Amazon", "verified": false},
  {"product": "gold-basmati-rice", "name": "Ravi", "rating": 5, "title": "More than value for money", "text": "Very long grain, n very tasty rice.. i have tried many other brands n other rice of aeroplane brand also. This is best premium rice", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Vijay", "rating": 5, "title": "Best Product", "text": "Its nice in taste and even good for eat. really i am happy with this product.future will buy.........", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Amazon Customer", "rating": 5, "title": "Awesome Rice and texture must buy", "text": "Excellent quality of rice and the aroma , tastes Very good than unity basmati rice", "source": "Amazon", "verified": false},
  {"product": "la-taste-sela-basmati-rice", "name": "pinki", "rating": 5, "title": "Delicious", "text": "Long grain as mentioned .. delicious .. worth buying .. would surely repeat ...", "source": "Amazon", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "Aman", "rating": 5, "title": "Best rice in a reasonable price I Love to eat", "text": "Rich aroma taste,Best rice in a reasonable priceI Love to eat it", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Kaybee", "rating": 5, "title": "Best in Basmati", "text": "Very good in taste,We prepared Sindhi Tahiri , sweet riceEnjoyed", "source": "Amazon", "verified": false},
  {"product": "la-taste-golden-sela-basmati-rice", "name": "Amazon Customer", "rating": 5, "title": "Best rice!", "text": "One of the best rice for me.Serve as chicken or veg briyani.", "source": "Amazon", "verified": true},
  {"product": "gold-basmati-rice", "name": "Himika Muni", "rating": 5, "title": "Worth It", "text": "Very good quality rice .....it cooks out beautiful.Must buy.", "source": "Amazon", "verified": false},
  {"product": "gold-basmati-rice", "name": "Amazon Customer", "rating": 5, "title": "Very good", "text": "I like the rice. Aroma spread in the house when rice cooked", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Poonam Sharma", "rating": 5, "title": "Love this", "text": "I specially go out of my way to buy this particular Brand.", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Rustom Dara Mehta", "rating": 5, "title": "Good product", "text": "Like the quality of rice and is certainly value for money", "source": "Amazon", "verified": false},
  {"product": "1121-everyday-basmati-rice", "name": "Amazon Customer", "rating": 5, "title": "Good product.", "text": "Good at reasonable price. Received in perfect packing", "source": "Amazon", "verified": false},
  {"product": "la-taste-golden-sela-basmati-rice", "name": "NANDITA", "rating": 5, "title": "Good quality rice .", "text": "Long grained sela basmati . Aeroplane brand is good", "source": "Amazon", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "SARATH BABU SANAPALA", "rating": 5, "title": "Excellent product", "text": "Nice product, for biryani this is excellent rice...", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Shuchita", "rating": 5, "title": "Long grain s", "text": "A beautiful long grain rice. Value for money.", "source": "Amazon", "verified": false},
  {"product": "sugar", "name": "Vasudev", "rating": 5, "title": "Premium quality", "text": "Very premium quality and value for money", "source": "Amazon", "verified": true},
  {"product": "la-taste-sela-basmati-rice", "name": "Sumita Chakrabarty", "rating": 5, "title": "Very Good product", "text": "Very good quality, perfect sella rice .", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Anupam Dhar", "rating": 5, "title": "Search for Basmati ends.", "text": "One of the finest basmati rice.", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Ratnesh", "rating": 5, "title": "long and tasty", "text": "value for money, my favourite", "source": "Amazon", "verified": false},
  {"product": "gold-basmati-rice", "name": "Shyamlie Baweja", "rating": 5, "title": "Best quality at this price", "text": "Aroma and flavour both r good", "source": "Amazon", "verified": false},
  {"product": "la-taste-golden-sela-basmati-rice", "name": "Monica", "rating": 5, "title": "Amazing quality longest rice", "text": "Rice is super tall and tasty", "source": "Amazon", "verified": true},
  {"product": "1121-everyday-basmati-rice", "name": "Abdul Hafeez", "rating": 5, "title": "Best basmati rice", "text": "Best rice 🍚 Long grains", "source": "Amazon", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "Rishabh Patel", "rating": 5, "title": "Quality is excellent", "text": "Best product! Must try.", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Swarnima Singh", "rating": 5, "title": "Long grain rice", "text": "Good to prepare biryani", "source": "Amazon", "verified": false},
  {"product": "gold-basmati-rice", "name": "Valkyrie", "rating": 5, "title": "Yummy", "text": "Long grain n clean rice", "source": "Amazon", "verified": false},
  {"product": "raw-la-taste-basmati-rice", "name": "RAM SINGH MEENA", "rating": 5, "title": "Five Stars", "text": "Excellent and amazing", "source": "Amazon", "verified": false},
  {"product": "gold-basmati-rice", "name": "Mukesh J.", "rating": 5, "title": "Very good product", "text": "This is very testy", "source": "Amazon", "verified": false},
  {"product": "1121-everyday-basmati-rice", "name": "Chayan B.", "rating": 5, "title": "Very good quality", "text": "Very good product", "source": "Amazon", "verified": true},
  {"product": "rozana-premium-basmati-rice", "name": "Suraj", "rating": 5, "title": "Awesome quality", "text": "Wonderful awesome", "source": "Amazon", "verified": true},
  {"product": "sugar", "name": "CHATURBHUJ KUMAR", "rating": 5, "title": "Sugar", "text": "Product is good 👍", "source": "Amazon", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "R Aggarwal", "rating": 5, "title": "Basmati flavour", "text": "Value for money", "source": "Amazon", "verified": false},
  {"product": "rozana-premium-basmati-rice", "name": "Raju banerjee", "rating": 5, "title": "Baramati rice", "text": "Very good rice", "source": "Amazon", "verified": true},
  {"product": "gold-basmati-rice", "name": "Hybin Alexander", "rating": 5, "title": "Top quality rice", "text": "Super quality", "source": "Amazon", "verified": false},
  {"product": "1121-extra-long-grain-rice", "name": "Manju Sharma", "rating": 5, "title": "Five Stars", "text": "superb rice", "source": "Amazon", "verified": false},
  {"product": "sugar", "name": "S. Fernandes", "rating": 4, "title": "Good Value Product", "text": "Good Price for Sulphur free product. Grain size is slightly bigger. Satisfied.", "source": "Amazon", "verified": true},
  {"product": "atta", "name": "Geo", "rating": 4, "title": "Good", "text": "Good Quality Item. Value for money. Expiry time is also good", "source": "Amazon", "verified": true},
  {"product": "rozana-premium-basmati-rice", "name": "Amazon Customer", "rating": 4, "title": "Good basmati go for it.", "text": "Good for regular use, it can also be good for biryani.", "source": "Amazon", "verified": true},
  {"product": "1121-daily-basmati-rice", "name": "K. Datta", "rating": 4, "title": "Happy with my purchase", "text": "Quality of rice is really good at this price", "source": "Amazon", "verified": true},
  {"product": "la-taste-sela-basmati-rice", "name": "M K Singh", "rating": 4, "title": "Great product", "text": "Good n tasty rice .very neatly packed.", "source": "Amazon", "verified": false},
  {"product": "1121-everyday-basmati-rice", "name": "Avani kant choudhary", "rating": 4, "title": "Good quality with great price", "text": "good quality and long grain", "source": "Amazon", "verified": true},
  {"product": "1121-everyday-basmati-rice", "name": "N.Ramanikumar", "rating": 4, "title": "Quality product at competitive price", "text": "Very good offer.", "source": "Amazon", "verified": true},
  {"product": "gold-basmati-rice", "name": "Sanjukta", "rating": 4, "title": "Value of money", "text": "Good product", "source": "Amazon", "verified": false},
  {"product": "1121-everyday-basmati-rice", "name": "Sana Hajare", "rating": 5, "title": "Good Quality Everyday Basmati Rice", "text": "Really happy with this rice for everyday cooking. The grains cook nicely and have a pleasant aroma and good texture. It works well for regular meals like dal-rice, pulao and other rice dishes. I also like that it doesn’t feel overly heavy or sticky when cooked properly. Overall, a good everyday basmati option at a reasonable price.", "source": "Amazon", "verified": true},
  {"product": "sugar", "name": "Gourav Sharma", "rating": 5, "title": "A Healthier Sweetener", "text": "Aeroplane Sulphurless Sugar is a high-quality product that offers a healthier alternative to regular sugar. This 5 Kg pack of white crystal sugar is a great choice for those who are health-conscious and prefer a rich taste. …", "source": "Amazon", "verified": true},
  {"product": "sugar", "name": "Kalpana Yadav", "rating": 5, "title": "Sweetness", "text": "Sugars these days are almost devoid of sweetness... U can say less sweet so more sugar is required in dishes to make them sweet... But i find it actually sweet and requires less quantity to make any sweet dish.", "source": "Amazon", "verified": true},
  {"product": "brown-rice", "name": "Sejal Khanna", "rating": 5, "title": "Good!", "text": "The only brown rice my family loves, doesnt take ages to cook, tastes great.", "source": "Amazon", "verified": true},
];

/** every Flipkart review of 4 or 5 stars that names a pack this site sells */
const flipkart: Review[] = [
  {"product": "1121-extra-long-grain-rice", "name": "Mohammed Ibrahim Farooqui", "rating": 5, "title": "Super!", "text": "Thank you Flipkart, long grain rice, satisfied with the product.", "source": "Flipkart", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "Harsh Surana", "rating": 5, "title": "Awesome", "text": "Basmati rice was nice and packaging is very good 😍 👌", "source": "Flipkart", "verified": true},
  {"product": "raw-la-taste-basmati-rice", "name": "Ibrahim zeeshan", "rating": 5, "title": "Fabulous!", "text": "Best quality long gain basmati rice", "source": "Flipkart", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "waseem Ahmad", "rating": 5, "title": "Great product", "text": "Quality very good thanks filipcart", "source": "Flipkart", "verified": true},
  {"product": "gold-basmati-rice", "name": "Hari Singh", "rating": 5, "title": "Must buy!", "text": "Very nice product", "source": "Flipkart", "verified": true},
  {"product": "raw-la-taste-basmati-rice", "name": "Chiranjib Roy Chowdhury", "rating": 5, "title": "Brilliant", "text": "Nice product", "source": "Flipkart", "verified": true},
  {"product": "raw-la-taste-basmati-rice", "name": "Flipkart Customer", "rating": 5, "title": "Mind-blowing purchase", "text": "product good", "source": "Flipkart", "verified": true},
  {"product": "1121-extra-long-grain-rice", "name": "Flipkart Customer", "rating": 5, "title": "Fabulous!", "text": "Nice rice", "source": "Flipkart", "verified": true},
  {"product": "gold-basmati-rice", "name": "Flipkart Customer", "rating": 5, "title": "Mind-blowing purchase", "text": "best rice", "source": "Flipkart", "verified": true},
  {"product": "la-taste-golden-sela-basmati-rice", "name": "Mohammad Mashood", "rating": 5, "title": "Terrific purchase", "text": "Nic", "source": "Flipkart", "verified": true},
  {"product": "raw-la-taste-basmati-rice", "name": "Atika Siddiqui", "rating": 4, "title": "Really Nice", "text": "very light and long rice!", "source": "Flipkart", "verified": true},
  {"product": "gold-basmati-rice", "name": "Flipkart Customer", "rating": 4, "title": "Value-for-money", "text": "Ver good .", "source": "Flipkart", "verified": true},
];

/**
 * Buyers who gave Aeroplane 4 or 5 stars across its Amazon.in and Flipkart listings, counted on
 * 12 December 2026: Flipkart about 654 (its exact star counts) and Amazon about 567 (its star
 * percentages times each listing's ratings), about 1,221 of 1,805 ratings. Shown rounded down.
 * Recount before raising it.
 */
export const highRatings = { shown: '1,200+', shops: ['amazon', 'flipkart'] as const };

export const shopNames: Record<Shop, string> = {
  amazon: 'Amazon', flipkart: 'Flipkart', bigbasket: 'BigBasket', instamart: 'Instamart', blinkit: 'Blinkit', zepto: 'Zepto',
};

/** the lowest star rating a page shows */
const LOWEST = 4;
const FROM_AMAZON = 4;
const FROM_FLIPKART = 2;

/** A small seeded random number generator (mulberry32), so a page shows the same reviews every time. */
function random(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(list: T[], next: () => number) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Six reviews for a product page, four from Amazon and two from Flipkart, picked at random per page. */
export function reviewsFor(product: Product): Review[] {
  const next = random(product.id);
  const good = (r: Review) => r.rating >= LOWEST;
  const picked = [
    ...shuffle(amazon.filter(good), next).slice(0, FROM_AMAZON),
    ...shuffle(flipkart.filter(good), next).slice(0, FROM_FLIPKART),
  ];
  return shuffle(picked, next);
}
