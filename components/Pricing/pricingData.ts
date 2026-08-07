export type Price = {
  id: number;
  nickname: string;
  visits: string;
  monthlyPrice: string;
  price1Story?: string;
  price2Story?: string;
  agreement: string;
  features: string[];
  isPopular?: boolean;
  /** Big number shown at the top of the card, e.g. "25%" — the headline hook. */
  headlineDiscount: string;
  headlineSuffix?: string;
};

const pricingData: Price[] = [
  {
    id: 1,
    nickname: "First Impression Special",
    visits: "New Clients Only",
    monthlyPrice: "0",
    agreement: "",
    headlineDiscount: "25%",
    headlineSuffix: "OFF",
    features: [
      "25% OFF your first EcoTouch service",
      "Valid on any single service",
      "No minimum spend required",
    ],
  },
  {
    id: 2,
    nickname: "Neighbor Power",
    visits: "Group Discount",
    monthlyPrice: "0",
    agreement: "",
    headlineDiscount: "25%",
    headlineSuffix: "OFF",
    features: [
      "Book with 1 neighbor → 10% OFF",
      "Book with 2 neighbors → 15% OFF",
      "Book with 4 neighbors → 25% OFF",
    ],
  },
  {
    id: 3,
    nickname: "Home Care Club",
    visits: "Annual Commitment",
    monthlyPrice: "0",
    isPopular: true,
    agreement: "",
    headlineDiscount: "20%",
    headlineSuffix: "OFF",
    features: [
      "Book 2 services/year → 15% OFF every visit",
      "Book 3 services/year → 20% OFF every visit",
    ],
  },
  {
    id: 4,
    nickname: "VIP Client Offer",
    visits: "Returning Customers",
    monthlyPrice: "0",
    agreement: "",
    headlineDiscount: "15%",
    headlineSuffix: "OFF",
    features: [
      "15% OFF any service",
      "Valid for all returning customers",
      "Stackable with seasonal promotions",
    ],
  },{
    id: 5,
    nickname: "Special Offer",
    visits: "Bundle & Save",
    monthlyPrice: "0",
    agreement: "",
    headlineDiscount: "50%",
    headlineSuffix: "OFF",
    features: [
      "Book a House Washing Service",
      "Receive 50% OFF Exterior Window Cleaning",
    ],
  },
];

export default pricingData;