export const BUSINESS = {
  name: "BAPUSO BHAUSO POWAR JEWELLERS",
  phoneDigits: "9822173233",
  phoneDisplay: "9822173233",
  tel: "tel:+919822173233",
  whatsappDigits: "919822173233",
  whatsappDisplay: "+91 9822173233",
  whatsappUrl: "https://wa.me/919822173233",
};

const shopPhotos = {
  chain: {
    src: "/images/shop-gold-chain.jpg",
    alt: "Original shop photograph of a gold chain against dark stone, with POWAR branding printed in the image.",
    width: 1280,
    height: 853,
  },
  necklaceWide: {
    src: "/images/shop-pink-bead-gold-pendant.jpg",
    alt: "Original shop photograph of a pink-bead and gold pendant necklace on the shop's branded display bust.",
    width: 1440,
    height: 1920,
  },
  traditionalNecklace: {
    src: "/images/shop-gold-coin-necklace-teal.jpg",
    alt: "Original shop photograph of a gold coin-style necklace on a teal display bust.",
    width: 1440,
    height: 1920,
  },
  necklaceClose: {
    src: "/images/shop-pink-bead-gold-pendant-close.jpg",
    alt: "Second shop photograph, closer view of the pink-bead and gold pendant necklace shown in the wide view.",
    width: 1440,
    height: 1920,
  },
  goldNecklaceChoker: {
    src: "/images/shop-ornate-gold-necklace.jpg",
    alt: "Original shop photograph of an ornate all-gold necklace on a teal display bust.",
    width: 1440,
    height: 1920,
  },
  traditionalNecklaceBranded: {
    src: "/images/shop-branded-gold-coin-necklace.jpg",
    alt: "Original shop photograph of a traditional gold coin necklace on a display bust with the shop name shown in the image.",
    width: 1440,
    height: 1920,
  },
};

export const imageAssets = {
  hero: shopPhotos.chain,
  about: shopPhotos.necklaceWide,
  logo: "/images/bb-power-logo.jpg",
};

const categoryEnquiryNote = "Contact the shop to enquire about this category.";

export const collections = [
  {
    id: "gold-necklaces",
    name: "Gold Necklaces",
    category: "NECKLACES",
    note: "Original shop photographs of gold necklaces.",
    shape: "portrait",
    images: [shopPhotos.necklaceWide, shopPhotos.necklaceClose, shopPhotos.goldNecklaceChoker],
  },
  {
    id: "bridal-jewellery",
    name: "Bridal Jewellery",
    category: "BRIDAL",
    note: categoryEnquiryNote,
    shape: "portrait",
    images: [],
  },
  {
    id: "earrings",
    name: "Earrings",
    category: "EARRINGS",
    note: categoryEnquiryNote,
    shape: "portrait",
    images: [],
  },
  {
    id: "bangles",
    name: "Bangles",
    category: "BANGLES",
    note: categoryEnquiryNote,
    shape: "portrait",
    images: [],
  },
  {
    id: "diamond-jewellery",
    name: "Diamond Jewellery",
    category: "DIAMOND JEWELLERY",
    note: categoryEnquiryNote,
    shape: "portrait",
    images: [],
  },
  {
    id: "rings",
    name: "Rings",
    category: "RINGS",
    note: categoryEnquiryNote,
    shape: "portrait",
    images: [],
  },
  {
    id: "mangalsutra",
    name: "Mangalsutra",
    category: "MANGALSUTRA",
    note: categoryEnquiryNote,
    shape: "portrait",
    images: [],
  },
  {
    id: "traditional-jewellery",
    name: "Traditional Jewellery",
    category: "TRADITIONAL",
    note: "Two original shop photographs of traditional gold coin necklaces.",
    shape: "portrait",
    images: [shopPhotos.traditionalNecklace, shopPhotos.traditionalNecklaceBranded],
  },
  {
    id: "modern-jewellery",
    name: "Modern Jewellery",
    category: "MODERN",
    note: categoryEnquiryNote,
    shape: "portrait",
    images: [],
  },
  {
    id: "gold-chains",
    name: "Gold Chains",
    category: "CHAINS",
    note: "Original gold-chain photograph supplied by the shop.",
    shape: "landscape",
    images: [shopPhotos.chain],
  },
];

export const videos = [
  {
    id: "original-shop-video",
    src: "/videos/shop-video-silent.mp4",
    type: "video/mp4",
    title: "Original shop video",
    width: 360,
    height: 640,
  },
  {
    id: "original-shop-video-2",
    src: "/videos/shop-video-2-silent.mp4",
    type: "video/mp4",
    title: "Additional original shop video",
    width: 720,
    height: 1280,
  },
];

export const testimonials = [];
