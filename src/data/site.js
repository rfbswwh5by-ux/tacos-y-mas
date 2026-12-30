export const IMG = {
  hero: "/media/hero.jpg",
  quesabirria: "/media/quesabirria.jpg",
  fajitas: "/media/fajitas.jpg",
  asadaFries: "/media/asadaFries.jpg",
  camarones: "/media/camarones.jpg",
  volcano: "/media/volcano.jpg",
  chilaquiles: "/media/chilaquiles.jpg",
  huevos: "/media/huevos.jpg",
  breakfastBurrito: "/media/breakfastBurrito.jpg",
  truck: "/media/truck.jpg",
  story: "/media/story.jpg",
  tacoPlatter: "/media/tacoPlatter.jpg",
  torta: "/media/torta.jpg",
  aguas: "/media/aguas.jpg",
  shrimpCocktail: "/media/shrimpCocktail.jpg",
  churros: "/media/churros.jpg",
  interior: "/media/interior.jpg",
};

export const SITE = {
  name: "Tacos Y Mas",
  tagline: "Family-owned Mexican street food",
  phone: "(573) 239-8108",
  phoneHref: "tel:+15732398108",
  addressLine1: "12-A Business Loop 70 E",
  addressCity: "Columbia, MO 65203",
  address: "12-A Business Loop 70 E, Columbia, MO 65203",
  landmark: "Across from Bob McCosh Chevrolet, near Business 70 and Indiana Ave",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=12-A+Business+Loop+70+E%2C+Columbia%2C+MO+65203",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=12-A%20Business%20Loop%2070%20E%2C%20Columbia%2C%20MO%2065203&z=15&output=embed",
  opened: "September 2026",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/search/top?q=Tacos%20Y%20Mas%20Columbia%20MO" },
    { label: "Instagram", href: "https://www.instagram.com/explore/search/keyword/?q=tacos%20y%20mas%20columbia%20mo" },
    { label: "Yelp", href: "https://www.yelp.com/search?find_desc=Tacos%20Y%20Mas&find_loc=Columbia%2C%20MO" },
  ],
};

export const TRUST = [
  { label: "Family Owned", detail: "One family, one kitchen" },
  { label: "Food Truck Roots", detail: "Started on the road" },
  { label: "Breakfast All Day", detail: "Served open to close" },
  { label: "Catering Available", detail: "Truck and drop-off" },
];

export const REVIEWS = [
  {
    quote:
      "Hands down the best birria in Columbia. Dipping those crispy tacos into the consomé is unforgettable.",
    author: "Maria G.",
    source: "Google Review",
  },
  {
    quote:
      "Followed their food truck all over town and the restaurant on Business Loop 70 is even better. Huge portions and friendly family.",
    author: "Devon T.",
    source: "Yelp Review",
  },
  {
    quote:
      "Chilaquiles and breakfast burritos served all day — we stop in every weekend.",
    author: "Hannah R.",
    source: "Google Review",
  },
];

export const SITE_DEFAULTS = {
  name: SITE.name,
  tagline: SITE.tagline,
  phone: SITE.phone,
  address_line1: SITE.addressLine1,
  address_city: SITE.addressCity,
  landmark: SITE.landmark,
  directions_url: SITE.directionsUrl,
  map_embed_url: SITE.mapEmbedUrl,
  opened: SITE.opened,
  facebook_url: SITE.socials[0].href,
  instagram_url: SITE.socials[1].href,
  yelp_url: SITE.socials[2].href,
  notification_email: "",
  logo_url: "",
  banner_active: false,
  banner_text: "",
  banner_link: "",
  hero_badge: "Family owned · Columbia, MO",
  hero_heading: "From Our Food Truck\nto Your Table",
  hero_body:
    "Family recipes made fresh every day on Business Loop 70. Tacos, birria, mariscos and breakfast served all day — and the truck still rolls for events and catering.",
  hero_image_url: IMG.hero,
  story_eyebrow: "Our story",
  story_heading: "Started on wheels. Built to stay.",
  story_body_1:
    "Tacos Y Mas began as a family-run food truck rolling through Columbia — cooking the recipes we grew up on, one order at a time. The lines grew, the regulars became friends, and in September 2026 we opened our dining room on Business Loop 70.",
  story_body_2:
    "The same hands press the masa, slow-simmer the birria and grill the carne asada. The truck still hits the road for weddings, block parties and corporate lunches — now you just always know where to find us.",
  story_image_url: IMG.story,
  catering_banner_heading: "Bring the truck to your next event",
  catering_banner_body:
    "Weddings, office lunches, graduation parties and neighborhood block parties across Mid-Missouri. Full food truck service or drop-off catering trays.",
  catering_banner_image_url: IMG.truck,
  about_heading: "One family, one kitchen, still rolling",
  about_intro:
    "What started as a family food truck serving Columbia neighborhoods now has a permanent home on Business Loop 70 — with the same recipes, the same warmth, and the truck still ready for your event.",
  about_story_1:
    "Every morning starts the same way: fresh salsas, slow-braised birria and barbacoa, seasoned carne asada, and breakfast cooked to order from open to close.",
  about_story_2:
    "Whether you grab a quick Taco Tuesday lunch at the counter, sit down with the whole family for sizzling fajitas and mariscos, or book the truck for a Saturday celebration, you get food made from scratch.",
  catering_heading: "Food truck & catering",
  catering_intro:
    "Book the Tacos Y Mas truck for your wedding, office lunch, festival or backyard party — or order drop-off taco trays delivered hot and ready to serve.",
  footer_blurb:
    "Family-owned Mexican street food on Business Loop 70. From our food truck to your table since September 2026.",
  trust_items: TRUST,
  reviews: REVIEWS,
};

