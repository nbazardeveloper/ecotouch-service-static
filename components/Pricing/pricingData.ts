export type Price = {
  id: number;
  nickname: string;
  visits: string;
  monthlyPrice: string; // Основная цена как в твоем примере
  price1Story?: string;
  price2Story?: string;
  agreement: string;
  features: string[];
  isPopular?: boolean;
};

const pricingData: Price[] = [
  {
    id: 1,
    nickname: "Gutter Protection",
    visits: "3 visits per year",
    monthlyPrice: "35",
    price1Story: "35",
    price2Story: "53",
    agreement: "(12 month agreement)",
    features: [
      "Full gutter cleaning",
      "Downspout flushing",
      "Debris removal and disposal",
      "Basic gutter inspection",
      "Photo documentation",
      "Priority seasonal scheduling",
      "Minor repairs included",
    ],
  },
  {
    id: 2,
    nickname: "Essential Plan",
    visits: "2 visits per year",
    monthlyPrice: "77",
    agreement: "(12 month agreement)",
    features: [
      "Exterior window cleaning (2x annually)",
      "Gutter cleaning (2x annually)",
      "Exterior inspection report",
      "Priority scheduling",
      "5% preferred client discount on additional services",
    ],
  },
  {
    id: 3,
    nickname: "Signature Plan",
    visits: "3 visits per year",
    monthlyPrice: "119",
    isPopular: true,
    agreement: "(12 month agreement)",
    features: [
      "Interior and exterior window cleaning (1x annually)",
      "Exterior window cleaning (2x annually)",
      "Gutter cleaning (3x annually)",
      "Screen and frame maintenance",
      "Entryway or patio pressure washing (1x annually)",
      "10% preferred client discount on additional services",
      "Priority scheduling",
    ],
  },
  {
    id: 4,
    nickname: "Premier Plan",
    visits: "4 visits per year",
    monthlyPrice: "259",
    agreement: "(12 month agreement)",
    features: [
      "Quarterly exterior window cleaning",
      "Interior window cleaning (1x annually)",
      "Gutter cleaning (3x annually)",
      "Annual full house wash or pressure washing",
      "Screen inspection and minor repair allowance",
      "Priority emergency scheduling",
      "15% preferred client discount on additional services",
    ],
  },
];

export default pricingData;