import frame20148KPM06 from "../assets/frames/20148K PM06.png"
import frame20149KDD07 from "../assets/frames/20149K DD07.png"
import frame20149KRM09 from "../assets/frames/20149K RM09.png"
import frame20149KPB08 from "../assets/frames/20149K PB08.png"
import frame20150KNB10 from "../assets/frames/20150K NB10.png"
import frame20150KVM11 from "../assets/frames/20150K VM11.png"
import frame20161KPP07 from "../assets/frames/20161K PP07.png"
import frame20141KPP08 from "../assets/frames/20141K PP08.png"
import frame30304LGR18 from "../assets/frames/30304L GR18.png"
import frame30304LSP01 from "../assets/frames/30304L SP01.png"
import frame30160LDD03 from "../assets/frames/30160L DD03.png"
import frame30347LNR09 from "../assets/frames/30347L NR09.png"
import frame20148KPB04 from "../assets/frames/variants/20148K PB04.webp"

export const HERO_SLIDES = [
  {
    id: 1,
    title: "KELLY VISION RWANDA: MOREL EYEWEAR COLLECTION",
    subtitle: "Precision optical and sun frames curated for daily clarity.",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    title: "ARCHITECTURAL SILHOUETTES IN EVERY SIZE",
    subtitle: "Balanced bridges and refined finishes from 47.22 to 57.19.",
    image:
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "LIGHTWEIGHT COMFORT FOR WORK & STUDIO",
    subtitle: "Thoughtful proportions crafted for extended wear.",
    image:
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 4,
    title: "MODERN SUN & OPTICAL VERSATILITY",
    subtitle: "Distinctive colorways paired with clean structural lines.",
    image:
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 5,
    title: "DESIGNED FOR LASTING CLARITY",
    subtitle: "Timeless eyewear silhouettes built for everyday movement.",
    image:
      "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=1600&q=80",
  },
];


export const FRAME_ITEMS = [
  {
    id: "20148k-pm06",
    name: "20148K PM06",
    colorCode: "PM06",
    size: "47.22",
    purpose: "urban",
    image: frame20148KPM06,
    variants: [
      {
        id: "20148k-pm06",
        name: "Plum Matte",
        colorCode: "PM06",
        hex: "#6E5A5F",
        image: frame20148KPM06,
      },
      {
        id: "20148k-pb04",
        name: "Rose Gold",
        colorCode: "PB04",
        hex: "#B7847E",
        image: frame20148KPB04
      },
      
      {
        id: "20148k-rr05",
        name: "Crimson Red",
        colorCode: "RR05",
        lensFeatures: ["UV400", "Anti-Glare"],
        hex: "#9E2A2B",
        image: "https://selecteyewear.com/cdn/shop/products/unnamed_811799a3-d906-49f2-acd1-a2c87a926ff9.jpg?v=1708561133&width=1000"
      },
    ],
  },
  {
    id: "20149k-dd07",
    name: "20149K DD07",
    colorCode: "DD07",
    size: "52.19",
    purpose: "casual",
    image: frame20149KDD07,
  },
  {
    id: "20149k-pb08",
    name: "20149K PB08",
    colorCode: "PB08",
    size: "52.19",
    purpose: "female",
    image: frame20149KPB08,
  },
  {
    id: "20149k-rm09",
    name: "20149K RM09",
    colorCode: "RM09",
    size: "52.19",
    purpose: "men",
    image: frame20149KRM09,
  },
  {
    id: "20150k-nb10",
    name: "20150K NB10",
    colorCode: "NB10",
    size: "53.18",
    purpose: "men",
    image: frame20150KNB10,
  },
  {
    id: "20150k-vm11",
    name: "20150K VM11",
    colorCode: "VM11",
    size: "53.18",
    purpose: "female",
    image: frame20150KVM11,
  },
  {
    id: "20161k-pp07",
    name: "20161K PP07",
    colorCode: "PP07",
    size: "53.17",
    purpose: "urban",
    image: frame20161KPP07,
  },
  {
    id: "20141k-pp08",
    name: "20141K PP08",
    colorCode: "PP08",
    size: "50.18",
    purpose: "casual",
    image: frame20141KPP08,
  },
  {
    id: "30304l-gr18",
    name: "30304L GR18",
    colorCode: "GR18",
    size: "54.17",
    purpose: "urban",
    image: frame30304LGR18,
  },
  {
    id: "30304l-sp01",
    name: "30304L SP01",
    colorCode: "SP01",
    size: "54.17",
    purpose: "men",
    image: frame30304LSP01,
  },
  {
    id: "30160l-dd03",
    name: "30160L DD03",
    colorCode: "DD03",
    size: "50.18",
    purpose: "female",
    image: frame30160LDD03,
  },
  {
    id: "30347l-nr09",
    name: "30347L NR09",
    colorCode: "NR09",
    size: "55.20",
    purpose: "casual",
    image: frame30347LNR09,
  },
];

export const PURPOSE_CARDS = [
  {
    id: "men",
    label: "MEN",
    tagline: "Structured profiles and confident proportions for daily wear.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "female",
    label: "FEMALE",
    tagline: "Graceful curves and expressive finishes that elevate any look.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "urban",
    label: "URBAN",
    tagline: "Sleek, adaptable frames built for city streets and fast days.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "casual",
    label: "CASUAL",
    tagline: "Easygoing silhouettes and relaxed comfort from morning to night.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
];