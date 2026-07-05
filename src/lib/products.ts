export type Product = {
  id: string;
  name: string;
  category: "pickle" | "flour";
  description: string;
  icon: string;
};

export const products: Product[] = [
  {
    id: "fish-pickle",
    name: "Fish Pickle",
    category: "pickle",
    description:
      "Traditional Sri Lankan fish pickle, slow-cured with aromatic spices for a bold, tangy flavour.",
    icon: "🐟",
  },
  {
    id: "prawn-pickle",
    name: "Prawn Pickle",
    category: "pickle",
    description:
      "Succulent prawns marinated in a rich blend of spices — a coastal favourite.",
    icon: "🦐",
  },
  {
    id: "chicken-pickle",
    name: "Chicken Pickle",
    category: "pickle",
    description:
      "Tender chicken pieces pickled to perfection with a balanced heat and depth of flavour.",
    icon: "🐔",
  },
  {
    id: "beef-pickle",
    name: "Beef Pickle",
    category: "pickle",
    description:
      "Hearty beef pickle with robust spices — ideal for those who love a rich, savoury taste.",
    icon: "🐄",
  },
  {
    id: "red-rice-flour",
    name: "Red Rice Flour",
    category: "flour",
    description:
      "Finely milled red rice flour — nutritious, versatile, and perfect for traditional recipes.",
    icon: "🌾",
  },
];

export const WHATSAPP_NUMBER = "94773529674";
export const COMPANY_ADDRESS = "465 Mihraj Road, Eravur Patru";
export const COMPANY_PHONE = "077 352 9674";
