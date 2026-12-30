export const MENU_CATEGORIES = [
  { id: "tacos", label: "Tacos", blurb: "Order of 4 corn or 3 flour tortillas. Mix and match meats." },
  {
    id: "burritos",
    label: "Burritos & Quesadillas",
    blurb: "15-inch tortillas, stuffed and griddled to order.",
  },
  { id: "tortas", label: "Tortas & Burgers", blurb: "Toasted bolillo, melted cheese, avocado." },
  { id: "antojitos", label: "Antojitos", blurb: "Nachos, volcanoes, alambres, sopes and huaraches." },
  { id: "platillos", label: "Platillos", blurb: "Full dinner plates with rice, beans and tortillas." },
  { id: "mariscos", label: "Mariscos", blurb: "Shrimp, fish and ceviche from the coast." },
  { id: "breakfast", label: "Breakfast All Day", blurb: "Served from open to close, every day." },
  { id: "starters", label: "Starters", blurb: "Fries, dips and things to share." },
  { id: "kids", label: "Kids", blurb: "Small plates for small people." },
  { id: "sides", label: "Sides", blurb: "Everything on the side." },
  { id: "drinks", label: "Drinks", blurb: "Aguas frescas, Mexican sodas and atoles." },
  { id: "postres", label: "Postres", blurb: "Save room." },
];

export const CATEGORY_LABEL = MENU_CATEGORIES.reduce((acc, category) => {
  acc[category.id] = category.label;
  return acc;
}, {});

export const TAG_META = {
  favorite: {
    label: "Customer Favorite",
    className: "border-chile/30 bg-chile/10 text-chile",
  },
  spicy: {
    label: "Spicy",
    className: "border-orange-500/30 bg-orange-500/10 text-orange-700",
  },
  weekend: {
    label: "Weekend Only",
    className: "border-purple-500/30 bg-purple-500/10 text-purple-700",
  },
  vegetarian: {
    label: "Vegetarian",
    className: "border-agave/30 bg-agave/10 text-agave",
  },
  new: {
    label: "New",
    className: "border-blue-500/30 bg-blue-500/10 text-blue-700",
  },
};

export const EVENT_TYPES = [
  { value: "wedding", label: "Wedding" },
  { value: "corporate", label: "Corporate / office" },
  { value: "private", label: "Private party" },
  { value: "festival", label: "Festival / community event" },
  { value: "other", label: "Something else" },
];

export const money = (value) => (typeof value === "number" ? `$${value.toFixed(2)}` : "");