/* --------------------------------------------------------------------------
   One Bite — content layer.
   Real facts come from the current site (onebite.co.in): phone, e-mails,
   400+ outlets, 125+ varieties, 12-15 month break-even, burgers from ₹31,
   pizzas from ₹61, press coverage and YouTube videos.
   Everything marked "placeholder" is demo copy to be replaced by the brand.
--------------------------------------------------------------------------- */

export const BRAND = {
  phone: "8960571056",
  phoneDisplay: "+91 89605 71056",
  tel: "tel:08960571056",
  whatsapp: "https://api.whatsapp.com/send?phone=918960571056",
  salesMail: "sales@onebite.co.in",
  infoMail: "info@onebite.co.in",
  address: "Okhla Phase-1, New Delhi, India",
  hours: "Mon – Sat · 10 AM – 6 PM",
  instagram: "https://www.instagram.com/onebitefranchise",
  facebook: "https://www.facebook.com/onebitefranchise",
  youtube: "https://www.youtube.com/@onebitefranchise",
};

/** Pexels photo helper (stock photography used as placeholder food photography). */
export const px = (id: number, w = 800, h = 600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}&dpr=1`;

export const yt = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/* ------------------------------------------------------------------ menu */
export type CatId =
  | "burger" | "pizza" | "sandwich" | "wraps" | "potato"
  | "chicken" | "salad" | "waffle" | "beverage" | "dessert";

export const CATS: { id: CatId; name: string; emoji: string; img: number; blurb: string }[] = [
  { id: "burger", name: "Burger", emoji: "🍔", img: 6896381, blurb: "Stacked fresh, from ₹31" },
  { id: "pizza", name: "Pizza", emoji: "🍕", img: 365459, blurb: "Cheesy & hot, from ₹61" },
  { id: "sandwich", name: "Sandwich", emoji: "🥪", img: 16845663, blurb: "Grilled comfort" },
  { id: "wraps", name: "Wraps", emoji: "🌯", img: 10027451, blurb: "Rolled with crunch" },
  { id: "potato", name: "Potato Tornado", emoji: "🍟", img: 39799185, blurb: "Twisted & seasoned" },
  { id: "chicken", name: "Chicken", emoji: "🍗", img: 33254639, blurb: "Crispy, juicy, spicy" },
  { id: "salad", name: "Salad", emoji: "🥗", img: 33323285, blurb: "Fresh & light" },
  { id: "waffle", name: "Waffle", emoji: "🧇", img: 9501440, blurb: "Warm & loaded" },
  { id: "beverage", name: "Beverage", emoji: "🥤", img: 34541593, blurb: "Shakes, coffee, coolers" },
  { id: "dessert", name: "Dessert", emoji: "🍰", img: 27359379, blurb: "Sweet endings" },
];

export interface Dish { id: string; name: string; cat: CatId; veg: boolean; price: number; desc: string; hot?: boolean; img: number }

/** Alternate stock photos per category so the menu grid has visual variety. */
const ALT: Record<CatId, number[]> = {
  burger: [6896381, 38660122, 30500752, 19247575],
  pizza: [365459, 31587838, 31587831, 31587837],
  sandwich: [16845663, 15662232, 40441629],
  wraps: [10027451, 38108419, 12464909],
  potato: [39799185, 115740, 8848610],
  chicken: [33037756, 33254639, 14686447],
  salad: [842545, 33323285],
  waffle: [5848187, 9501440, 4377110],
  beverage: [34541593, 17558645, 14662100],
  dessert: [27359379, 7491900, 33674420],
};

type Row = [string, "v" | "n", number, string, boolean?];
const rows: Record<CatId, Row[]> = {
  burger: [
    ["Aloo Tikki Burger", "v", 31, "Crisp potato patty, onion and tangy mayo.", true],
    ["Veg Cheese Burger", "v", 49, "Veg patty with a molten cheese slice."],
    ["Paneer Tandoori Burger", "v", 79, "Tandoori paneer, mint mayo, crunchy lettuce."],
    ["Crispy Veg Double Decker", "v", 89, "Two patties, double the crunch."],
    ["Chicken Zinger Burger", "n", 89, "Crunchy fried chicken with spicy zinger sauce.", true],
    ["Chicken Cheese Burger", "n", 99, "Juicy chicken patty with melted cheddar."],
    ["Double Patty Mega Burger", "n", 139, "Two patties, cheese, lettuce — the big one."],
  ],
  pizza: [
    ["Margherita", "v", 61, "Classic tomato sauce and stretchy mozzarella.", true],
    ["Onion Capsicum", "v", 79, "Sweet onion and crisp capsicum on cheese."],
    ["Farmhouse Veg", "v", 109, "Mushroom, corn, olives and capsicum."],
    ["Paneer Makhani Pizza", "v", 129, "Makhani sauce, paneer cubes, onion."],
    ["Cheesy Loaf", "v", 99, "Garlic loaf baked under a blanket of cheese.", true],
    ["Chicken Tikka Pizza", "n", 139, "Smoky tikka chicken with onion and cheese."],
    ["Pepperoni Feast", "n", 159, "Loaded pepperoni with extra mozzarella."],
  ],
  sandwich: [
    ["Veg Grilled Sandwich", "v", 49, "Toasted with garden veggies and green chutney."],
    ["Cheese Corn Sandwich", "v", 69, "Sweet corn and gooey cheese."],
    ["Paneer Tikka Sandwich", "v", 79, "Spiced paneer, onions, mint spread."],
    ["Club Sandwich", "v", 89, "Triple-layered with veggies and cheese.", true],
    ["Chicken Mayo Sandwich", "n", 89, "Shredded chicken in creamy mayo."],
    ["Chicken Tikka Sandwich", "n", 99, "Grilled tikka chicken, crunchy salad."],
  ],
  wraps: [
    ["Veg Kathi Wrap", "v", 59, "Spiced veg filling in a flaky roll."],
    ["Paneer Tikka Wrap", "v", 89, "Tandoori paneer, onion, mint mayo.", true],
    ["Crunchy Falafel Wrap", "v", 89, "Falafel, hummus and fresh salad."],
    ["Chicken Tikka Wrap", "n", 99, "Smoky chicken, onion, green sauce."],
    ["Peri Peri Chicken Wrap", "n", 109, "Fiery peri-peri chicken and slaw."],
    ["Egg Roll", "n", 59, "Egg-wrapped paratha roll with veggies."],
  ],
  potato: [
    ["Classic Salted Tornado", "v", 49, "A whole potato, spiralled and fried."],
    ["Peri Peri Tornado", "v", 59, "Dusted with fiery peri-peri masala.", true],
    ["Cheese Dust Tornado", "v", 69, "Showered with cheesy seasoning."],
    ["Tandoori Tornado", "v", 69, "Tandoori spice, mint dip."],
    ["Loaded Cheese Tornado", "v", 89, "Cheese sauce, jalapeño, oregano."],
  ],
  chicken: [
    ["Chicken Nuggets (6 pc)", "n", 79, "Golden bites with a dip of your choice."],
    ["Crispy Chicken Strips", "n", 99, "Crunchy strips, smoky mayo.", true],
    ["Popcorn Chicken", "n", 99, "Bite-size, big on flavour."],
    ["Hot Wings (6 pc)", "n", 119, "Tossed in hot and tangy glaze."],
    ["Chicken Lollipop", "n", 129, "Juicy drumettes, crisp coating."],
  ],
  salad: [
    ["Garden Fresh Salad", "v", 69, "Crisp seasonal veggies, lemon dressing."],
    ["Corn & Beans Salad", "v", 79, "Protein-rich and zesty."],
    ["Paneer Tikka Salad", "v", 99, "Grilled paneer over fresh greens."],
    ["Chicken Caesar Salad", "n", 109, "Grilled chicken, croutons, Caesar dressing."],
  ],
  waffle: [
    ["Classic Sugar Waffle", "v", 59, "Crisp outside, fluffy inside."],
    ["Chocolate Overload Waffle", "v", 89, "Drenched in dark chocolate sauce.", true],
    ["Nutella Banana Waffle", "v", 99, "Hazelnut spread and fresh banana."],
    ["Red Velvet Waffle", "v", 99, "Cream cheese drizzle, red velvet crumble."],
    ["Choco Chip Ice-cream Waffle", "v", 119, "Warm waffle, cold ice-cream."],
  ],
  beverage: [
    ["Fresh Lime Soda", "v", 39, "Sweet, salted or masala."],
    ["Iced Peach Tea", "v", 49, "Chilled and refreshing."],
    ["Cold Coffee", "v", 59, "Thick, frothy, just sweet enough.", true],
    ["Virgin Mojito", "v", 59, "Mint, lime and sparkle."],
    ["Oreo Shake", "v", 79, "Cookies, ice-cream, whipped cream."],
    ["KitKat Shake", "v", 89, "Chocolate crunch in a glass."],
  ],
  dessert: [
    ["Choco Mousse Cup", "v", 59, "Silky chocolate in a cup."],
    ["Choco Lava Cake", "v", 69, "Molten centre, warm and gooey.", true],
    ["Sizzling Sundae", "v", 79, "Ice-cream, sauce and nuts."],
    ["Brownie with Ice-cream", "v", 99, "Warm brownie, vanilla scoop."],
    ["Death by Chocolate", "v", 99, "Layers of cake, mousse and ganache."],
  ],
};

export const DISHES: Dish[] = (Object.keys(rows) as CatId[]).flatMap((cat) =>
  rows[cat].map(([name, v, price, desc, hot], i) => ({
    id: `${cat}-${i}`, name, cat, veg: v === "v", price, desc, hot: !!hot, img: ALT[cat][i % ALT[cat].length],
  })),
);

/* --------------------------------------------------------------- services */
export const SERVICES = [
  { icon: "🍔", title: "Burgers & Wraps", text: "Stacked fresh with veg and non-veg choices — burgers start at just ₹31.", img: 30500752, to: "/menu?cat=burger" },
  { icon: "🍕", title: "Pizzas & Cheesy Loaf", text: "Cheesy, hot and made to order. Pizzas from ₹61.", img: 31587838, to: "/menu?cat=pizza" },
  { icon: "🥪", title: "Sandwiches & Pasta", text: "Grilled, toasted and loaded — comfort food for every craving.", img: 15662232, to: "/menu?cat=sandwich" },
  { icon: "🍟", title: "Sides & Snacks", text: "Potato tornado, nuggets, wings and more to share.", img: 8848610, to: "/menu?cat=potato" },
  { icon: "🥤", title: "Drinks & Desserts", text: "Cold coffee, thick shakes, waffles and sweet endings.", img: 14662100, to: "/menu?cat=beverage" },
  { icon: "🤝", title: "Franchise Support", text: "Surveys, setup, two months of trained-staff support and launch help.", img: 7180918, to: "/franchise-model" },
];

/* --------------------------------------------------------------- benefits */
export const BENEFITS = [
  { icon: "💰", title: "Very economic investment", text: "Very economic investment with good returns — a pocket-friendly entry into branded fast food." },
  { icon: "🧑‍🍳", title: "Trained staff support", text: "Trained staff support for a complete two months, and more after opening depending on requirement." },
  { icon: "🍽️", title: "125+ varieties", text: "More than 125 tempting and delicious varieties on the menu, with veg and non-veg choices." },
  { icon: "📈", title: "12–15 month break-even", text: "Break-even time is 12 to 15 months as the investment is lower (indicative, not a guarantee)." },
  { icon: "📍", title: "Property surveys", text: "Our surveyors visit the properties you shortlist and tell you which best fits the brand." },
  { icon: "🏷️", title: "Pocket-friendly menu", text: "Burgers starting at ₹31 and pizzas starting at ₹61 to lure customers in, every day." },
];

/* ------------------------------------------------------------- how we work */
export const STEPS = [
  { t: "Enquiry", d: "Share your name, city and budget on the enquiry form or WhatsApp." },
  { t: "Discovery call", d: "The franchise team calls you to understand your goals and fit." },
  { t: "Franchise pack", d: "Receive the cost breakup, terms and projected timelines in writing." },
  { t: "Shortlist sites", d: "You shortlist properties in your preferred neighbourhoods." },
  { t: "Site survey", d: "Our surveyors visit each site and recommend the best for the brand." },
  { t: "Agreement", d: "Sign the franchise agreement once every number is clear." },
  { t: "Fit-out & setup", d: "Interiors, equipment, signage and licences guided by our team." },
  { t: "Training", d: "Two months of trained-staff support covering menu, hygiene and service." },
  { t: "Launch & growth", d: "Grand opening, marketing support and ongoing outlet reviews." },
];

/* -------------------------------------------------------------------- faq */
export const FAQS = [
  { q: "What is the investment?", a: "Investment depends on your city, site and format. Enquiry budget bands are ₹8–9 lakh, ₹10–12 lakh and ₹13–15 lakh. Current figures are listed on the Franchise Model page and confirmed in writing before you sign (placeholder figures — to be confirmed by the brand)." },
  { q: "Is there a royalty?", a: "One Bite has been publicised as a zero-royalty franchise. The exact royalty terms are set out in the franchise pack and signed agreement, and are stated once, clearly and dated." },
  { q: "Do I need restaurant experience?", a: "No. Training covers menu preparation, hygiene, service and daily routines. Trained staff support runs for two months, and longer if the outlet needs it." },
  { q: "How long to break even?", a: "The indicative break-even time is 12 to 15 months because the investment is lower. It is an estimate, not a guarantee — results depend on sales, expenses and location." },
  { q: "Do you help me find a site?", a: "Yes. You shortlist properties and our surveyors visit them, then advise which one best matches the brand's requirements." },
  { q: "How long does it take to open?", a: "The fit-out timeline starts from site handover and is shared in your franchise pack (placeholder: typically 45–60 days)." },
  { q: "Are returns guaranteed?", a: "No. Returns depend on sales, expenses, execution and market conditions. We share realistic scenarios so you can decide with full information." },
  { q: "How do I apply?", a: "Send an enquiry from the Franchise Enquiry page, call 8960571056 or message the team on WhatsApp. We call you back." },
];

/* ------------------------------------------------------------- presence */
export const STATES = [
  "Delhi NCR", "Uttar Pradesh", "Uttarakhand", "Punjab", "Rajasthan", "Madhya Pradesh", "Chhattisgarh",
  "Gujarat", "Maharashtra", "Karnataka", "Telangana", "Andhra Pradesh", "Odisha", "West Bengal",
  "Bihar", "Jharkhand", "Assam", "Arunachal Pradesh",
];

/* ---------------------------------------------------------- press / news */
export interface Press { id: string; outlet: string; title: string; date: string; url: string; tag: "Press" }
export const PRESS: Press[] = [
  { id: "ani", outlet: "ANI", title: "Join the celebration: special deals at 300 nationwide outlets — One Bite closer to your dreams", date: "30 May 2024", url: "https://www.aninews.in/news/business/join-the-celebration-special-deals-at-300-nationwide-outlets-one-bite-closer-to-your-dreams20240530151633/", tag: "Press" },
  { id: "dna", outlet: "DNA India", title: "Why One Bite stands as the smartest zero-royalty food franchise in India under 10 lakhs", date: "Insight report", url: "https://www.dnaindia.com/insights/report-why-one-bite-stands-as-the-smartest-zero-royalty-food-franchise-in-india-under-10-lakhs-3172384", tag: "Press" },
  { id: "india", outlet: "India.com", title: "One Bite franchise now at an unbeatable ₹6.99 lakhs only — zero royalty forever, grab it this Ram Navami", date: "Ram Navami offer", url: "https://www.india.com/money/one-bite-franchise-now-at-an-unbeatable-%E2%82%B96-99-lakhs-only-zero-royalty-forever-grab-it-this-ramnavami-8358714/", tag: "Press" },
  { id: "zee", outlet: "Zee News", title: "One Bite Holi special: exciting offers from one of India's top fast-food franchise chains", date: "Holi special", url: "https://zeenews.india.com/brand-desk/one-bite-holi-special-exciting-offers-from-one-of-india-s-top-fast-food-franchise-chain-2871784.html", tag: "Press" },
  { id: "bs", outlet: "Business Standard", title: "Special deals at 300 nationwide outlets — One Bite closer to your dreams", date: "30 May 2024", url: "https://www.business-standard.com/content/press-releases-ani/join-the-celebration-special-deals-at-300-nationwide-outlets-one-bite-closer-to-your-dreams-124053001168_1.html", tag: "Press" },
  { id: "print", outlet: "ThePrint", title: "Join the celebration — special deals at 300 nationwide outlets", date: "ANI press release", url: "https://theprint.in/ani-press-releases/join-the-celebration-special-deals-at-300-nationwide-outlets-one-bite-closer-to-your-dreams/2108374/", tag: "Press" },
];

export const MEDIA_LOGOS: { name: string; url: string }[] = [
  { name: "ANI", url: PRESS[0].url },
  { name: "PTI", url: "https://www.ptinews.com/story/business/join-the-celebration-special-deals-at-300-nationwide-outlets---one-bite-closer-to-your-dreams/1542566" },
  { name: "Business Standard", url: PRESS[4].url },
  { name: "DNA", url: PRESS[1].url },
  { name: "India.com", url: PRESS[2].url },
  { name: "ThePrint", url: PRESS[5].url },
  { name: "Zee News", url: PRESS[3].url },
  { name: "Zee Business", url: "https://www.zeebiz.com/agencies/join-the-celebration-special-deals-at-300-nationwide-outlets-one-bite-closer-to-your-dreams-293117" },
];

export const BLOGS = [
  { id: "b1", title: "How to pick the perfect location for a fast-food outlet", cat: "Franchise", read: "5 min", img: 29179403, body: ["Footfall is only half of the story. A great One Bite location balances visibility, accessibility and rent that still works at realistic sales.", "Look at college clusters, offices, markets and transit points. Check the street at lunch, evening and late night, and count how many people actually stop.", "Our surveyors visit each shortlisted site and share an honest recommendation — placeholder article body, to be replaced with brand content."] },
  { id: "b2", title: "Veg & non-veg: designing a menu everyone at the table can enjoy", cat: "Menu", read: "4 min", img: 38660122, body: ["A menu that works for the whole group makes a bigger ticket size and a busier counter.", "Every One Bite category has veg and non-veg options, so friends and families never have to split up to eat.", "Placeholder article body — to be replaced with brand content."] },
  { id: "b3", title: "Break-even explained: what 12–15 months really means", cat: "Business", read: "6 min", img: 7414041, body: ["Break-even is the point where your cumulative profit equals your total investment. With a lower entry cost, that point arrives sooner.", "It is an indicative range, not a promise — sales, rent, staff cost and food cost all move it.", "Placeholder article body — to be replaced with brand content."] },
  { id: "b4", title: "Behind the bun: how every outlet keeps the same taste", cat: "Operations", read: "4 min", img: 4253300, body: ["Fixed recipes, portion sizes and SOPs mean a burger in Lucknow tastes like a burger in Pune.", "Training covers prep, hygiene and service so your team is ready on day one.", "Placeholder article body — to be replaced with brand content."] },
  { id: "b5", title: "Potato Tornado: the snack that stopped the scroll", cat: "Product", read: "3 min", img: 39799185, body: ["Visual food sells itself. The potato tornado is theatrical, affordable and perfect for sharing on Instagram.", "Placeholder article body — to be replaced with brand content."] },
  { id: "b6", title: "WhatsApp-first ordering: turning chats into orders", cat: "Growth", read: "5 min", img: 36727251, body: ["Customers already live on WhatsApp. One tap to order or enquire removes friction and builds repeat business.", "Placeholder article body — to be replaced with brand content."] },
];

/* ---------------------------------------------------------------- videos */
export const VIDEOS = {
  shorts: ["6_JF3GJodas", "JZ41lOOZus8", "ir7tF87XrbM", "qA8ClHfsEjs", "uxctrvHVxGc"],
  testimonials: [
    { id: "0lHyDqe4uAA", name: "Gurpreet Patial", place: "Franchise partner · Punjab" },
    { id: "2FiqUXjwYiE", name: "Franchise partner", place: "East India · placeholder" },
    { id: "9StQ4TYoKRo", name: "Franchise partner", place: "Bhopal, Madhya Pradesh" },
  ],
  news: ["J3C47KnbEZw", "XaLVoCPwSGs", "_anspoGrgLU", "eg-HbhieDAc", "kUCEk0WN9U4", "kax7dY_ogQs", "lk3qBIk7AD8", "oblL9p6lWPs", "pRaPejWiZjk", "pRj8rkLluRc", "sGvoMeEQEU4", "sTq0GAybXkU"],
};

export const INFLUENCERS = [
  { name: "Foodie Aarav", handle: "@foodie.aarav", niche: "Street-food explorer", reach: "820K", emoji: "🍔" },
  { name: "Simran Eats", handle: "@simran.eats", niche: "Delhi food vlogs", reach: "540K", emoji: "🍕" },
  { name: "The Bite Brothers", handle: "@thebitebros", niche: "Burger challenges", reach: "1.2M", emoji: "🍟" },
  { name: "Neha's Plate", handle: "@nehasplate", niche: "Quick-bite reviews", reach: "310K", emoji: "🌯" },
];

/* --------------------------------------------------------------- gallery */
export type GCat = "Food" | "Outlets" | "Team" | "Moments";
export const GALLERY: { id: number; cat: GCat; title: string; h: number }[] = [
  { id: 6896381, cat: "Food", title: "Double beef-style cheese burger", h: 900 },
  { id: 31587838, cat: "Food", title: "Pepperoni with a cheese pull", h: 640 },
  { id: 19069613, cat: "Outlets", title: "Warm, welcoming counters", h: 860 },
  { id: 36727251, cat: "Moments", title: "Night-time bite with friends", h: 700 },
  { id: 8848610, cat: "Food", title: "Crispy golden fries", h: 600 },
  { id: 4253300, cat: "Team", title: "Chefs in the open kitchen", h: 640 },
  { id: 33254639, cat: "Food", title: "Crispy fried chicken", h: 860 },
  { id: 7708648, cat: "Outlets", title: "Fresh counter display", h: 620 },
  { id: 34541593, cat: "Food", title: "Thick chocolate shake", h: 900 },
  { id: 7180918, cat: "Team", title: "Franchise partnership signed", h: 600 },
  { id: 5920666, cat: "Moments", title: "Street-side burger break", h: 640 },
  { id: 365459, cat: "Food", title: "Hot pizza, melting cheese", h: 640 },
  { id: 29179403, cat: "Outlets", title: "Pick-up counter, busy hour", h: 860 },
  { id: 9501440, cat: "Food", title: "Chocolate waffle with strawberry", h: 700 },
  { id: 13971183, cat: "Team", title: "The kitchen in full flow", h: 620 },
  { id: 38108419, cat: "Food", title: "Spicy chicken burrito", h: 880 },
  { id: 5920670, cat: "Moments", title: "Sharing is caring", h: 600 },
  { id: 19069609, cat: "Outlets", title: "Bright dine-in interior", h: 700 },
  { id: 16845663, cat: "Food", title: "Grilled club sandwich", h: 640 },
  { id: 27359379, cat: "Food", title: "Brownie, ice-cream & chocolate", h: 900 },
  { id: 9951885, cat: "Team", title: "Partners shaking on it", h: 600 },
  { id: 33323285, cat: "Food", title: "Fresh garden salad", h: 640 },
  { id: 31452625, cat: "Team", title: "Prep time", h: 700 },
  { id: 4377110, cat: "Moments", title: "Waffles on the go", h: 880 },
];

/* ------------------------------------------------------------ launching */
export const LAUNCHES = [
  { city: "Jaipur", state: "Rajasthan", days: 9, progress: 92, format: "Dine-in", emoji: "🏰" },
  { city: "Indore", state: "Madhya Pradesh", days: 16, progress: 78, format: "Takeaway", emoji: "🥨" },
  { city: "Bhubaneswar", state: "Odisha", days: 23, progress: 64, format: "Dine-in", emoji: "🛕" },
  { city: "Surat", state: "Gujarat", days: 31, progress: 51, format: "Takeaway", emoji: "🧵" },
  { city: "Patna", state: "Bihar", days: 38, progress: 40, format: "Dine-in", emoji: "🌉" },
  { city: "Coimbatore", state: "Tamil Nadu", days: 52, progress: 22, format: "Takeaway", emoji: "🌴" },
];

export const TEASERS = [
  { name: "Mystery Burger #01", hint: "Smoky. Spicy. Stacked three high.", emoji: "🍔", days: 9 },
  { name: "Mystery Pizza #02", hint: "Cheese on cheese on… more cheese.", emoji: "🍕", days: 16 },
  { name: "Mystery Shake #03", hint: "Cold, thick and dangerously chocolatey.", emoji: "🥤", days: 23 },
];
