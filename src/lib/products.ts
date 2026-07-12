export type Product = {
  id: string;
  name: string;
  nameTa: string;
  category: "pickle" | "flour";
  description: string;
  descriptionTa: string;
  image: string;
  price: number;
  /** Net product weight without packing */
  weightGrams: number;
};

export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString("en-LK")}/=`;
}

export function formatWeight(grams: number): string {
  return `${grams}g`;
}

export const products: Product[] = [
  {
    id: "fish-pickle",
    name: "Valaya Fish Pickle",
    nameTa: "வலையா மீன் ஊறுகாய்",
    category: "pickle",
    description:
      "Traditional Valaya fish pickle, slow-cured with aromatic spices for a bold, tangy flavour. Final packed weight without packing.",
    descriptionTa:
      "நறுமண மசாலாக்களுடன் பாரம்பரிய முறையில் தயாரிக்கப்பட்ட வலையா மீன் ஊறுகாய். புளிப்பும் காரமும் கலந்த சுவை.",
    image: "/products/gallery-valaya-fish.jpeg",
    price: 1149,
    weightGrams: 250,
  },
  {
    id: "prawn-pickle",
    name: "Prawn Pickle",
    nameTa: "இறால் ஊறுகாய்",
    category: "pickle",
    description:
      "Succulent prawns marinated in a rich blend of spices — a coastal favourite. Final packed weight without packing.",
    descriptionTa:
      "சுவையான இறால்கள் மசாலா கலவையில் ஊறவைக்கப்பட்டது — கடற்கரை பகுதியின் பிரியமான சுவை.",
    image: "/products/fish-prawn-jars.jpeg",
    price: 750,
    weightGrams: 150,
  },
  {
    id: "chicken-pickle",
    name: "Chicken Pickle",
    nameTa: "கோழி ஊறுகாய்",
    category: "pickle",
    description:
      "Tender chicken pieces pickled to perfection with a balanced heat and depth of flavour. Final packed weight without packing.",
    descriptionTa:
      "மென்மையான கோழி துண்டுகள் சரியான மசாலா சுவையுடன் — சுவையும் காரமும் சமநிலையில்.",
    image: "/products/chicken-pickle.jpeg",
    price: 1249,
    weightGrams: 250,
  },
  {
    id: "beef-pickle",
    name: "Beef Pickle",
    nameTa: "மாட்டிறைச்சி ஊறுகாய்",
    category: "pickle",
    description:
      "Hearty beef pickle with robust spices — ideal for those who love a rich, savoury taste. Final packed weight without packing.",
    descriptionTa:
      "வல்லமையான மசாலாவுடன் செய்யப்பட்ட மாட்டிறைச்சி ஊறுகாய். செழுமையான சுவை விரும்புவோருக்கு ஏற்றது.",
    image: "/products/beef-pickle.jpeg",
    price: 1349,
    weightGrams: 250,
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
    weightGrams: 500,
  },
];

export const WHATSAPP_NUMBER = "94773529674";
export const COMPANY_ADDRESS = "465 Mihraj Road, Eravur Patru";
export const COMPANY_PHONE = "077 352 9674";
