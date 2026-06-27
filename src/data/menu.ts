export type MenuItem = {
  name: string;
  price: string;
  /** For items sold in multiple sizes/tiers (e.g. S/R/L coffee). When set,
   * `price` is just the display string and `sizes` drives ordering. */
  sizes?: { label: string; price: number }[];
};

/** Returns a numeric price for plain single-price items (e.g. "79") and
 * addons (e.g. "+10"). Tiered (S/R/L) prices are display-only and not
 * orderable unless the item defines `sizes`. */
export function orderablePrice(price: string): number | null {
  return /^\+?\d+$/.test(price) ? Number(price.replace("+", "")) : null;
}

export type MenuSubsection = {
  title: string;
  items: MenuItem[];
};

export type MenuSection = {
  title: string;
  subsections: MenuSubsection[];
};

export const menu: MenuSection[] = [
  {
    title: "Breakfast",
    subsections: [
      {
        title: "Breakfast",
        items: [
          { name: "Dutch Pancakes", price: "79" },
          { name: "Shalom's Big Breakfast", price: "169" },
          { name: "French Toast", price: "99" },
          { name: "Toasts & Fried Eggs (Ốp la)", price: "75" },
          { name: "Toasts + Butter + Jam", price: "79" },
          { name: "Toasts & Scrambled Eggs", price: "89" },
          { name: "Toasts & Omelette", price: "99" },
          { name: "Yogurt & Fresh Fruits", price: "95" },
          { name: "Pumpkin Soup", price: "89" },
          { name: "Tomato Soup", price: "89" },
          { name: "Avocado Egg on Toast", price: "145" },
          { name: "Overnight Oats", price: "95" },
          { name: "Extra Avo", price: "+40" },
          { name: "Extra Granola", price: "+20" },
        ],
      },
    ],
  },
  {
    title: "Drinks",
    subsections: [
      {
        title: "Juices",
        items: [
          { name: "Lemon", price: "75" },
          { name: "Watermelon", price: "75" },
          { name: "Carrot", price: "75" },
          { name: "Orange", price: "75" },
          { name: "Apple", price: "75" },
          { name: "Passion Fruit", price: "85" },
          { name: "Strawberry", price: "85" },
          { name: "Mango", price: "79" },
          { name: "Ice Blended Lemon", price: "79" },
          { name: "Juice little ice/no ice", price: "+10" },
          { name: "Add 1 more fruit", price: "+10" },
        ],
      },
      {
        title: "Lemonades",
        items: [
          { name: "Blue Lemonade", price: "75" },
          { name: "Strawberry Soda", price: "75" },
          { name: "Lemon Soda", price: "75" },
        ],
      },
      {
        title: "Soft Drinks",
        items: [
          { name: "Coke/Diet Coke", price: "55" },
          { name: "Soda", price: "55" },
          { name: "Seven Up", price: "55" },
          { name: "Aquafina Water", price: "49" },
          { name: "S. San Pellegrino", price: "73" },
          { name: "M. San Pellegrino", price: "93" },
        ],
      },
      {
        title: "Smoothies",
        items: [
          { name: "Lemon", price: "79" },
          { name: "Banana", price: "79" },
          { name: "Passion Fruit", price: "79" },
          { name: "Mango", price: "79" },
          { name: "Strawberry", price: "79" },
          { name: "Healthy Breakfast (oats, banana, apple)", price: "85" },
          { name: "Seasonal Avocado", price: "89" },
          { name: "Avocado Banana", price: "95" },
          { name: "Add 1 more fruit", price: "+10" },
          { name: "Less ice", price: "+10" },
        ],
      },
      {
        title: "Shakes",
        items: [
          { name: "Vanilla Shake", price: "79" },
          { name: "Coffee Shake", price: "79" },
          { name: "Cookie Shake", price: "79" },
          { name: "Cookie Coffee Shake", price: "79" },
          { name: "Banana Vanilla Shake", price: "79" },
          { name: "Banana Choco Shake", price: "79" },
          { name: "Strawberry Shake", price: "90" },
          { name: "With flavor (caramel/vanilla)", price: "+10" },
        ],
      },
      {
        title: "Coffee & Topping",
        items: [
          { name: "Jelly Coffee", price: "79" },
          { name: "Ice Cappuccino & Black Pearls", price: "86" },
          {
            name: "Salted Cream Coffee (Cà phê muối)",
            price: "79/89",
            sizes: [
              { label: "R", price: 79 },
              { label: "L", price: 89 },
            ],
          },
          { name: "Coconut Coffee", price: "89" },
          { name: "Avocado Coffee", price: "89" },
        ],
      },
      {
        title: "Chocolate",
        items: [
          { name: "Hot/Ice Chocolate", price: "79" },
          { name: "Ice Chocolate & Salted Cream", price: "89" },
          { name: "Chocolate Shake", price: "79" },
        ],
      },
    ],
  },
  {
    title: "Coffee",
    subsections: [
      {
        title: "Coffee (S / R / L)",
        items: [
          {
            name: "Espresso",
            price: "62 / 72",
            sizes: [
              { label: "S", price: 62 },
              { label: "R", price: 72 },
            ],
          },
          {
            name: "Americano",
            price: "62 / 72 / 82",
            sizes: [
              { label: "S", price: 62 },
              { label: "R", price: 72 },
              { label: "L", price: 82 },
            ],
          },
          {
            name: "Flat White",
            price: "65 / 79 / 89",
            sizes: [
              { label: "S", price: 65 },
              { label: "R", price: 79 },
              { label: "L", price: 89 },
            ],
          },
          {
            name: "Cappuccino",
            price: "65 / 79 / 89",
            sizes: [
              { label: "S", price: 65 },
              { label: "R", price: 79 },
              { label: "L", price: 89 },
            ],
          },
          {
            name: "Café Latte",
            price: "65 / 79 / 89",
            sizes: [
              { label: "S", price: 65 },
              { label: "R", price: 79 },
              { label: "L", price: 89 },
            ],
          },
          {
            name: "Café Mocha",
            price: "69 / 79 / 89",
            sizes: [
              { label: "S", price: 69 },
              { label: "R", price: 79 },
              { label: "L", price: 89 },
            ],
          },
          {
            name: "Latte Macchiato",
            price: "79 / 89",
            sizes: [
              { label: "R", price: 79 },
              { label: "L", price: 89 },
            ],
          },
          {
            name: "Caramel Latte Macchiato",
            price: "82 / 92",
            sizes: [
              { label: "R", price: 82 },
              { label: "L", price: 92 },
            ],
          },
          {
            name: "Ice Coffee, Condensed Milk",
            price: "57 / 67 / 77",
            sizes: [
              { label: "S", price: 57 },
              { label: "R", price: 67 },
              { label: "L", price: 77 },
            ],
          },
          {
            name: "Vietnamese Black Coffee",
            price: "57 / 67 / 77",
            sizes: [
              { label: "S", price: 57 },
              { label: "R", price: 67 },
              { label: "L", price: 77 },
            ],
          },
          {
            name: "Shalom's Special Ice Coffee",
            price: "79 / 89",
            sizes: [
              { label: "R", price: 79 },
              { label: "L", price: 89 },
            ],
          },
          { name: "With flavor (caramel/vanilla)", price: "+10" },
          { name: "Extra shot", price: "+10" },
        ],
      },
      {
        title: "Tea Pot (1/2 people)",
        items: [
          "Freshmint Tea",
          "Jasmine Tea",
          "Green Tea",
          "Earl Grey Tea",
          "Oolong Tea",
          "Lipton Tea",
          "Rooibos Tea",
          "English Breakfast Tea",
          "Fresh Ginger & Honey Tea",
        ].map((name) => ({
          name,
          price: "77/97",
          sizes: [
            { label: "1 person", price: 77 },
            { label: "2 people", price: 97 },
          ],
        })),
      },
      {
        title: "Ice Tea",
        items: [
          { name: "Ice Oolong Milk Tea", price: "77" },
          { name: "Ice Matcha Milk Tea", price: "77" },
          { name: "Ice Coffee Milk Tea", price: "77" },
          { name: "Ice Rooibos Espresso", price: "77" },
          { name: "Hot/Ice Rooibos Latte", price: "77" },
          { name: "Hot/Ice Matcha Latte", price: "77" },
          { name: "Ice Blended Matcha Latte", price: "77" },
          { name: "Ice Matcha & Salted Cream", price: "89" },
          { name: "Ice Lemon Tea", price: "77" },
          { name: "Ice Peach Tea", price: "77" },
          { name: "Ice Lychee Tea", price: "77" },
          { name: "Black Tea Macchiato", price: "77" },
        ],
      },
    ],
  },
];