export function phoneToHref(phone) {
  const digits = String(phone || "").replace(/[^\d+]/g, "");
  if (!digits) return SITE.phoneHref;
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  return `tel:${digits}`;
}

export function mergeSiteSettings(raw) {
  const s = { ...SITE_DEFAULTS, ...(raw || {}) };
  const address = [s.address_line1, s.address_city].filter(Boolean).join(", ") || SITE.address;
  const socials = [
    s.facebook_url ? { label: "Facebook", href: s.facebook_url } : null,
    s.instagram_url ? { label: "Instagram", href: s.instagram_url } : null,
    s.yelp_url ? { label: "Yelp", href: s.yelp_url } : null,
  ].filter(Boolean);
  return {
    ...s,
    address,
    phoneHref: phoneToHref(s.phone),
    socials: socials.length ? socials : SITE.socials,
    trust_items: Array.isArray(s.trust_items) && s.trust_items.length ? s.trust_items : TRUST,
    reviews: Array.isArray(s.reviews) && s.reviews.length ? s.reviews : REVIEWS,
  };
}

export const SAMPLE_HOURS = [
  { day: "Monday", is_closed: true, open_time: "11:00", close_time: "20:00", sort_order: 1 },
  { day: "Tuesday", is_closed: false, open_time: "11:00", close_time: "20:00", sort_order: 2 },
  { day: "Wednesday", is_closed: false, open_time: "11:00", close_time: "20:00", sort_order: 3 },
  { day: "Thursday", is_closed: false, open_time: "11:00", close_time: "20:00", sort_order: 4 },
  { day: "Friday", is_closed: false, open_time: "11:00", close_time: "22:00", sort_order: 5 },
  { day: "Saturday", is_closed: false, open_time: "11:00", close_time: "22:00", sort_order: 6 },
  { day: "Sunday", is_closed: false, open_time: "09:00", close_time: "15:00", sort_order: 7 },
];

export const SAMPLE_SPECIALS = [
  {
    day: "Tuesday",
    title: "Taco Tuesday",
    description: "Tacos for $2 each — asada, pastor or barbacoa. Dine-in only, until 2:30 PM.",
    price_label: "$2 tacos",
    note: "Until 2:30 PM · Dine-in only",
    active: true,
    sort_order: 1,
  },
  {
    day: "Wednesday",
    title: "Tostadas",
    description: "Crispy tostadas piled with meat, beans, lettuce, tomato, onion, crema and cheese.",
    price_label: "$9.50",
    note: "Dinner plate $12.99",
    active: true,
    sort_order: 2,
  },
  {
    day: "Thursday",
    title: "Chimichanga",
    description: "Golden fried and stuffed, finished with crema, salsa and queso.",
    price_label: "$9.50",
    note: "Dinner plate $18.99",
    active: true,
    sort_order: 3,
  },
  {
    day: "Friday",
    title: "Cheeseburger",
    description: "Griddled to order with melted cheese and a side of fries.",
    price_label: "$9.50",
    note: "All day Friday",
    active: true,
    sort_order: 4,
  },
  {
    day: "Saturday",
    title: "Menudo",
    description: "Slow-simmered weekend tradition, served with onion, cilantro, lime and tortillas.",
    price_label: "$19.99",
    note: "While it lasts",
    active: true,
    sort_order: 5,
  },
];

