export type Product = {
  id: string;
  name: string;
  nameTa: string;
  category: "pickle" | "flour";
  description: string;
  descriptionTa: string;
  image: string;
  price: number;
};

export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString("en-LK")}/=`;
}

export const products: Product[] = [
  {
    id: "fish-pickle",
    name: "Fish Pickle",
    nameTa: "மீன் ஊறுகாய்",
    category: "pickle",
    description:
      "Traditional Sri Lankan fish pickle, slow-cured with aromatic spices for a bold, tangy flavour.",
    descriptionTa:
      "நறுமண மசாலாக்களுடன் பாரம்பரிய முறையில் தயாரிக்கப்பட்ட மீன் ஊறுகாய். புளிப்பும் காரமும் கலந்த சுவை.",
    image: "/products/fish-pickle.png",
    price: 1149,
  },
  {
    id: "prawn-pickle",
    name: "Prawn Pickle",
    nameTa: "இறால் ஊறுகாய்",
    category: "pickle",
    description:
      "Succulent prawns marinated in a rich blend of spices — a coastal favourite.",
    descriptionTa:
      "சுவையான இறால்கள் மசாலா கலவையில் ஊறவைக்கப்பட்டது — கடற்கரை பகுதியின் பிரியமான சுவை.",
    image: "/products/prawn-pickle.png",
    price: 749,
  },
  {
    id: "chicken-pickle",
    name: "Chicken Pickle",
    nameTa: "கோழி ஊறுகாய்",
    category: "pickle",
    description:
      "Tender chicken pieces pickled to perfection with a balanced heat and depth of flavour.",
    descriptionTa:
      "மென்மையான கோழி துண்டுகள் சரியான மசாலா சுவையுடன் — சுவையும் காரமும் சமநிலையில்.",
    image: "/products/chicken-pickle.png",
    price: 1249,
  },
  {
    id: "beef-pickle",
    name: "Beef Pickle",
    nameTa: "மாட்டிறைச்சி ஊறுகாய்",
    category: "pickle",
    description:
      "Hearty beef pickle with robust spices — ideal for those who love a rich, savoury taste.",
    descriptionTa:
      "வல்லமையான மசாலாவுடன் செய்யப்பட்ட மாட்டிறைச்சி ஊறுகாய். செழுமையான சுவை விரும்புவோருக்கு ஏற்றது.",
    image: "/products/beef-pickle.png",
    price: 1349,
  },
  {
    id: "red-rice-flour",
    name: "Red Rice Flour",
    nameTa: "சிவப்பு அரிசி மாவு",
    category: "flour",
    description:
      "Finely milled red rice flour — nutritious, versatile, and perfect for traditional recipes.",
    descriptionTa:
      "நுட்பமாக அரைத்த சிவப்பு அரிசி மாவு. சத்தான, பல பயன்பாடுகளுக்கு ஏற்றது, பாரம்பரிய உணவுக்கு சிறந்தது.",
    image: "/products/red-rice-flour.png",
    price: 450,
  },
];

export const WHATSAPP_NUMBER = "94773529674";
export const COMPANY_ADDRESS = "465 Mihraj Road, Eravur Patru";
export const COMPANY_PHONE = "077 352 9674";
