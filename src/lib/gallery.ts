export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  titleTa: string;
  caption: string;
};

const beefTa = "\u0BAE\u0BBE\u0BAE\u0BCD\u0B9A\u0BAE\u0BCD\u0BAE\u0BC8 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD";

/** Curated product photography from AF Products promotional shoots */
export const galleryItems: GalleryItem[] = [
  {
    id: "process-weights",
    src: "/products/gallery-process-weights.jpeg",
    title: "From Raw to Delicious",
    titleTa: "\u0BAE\u0BC2\u0BB2\u0BAA\u0BCD\u0BAA\u0BCA\u0BB0\u0BC1\u0BB3\u0BBF\u0BB2\u0BBF\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4\u0BC1 \u0B9A\u0BC1\u0BB5\u0BC8 \u0BB5\u0BB0\u0BC8",
    caption:
      "Transparent process — raw weight, after fry, spices, and final packed weight without packing.",
  },
  {
    id: "premium-lineup",
    src: "/products/gallery-premium-lineup.jpeg",
    title: "Premium Pickle Lineup",
    titleTa: "\u0BAA\u0BBF\u0BB0\u0BC0\u0BAE\u0BBF\u0BAF\u0BAE\u0BCD \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD \u0BB5\u0BB0\u0BBF\u0B9A\u0BC8",
    caption:
      "Prawn, Valaya fish, chicken, and beef — each in a disposable basket with fresh garnish.",
  },
  {
    id: "valaya-fish",
    src: "/products/gallery-valaya-fish.jpeg",
    title: "Valaya Fish Pickle",
    titleTa: "\u0BB5\u0BB2\u0BC8\u0BAF\u0BBE \u0BAE\u0BC0\u0BA9\u0BCD \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD",
    caption:
      "Chunky Valaya fish in rich spice oil, served with curry leaves and peppercorns.",
  },
  {
    id: "four-basket",
    src: "/products/gallery-four-pickles-basket.jpeg",
    title: "Four Signature Pickles",
    titleTa: "\u0BA8\u0BBE\u0BA9\u0BCD\u0B95\u0BC1 \u0B9A\u0BBF\u0BB1\u0BAA\u0BCD\u0BAA\u0BC1 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD\u0B95\u0BB3\u0BCD",
    caption:
      "Our full pickle range in disposable baskets — fresh, hygienic, and ready to share.",
  },
  {
    id: "four-tamil",
    src: "/products/gallery-four-pickles-tamil.jpeg",
    title: "Homemade Authentic Taste",
    titleTa: "\u0BB5\u0BC0\u0B9F\u0BCD\u0B9F\u0BBF\u0BB2\u0BCD \u0BA4\u0BAF\u0BBE\u0BB0\u0BBF\u0BA4\u0BCD\u0BA4 \u0B89\u0BA3\u0BCD\u0BAE\u0BC8\u0BAF\u0BBE\u0BA9 \u0B9A\u0BC1\u0BB5\u0BC8",
    caption:
      "Prawn, fish, chicken, and beef pickles with bilingual labels and quality seals.",
  },
  {
    id: "jars-bowls",
    src: "/products/gallery-jars-bowls.jpeg",
    title: "Jar & Bowl Presentation",
    titleTa: "\u0B95\u0BC1\u0B9F\u0BC1\u0BB5\u0BC8 \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0B95\u0BBF\u0BA3\u0BCD\u0BA3\u0BAE\u0BCD",
    caption:
      "Glass jars with black lids and serving bowls styled with garlic, chillies, and curry leaves.",
  },
  {
    id: "premium-jars",
    src: "/products/gallery-premium-jars.jpeg",
    title: "Premium Quality Collection",
    titleTa: "\u0BAA\u0BBF\u0BB0\u0BC0\u0BAE\u0BBF\u0BAF\u0BAE\u0BCD \u0BA4\u0BB0\u0BAE\u0BBE\u0BA9 \u0BA4\u0BCA\u0B95\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1",
    caption:
      "Elegant jar lineup — prawn, fish, chicken, and beef with authentic homemade goodness.",
  },
  {
    id: "chicken",
    src: "/products/chicken-pickle.jpeg",
    title: "Chicken Pickle",
    titleTa: "\u0B95\u0BCB\u0BB4\u0BBF \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD",
    caption:
      "Tender chicken pickle in a labelled jar, served with garlic, pepper, and curry leaves.",
  },
  {
    id: "beef",
    src: "/products/beef-pickle.jpeg",
    title: "Beef Pickle",
    titleTa: beefTa,
    caption:
      "Rich beef pickle with dried chillies and peppercorns — deep colour, bold spice.",
  },
  {
    id: "fish-prawn",
    src: "/products/fish-prawn-jars.jpeg",
    title: "Fish & Prawn Jars",
    titleTa: "\u0BAE\u0BC0\u0BA9\u0BCD & \u0B87\u0BB1\u0BBE\u0BB2\u0BCD \u0B95\u0BC1\u0B9F\u0BC1\u0BB5\u0BC8\u0B95\u0BB3\u0BCD",
    caption:
      "Valaya fish and prawn pickles side by side — coastal favourites in glass jars.",
  },
];
