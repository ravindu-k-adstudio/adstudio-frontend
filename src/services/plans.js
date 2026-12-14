export const PLANS = [
  { key: "starter", name: "Starter", price: "$10", priceUsd: 10, generations: 20, downloads: 20, ads: "20 ads / month" },
  { key: "grow", name: "Grow", price: "$29.99", priceUsd: 29.99, generations: 50, downloads: 50, ads: "50 ads / month", popular: true },
  { key: "scale", name: "Scale", price: "$100", priceUsd: 100, generations: 200, downloads: 200, ads: "200 ads / month" }
];
export const getPlanByKey = (key) => PLANS.find((p) => p.key === key) || null;