export const SIGNATURES = [
  {
    name: "Birria Tacos (Consomé)",
    description:
      "4 corn tortillas with homemade marinated beef, cilantro, onion, lime and consomé.",
    price: 16.5,
    image: IMG.hero,
    alt: "Birria tacos being dipped in consomé",
  },
  {
    name: "Quesabirria (3)",
    description:
      "3 small birria quesadillas with onion, cilantro, salsa, lime and homemade consomé.",
    price: 16.0,
    image: IMG.quesabirria,
    alt: "Three quesabirria quesadillas with consommé",
  },
  {
    name: "Fajitas Tacos y Mas",
    description: "Steak, chicken and shrimp with rice, beans, salad and tortillas.",
    price: 28.99,
    image: IMG.fajitas,
    alt: "Sizzling fajita skillet with steak, chicken and shrimp",
  },
  {
    name: "Asada Fries",
    description: "Fries with asada, pico, crema and cheese.",
    price: 14.0,
    image: IMG.asadaFries,
    alt: "Loaded asada fries with crema and pico de gallo",
  },
  {
    name: "Camarones al Mojo",
    description:
      "Shell-on or peeled shrimp in their hometown garlic recipe, with rice, salad and tortillas.",
    price: 26.99,
    image: IMG.camarones,
    alt: "Camarones al mojo de ajo in a clay bowl",
  },
  {
    name: "Breakfast Volcano",
    description:
      "Two crunchy tortillas with chorizo and potatoes, a fried egg and cheese, tomato and avocado on the side.",
    price: 13.99,
    image: IMG.volcano,
    alt: "Breakfast volcano with fried egg, chorizo and potatoes",
  },
];

export const BREAKFAST = [
  {
    name: "Chilaquiles",
    description:
      "Red or green salsa on homemade chips with eggs, lettuce, cheese, sour cream and onion.",
    price: 16.99,
    image: IMG.chilaquiles,
    alt: "Chilaquiles with fried eggs, crema and queso fresco",
  },
  {
    name: "Huevos Divorciados",
    description: "Two eggs, red salsa on one side and green on the other, with refried beans.",
    price: 13.99,
    image: IMG.huevos,
    alt: "Huevos divorciados with red and green salsa",
  },
  {
    name: "Breakfast Burrito",
    description: "Chorizo, beans, cheese and scrambled eggs.",
    price: 11.99,
    image: IMG.breakfastBurrito,
    alt: "Breakfast burrito cut in half with chorizo and eggs",
  },
];

export const GALLERY = [
  { title: "Dining Room", image_url: IMG.interior, category: "interior", src: IMG.interior, alt: "Tacos Y Mas dining room" },
  { title: "Street Tacos Platter", image_url: IMG.tacoPlatter, category: "food", src: IMG.tacoPlatter, alt: "Platter of street tacos" },
  { title: "Asada Torta", image_url: IMG.torta, category: "food", src: IMG.torta, alt: "Torta with asada and avocado" },
  { title: "Aguas Frescas", image_url: IMG.aguas, category: "food", src: IMG.aguas, alt: "Aguas frescas in three flavors" },
  { title: "Shrimp Cocktail", image_url: IMG.shrimpCocktail, category: "food", src: IMG.shrimpCocktail, alt: "Mexican shrimp cocktail" },
  { title: "Churros & Chocolate", image_url: IMG.churros, category: "food", src: IMG.churros, alt: "Churros with chocolate sauce" },
];

