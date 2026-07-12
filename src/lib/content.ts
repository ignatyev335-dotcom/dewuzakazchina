import {
  BadgeCheck,
  Calculator,
  Camera,
  CircleDollarSign,
  Clock3,
  ClipboardCheck,
  Headphones,
  Link as LinkIcon,
  MessageCircle,
  PackageOpen,
  ShieldCheck,
  ShoppingBag,
  Truck,
  type LucideIcon
} from "lucide-react";

export type Benefit = {
  icon: LucideIcon;
  title: string;
  text: string;
  color: string;
};

export type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export type ServiceInclude = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const cities = [
  "Москва",
  "Санкт-Петербург",
  "Новосибирск",
  "Екатеринбург",
  "Казань",
  "Краснодар",
  "Владивосток",
  "Хабаровск",
  "Ростов-на-Дону",
  "Самара",
  "Нижний Новгород",
  "Челябинск"
];

export const platforms = ["Poizon", "Goofish", "Pinduoduo"];

export const benefits: Benefit[] = [
  {
    icon: Clock3,
    title: "Выкуп за 1 день",
    text: "Быстро оплачиваем товар на китайской площадке и фиксируем цену до старта доставки.",
    color: "text-primary bg-primary/10"
  },
  {
    icon: ShieldCheck,
    title: "Проверка товара",
    text: "Сверяем состояние, комплектацию и признаки подлинности перед отправкой в РФ.",
    color: "text-cyan bg-cyan/10"
  },
  {
    icon: Camera,
    title: "Фотоотчет",
    text: "Присылаем реальные фото товара со склада, чтобы вы видели покупку до доставки.",
    color: "text-orange bg-orange/10"
  },
  {
    icon: Truck,
    title: "Доставка в РФ",
    text: "Отправляем в любой город России с понятным сроком и треком для отслеживания.",
    color: "text-success bg-success/10"
  },
  {
    icon: Headphones,
    title: "Поддержка 24/7",
    text: "Персональный менеджер отвечает в Telegram и WhatsApp на каждом этапе.",
    color: "text-primary bg-primary/10"
  },
  {
    icon: CircleDollarSign,
    title: "Прозрачная комиссия",
    text: "Показываем товар, комиссию и доставку отдельно, без скрытых платежей.",
    color: "text-cyan bg-cyan/10"
  }
];

export const steps: Step[] = [
  {
    icon: LinkIcon,
    title: "Пришлите ссылку",
    text: "Скопируйте товар с Poizon, Goofish или Pinduoduo и отправьте нам."
  },
  {
    icon: Calculator,
    title: "Получите расчет",
    text: "Мы считаем товар, комиссию, доставку и срок до вашего города."
  },
  {
    icon: ShoppingBag,
    title: "Оплатите заказ",
    text: "Выкупим товар в Китае, проверим и пришлем фотоотчет со склада."
  },
  {
    icon: Truck,
    title: "Получите посылку",
    text: "Упакуем, отправим в Россию и дадим трек для отслеживания."
  }
];

export const categories = [
  {
    title: "Кроссовки",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Одежда",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Сумки",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Электроника",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Товары для дома",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Игрушки и хобби",
    image:
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=900&q=80"
  }
];

export const stats = [
  ["5 000+", "успешных заказов"],
  ["98%", "довольных клиентов"],
  ["7-20 дней", "средний срок"],
  ["Каждый день", "выкуп товаров"]
];

export const reviews = [
  {
    name: "Алина",
    city: "Москва",
    text: "Заказывала Jordan с Poizon. Менеджер сразу показал расчет, потом прислал фото коробки и пары. Все пришло за 10 дней.",
    product:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Дмитрий",
    city: "Казань",
    text: "Нашли редкую худи на Goofish, проверили состояние и предупредили про нюансы. Очень спокойно и прозрачно.",
    product:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Мария",
    city: "Новосибирск",
    text: "Покупала iPhone и аксессуары. Понравилось, что итоговая сумма была понятна до оплаты, без доплат в конце.",
    product:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=400&q=80"
  }
];

export const faqs = [
  {
    question: "Сколько занимает доставка в Россию?",
    answer:
      "Обычно доставка занимает 7-20 дней. Срок зависит от города, категории товара, загруженности склада и выбранного маршрута."
  },
  {
    question: "Можно ли вернуть товар?",
    answer:
      "Если товар еще не отправлен со склада в Китае, мы поможем оформить возврат по правилам площадки. После международной отправки возврат зависит от категории и состояния товара."
  },
  {
    question: "Какие способы оплаты доступны?",
    answer:
      "Можно оплатить переводом на карту, по СБП или по реквизитам. Менеджер заранее пришлет итоговую сумму и детали оплаты."
  },
  {
    question: "Какова комиссия сервиса?",
    answer:
      "Базовая комиссия составляет 10% от стоимости товара в рублях. Она всегда показывается отдельной строкой в расчете."
  },
  {
    question: "Можно ли выкупить брендовые вещи?",
    answer:
      "Да, мы работаем с одеждой, обувью, сумками и аксессуарами. Перед отправкой проверяем товар и присылаем фотоотчет."
  },
  {
    question: "Как отследить заказ?",
    answer:
      "После отправки вы получите трек-номер и статус в чате. Менеджер также будет сообщать о ключевых этапах доставки."
  }
];

export const serviceIncludes: ServiceInclude[] = [
  {
    icon: ClipboardCheck,
    title: "Проверка перед оплатой",
    text: "Сверяем карточку товара, продавца, цену, размер и риски до выкупа."
  },
  {
    icon: BadgeCheck,
    title: "Контроль на складе",
    text: "Проверяем внешний вид, комплектацию, коробку и базовые признаки подлинности."
  },
  {
    icon: PackageOpen,
    title: "Упаковка под доставку",
    text: "Укрепляем посылку, чтобы обувь, техника и аксессуары доехали аккуратно."
  },
  {
    icon: MessageCircle,
    title: "Менеджер в чате",
    text: "Отвечаем в Telegram и WhatsApp, присылаем статусы, фото и трек-номер."
  }
];
