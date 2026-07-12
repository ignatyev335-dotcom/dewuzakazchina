export type CalculationResult = {
  itemRUB: number;
  commission: number;
  delivery: number;
  total: number;
  days: string;
};

export const calculationSettings = {
  rate: 12.85,
  commissionPercent: 10,
  baseDelivery: 2490
};

export const deliveryRules = [
  {
    cities: ["Москва", "Санкт-Петербург"],
    delivery: 1990,
    days: "7-12 дней"
  },
  {
    cities: ["Новосибирск", "Екатеринбург"],
    delivery: 2790,
    days: "10-16 дней"
  },
  {
    cities: ["Владивосток", "Хабаровск"],
    delivery: 2190,
    days: "7-11 дней"
  },
  {
    cities: ["Краснодар", "Ростов-на-Дону", "Самара"],
    delivery: 2690,
    days: "10-18 дней"
  }
];

export function calculateOrder(costCNY: number, city: string): CalculationResult {
  const itemRUB = Math.round(costCNY * calculationSettings.rate);
  const commission = Math.round(itemRUB * (calculationSettings.commissionPercent / 100));
  let delivery = calculationSettings.baseDelivery;
  let days = "7-14 дней";

  const rule = deliveryRules.find((item) => item.cities.includes(city));
  if (rule) {
    delivery = rule.delivery;
    days = rule.days;
  }

  const total = itemRUB + commission + delivery;
  return { itemRUB, commission, delivery, total, days };
}

export function formatRub(value: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
  }).format(value);
}