export const STARTER_MENU_ITEMS = [
  {
    name: "Birria Tacos (Consomé)",
    description: "4 corn tortillas with homemade marinated beef, cilantro, onion, lime and consomé.",
    price: 16.5,
    category: "tacos",
    tags: ["favorite"],
    photo_url: IMG.hero,
    sort_order: 1,
  },
  {
    name: "Quesabirria (3)",
    description: "3 small birria quesadillas with onion, cilantro, salsa, lime and homemade consomé.",
    price: 16.0,
    category: "tacos",
    tags: ["favorite"],
    photo_url: IMG.quesabirria,
    sort_order: 2,
  },
  {
    name: "Street Tacos",
    description: "Served on fresh corn tortillas with cilantro, onion, lime and house salsa.",
    price: 3.5,
    category: "tacos",
    meat_options: [
      { name: "Asada", price: 3.75 },
      { name: "Al Pastor", price: 3.5 },
      { name: "Barbacoa", price: 3.75 },
      { name: "Pollo", price: 3.5 },
      { name: "Carnitas", price: 3.5 },
    ],
    tags: ["favorite"],
    photo_url: IMG.tacoPlatter,
    sort_order: 3,
  },
  {
    name: "Burrito Grande",
    description: "Flour tortilla packed with rice, beans, lettuce, pico, crema, cheese and your choice of meat.",
    price: 12.99,
    category: "burritos",
    meat_options: [
      { name: "Asada", price: 13.99 },
      { name: "Al Pastor", price: 12.99 },
      { name: "Pollo", price: 12.99 },
      { name: "Chorizo", price: 12.99 },
    ],
    tags: [],
    photo_url: IMG.breakfastBurrito,
    sort_order: 4,
  },
  {
    name: "Torta Clasica",
    description: "Toasted telera roll with refried beans, avocado, lettuce, tomato, jalapeño, mayo and your choice of meat.",
    price: 12.5,
    category: "tortas",
    meat_options: [
      { name: "Asada", price: 13.5 },
      { name: "Milanesa", price: 13.5 },
      { name: "Al Pastor", price: 12.5 },
    ],
    tags: [],
    photo_url: IMG.torta,
    sort_order: 5,
  },
  {
    name: "Asada Fries",
    description: "Crispy fries topped with grilled carne asada, pico de gallo, crema and melted cheese.",
    price: 14.0,
    category: "antojitos",
    tags: ["favorite"],
    photo_url: IMG.asadaFries,
    sort_order: 6,
  },
  {
    name: "Fajitas Tacos y Mas",
    description: "Steak, chicken and shrimp sizzling with peppers and onions, served with rice, beans, salad and tortillas.",
    price: 28.99,
    category: "platillos",
    tags: ["favorite"],
    photo_url: IMG.fajitas,
    sort_order: 7,
  },
  {
    name: "Camarones al Mojo",
    description: "Shell-on or peeled shrimp in our hometown garlic recipe, with rice, salad and warm tortillas.",
    price: 26.99,
    category: "mariscos",
    tags: ["favorite"],
    photo_url: IMG.camarones,
    sort_order: 8,
  },
  {
    name: "Coctel de Camaron",
    description: "Chilled Mexican shrimp cocktail with tomato, onion, cilantro, avocado and lime.",
    price: 18.99,
    category: "mariscos",
    tags: [],
    photo_url: IMG.shrimpCocktail,
    sort_order: 9,
  },
  {
    name: "Breakfast Volcano",
    description: "Two crunchy tortillas with chorizo and potatoes, a fried egg and cheese, tomato and avocado on the side.",
    price: 13.99,
    category: "breakfast",
    tags: ["favorite"],
    photo_url: IMG.volcano,
    sort_order: 10,
  },
  {
    name: "Chilaquiles",
    description: "Red or green salsa on homemade chips with eggs, lettuce, cheese, sour cream and onion.",
    price: 16.99,
    category: "breakfast",
    tags: ["spicy"],
    photo_url: IMG.chilaquiles,
    sort_order: 11,
  },
  {
    name: "Huevos Divorciados",
    description: "Two eggs, red salsa on one side and green on the other, with refried beans and tortillas.",
    price: 13.99,
    category: "breakfast",
    tags: [],
    photo_url: IMG.huevos,
    sort_order: 12,
  },
  {
    name: "Breakfast Burrito",
    description: "Chorizo, beans, cheese and scrambled eggs wrapped in a warm flour tortilla.",
    price: 11.99,
    category: "breakfast",
    tags: [],
    photo_url: IMG.breakfastBurrito,
    sort_order: 13,
  },
  {
    name: "Aguas Frescas",
    description: "House-made horchata, jamaica or tamarindo served ice cold.",
    price: 4.5,
    category: "drinks",
    tags: ["vegetarian"],
    photo_url: IMG.aguas,
    sort_order: 14,
  },
  {
    name: "Churros con Chocolate",
    description: "Warm cinnamon-sugar churros served with rich chocolate dipping sauce.",
    price: 7.5,
    category: "postres",
    tags: ["vegetarian"],
    photo_url: IMG.churros,
    sort_order: 15,
  },
];

export const money = (value) =>
  typeof value === "number" ? `$${value.toFixed(2)}` : value || "";
