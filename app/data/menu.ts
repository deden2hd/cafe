export type MenuProduct = {
  name: string;
  category: string;
  price: string;
  note: string;
  image: string;
  badge?: string;
};

export const menuProducts = [
  {
    name: "House Latte",
    category: "Coffee",
    price: "38K",
    note: "Espresso blend rumahan dengan susu creamy dan finish halus.",
    image: "/images/house-latte.png",
    badge: "Best Seller",
  },
  {
    name: "Cold Brew",
    category: "Coffee",
    price: "32K",
    note: "Cold brew ringan dengan karakter bold dan rasa bersih.",
    image: "/images/cold-brew.png",
  },
  {
    name: "Kyoto Matcha Cloud",
    category: "Non coffee",
    price: "42K",
    note: "Matcha lembut dengan karakter creamy dan clean.",
    image: "/images/kyoto-matcha-cloud.png",
    badge: "Signature",
  },
  {
    name: "Earl Grey Milk Tea",
    category: "Non coffee",
    price: "36K",
    note: "Teh susu ringan dengan aroma bergamot yang lembut.",
    image: "/images/earl-grey-milk-tea.png",
  },
  {
    name: "Butter Croissant",
    category: "Pastry",
    price: "28K",
    note: "Pastry ringan dengan lapisan renyah dan aroma butter.",
    image: "/images/butter-croissant.png",
  },
  {
    name: "Pain au Chocolat",
    category: "Pastry",
    price: "34K",
    note: "Pastry klasik dengan isian dark chocolate Belgia.",
    image: "/images/pain-au-chocolate.png",
  },
] satisfies MenuProduct[];

export const menuFilters = ["All", "Coffee", "Non coffee", "Pastry"];
