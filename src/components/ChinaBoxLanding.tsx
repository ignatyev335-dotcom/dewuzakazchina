"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Box,
  Calculator,
  Check,
  ChevronDown,
  Headphones,
  HeartHandshake,
  Menu,
  MessageCircle,
  Minus,
  PackageCheck,
  Plane,
  Plus,
  Smartphone,
  Sparkles,
  Star,
  X
} from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { z } from "zod";
import { calculateOrder, calculationSettings, formatRub, type CalculationResult } from "@/lib/calculate";
import { benefits, categories, cities, faqs, platforms, reviews, serviceIncludes, stats, steps } from "@/lib/content";
import { PhoneMockup } from "./PhoneMockup";

const leadSchema = z.object({
  name: z.string().min(2, "Укажите имя"),
  contact: z.string().min(5, "Укажите телефон или Telegram"),
  comment: z.string().optional()
});

type LeadForm = z.infer<typeof leadSchema>;

type CalculatorFormState = {
  link: string;
  platform: string;
  cost: string;
  city: string;
};

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://chinabox.ru/#organization",
        name: "ChinaBox",
        url: "https://chinabox.ru",
        logo: "https://chinabox.ru/icon",
        sameAs: ["https://t.me/chinabox", "https://wa.me/79000000000"]
      },
      {
        "@type": "Service",
        "@id": "https://chinabox.ru/#service",
        name: "Доставка товаров из Китая в Россию",
        provider: {
          "@id": "https://chinabox.ru/#organization"
        },
        areaServed: "RU",
        serviceType: "Выкуп, проверка и доставка товаров из Китая",
        offers: {
          "@type": "Offer",
          priceCurrency: "RUB",
          availability: "https://schema.org/InStock"
        }
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd)
      }}
    />
  );
}

function buildLeadComment(calcResult: CalculationResult | null, calcForm: CalculatorFormState) {
  if (!calcResult) {
    return "";
  }

  const rows = [
    `Площадка: ${calcForm.platform}`,
    `Город: ${calcForm.city}`,
    `Стоимость: ¥${calcForm.cost}`,
    `Итого: ${formatRub(calcResult.total)}`,
    `Срок: ${calcResult.days}`
  ];

  if (calcForm.link.trim()) {
    rows.unshift(`Ссылка: ${calcForm.link.trim()}`);
  }

  return rows.join("\n");
}

export function ChinaBoxLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState("");
  const [leadInitialName, setLeadInitialName] = useState("");
  const [calcResult, setCalcResult] = useState<CalculationResult | null>(null);
  const [calcForm, setCalcForm] = useState<CalculatorFormState>({
    link: "",
    platform: "Poizon",
    cost: "890",
    city: "Москва"
  });
  const [openFaq, setOpenFaq] = useState(0);

  const openLeadModal = (context: string, initialName = "") => {
    setModalContext(context);
    setLeadInitialName(initialName);
    setModalOpen(true);
  };

  const submitCalculation = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cost = Number(calcForm.cost);

    if (!Number.isFinite(cost) || cost <= 0) {
      toast.error("Введите стоимость товара в юанях");
      return;
    }

    setCalcResult(calculateOrder(cost, calcForm.city));
    toast.success("Расчет готов");
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen overflow-hidden bg-white text-ink">
      <Toaster richColors position="top-center" />
      <StructuredData />
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onLead={() => openLeadModal("Заявка из меню")}
      />
      <Hero onCalc={() => document.getElementById("calculator")?.scrollIntoView()} onLead={() => openLeadModal("Заявка из hero")} />
      <Benefits />
      <HowItWorks />
      <Categories />
      <CalculatorSection
        calcForm={calcForm}
        setCalcForm={setCalcForm}
        calcResult={calcResult}
        onSubmit={submitCalculation}
        onOrder={() => openLeadModal("Оформление после расчета")}
      />
      <ServiceScope />
      <Stats />
      <Reviews />
      <Faq openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <FinalCta onLead={(name) => openLeadModal("Финальный CTA", name)} />
      <Footer />
      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        context={modalContext}
        initialName={leadInitialName}
        calcResult={calcResult}
        calcForm={calcForm}
      />
      </main>
    </MotionConfig>
  );
}

function Header({
  menuOpen,
  setMenuOpen,
  onLead
}: {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  onLead: () => void;
}) {
  const links = [
    ["Как это работает", "#how"],
    ["Отзывы", "#reviews"],
    ["FAQ", "#faq"],
    ["Контакты", "#contacts"]
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur-xl">
      <div className="container-page flex h-[76px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 text-[14px] font-medium text-slate-600 lg:flex">
          {links.map(([label, href]) => (
            <a key={label} className="transition hover:text-primary" href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="sm" showArrow={false} onClick={onLead}>
            Telegram
          </Button>
          <Button variant="primary" size="sm" onClick={onLead}>
            Оставить заявку
          </Button>
        </div>
        <button
          type="button"
          aria-label="Открыть меню"
          className="focus-ring flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-white text-ink lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <div className="container-page flex flex-col gap-3 py-5">
              {links.map(([label, href]) => (
                <a
                  key={label}
                  className="rounded-2xl px-3 py-3 text-[16px] font-medium text-ink hover:bg-soft"
                  href={href}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <Button
                variant="primary"
                onClick={() => {
                  setMenuOpen(false);
                  onLead();
                }}
              >
                Оставить заявку
              </Button>
              <Button
                variant="ghost"
                showArrow={false}
                onClick={() => {
                  setMenuOpen(false);
                  onLead();
                }}
              >
                Написать в Telegram
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-primary shadow-lg shadow-primary/25">
        <Box className="text-white" size={28} strokeWidth={2.4} />
        <span className="absolute left-3 top-4 h-[2px] w-6 rotate-45 rounded-full bg-white/70" />
        <span className="absolute bottom-4 right-3 h-[2px] w-5 -rotate-45 rounded-full bg-white/70" />
      </div>
      <div>
        <div className={cn("font-manrope text-[28px] font-extrabold leading-7", light ? "text-white" : "text-ink")}>
          ChinaBox
        </div>
        <div className={cn("text-[13px] leading-5", light ? "text-white/70" : "text-muted")}>
          Доставка из Китая
        </div>
      </div>
    </div>
  );
}

function Hero({ onCalc, onLead }: { onCalc: () => void; onLead: () => void }) {
  return (
    <section className="relative bg-gradient-to-b from-white to-soft py-12 md:py-16 lg:py-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_560px]">
        <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium text-slate-600 shadow-sm">
            <PackageCheck size={18} className="text-primary" />
            Доставка товаров из Китая в Россию
          </div>
          <h1 className="max-w-[720px] font-manrope text-[40px] font-extrabold leading-[48px] tracking-normal text-ink md:text-[52px] md:leading-[60px]">
            Заказ и доставка товаров в РФ из{" "}
            <span className="text-cyan">Poizon</span>,{" "}
            <span className="text-orange">Goofish</span> и{" "}
            <span className="text-[#EF4444]">Pinduoduo</span>
          </h1>
          <p className="mt-6 max-w-[600px] text-[16px] leading-[24px] text-slate-600">
            Покупайте с Poizon, Goofish, Pinduoduo и быстро доставляйте в любой город России. Выкупим, проверим, пришлем фотоотчет и аккуратно упакуем заказ.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="primary" onClick={onCalc}>
              Рассчитать стоимость
            </Button>
            <Button variant="secondary" onClick={onLead}>
              Оставить заявку
            </Button>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {["А", "Д", "М", "К"].map((item, index) => (
                  <div
                    key={item}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-primary text-[13px] font-semibold text-white shadow-sm"
                    style={{ backgroundColor: ["#2563EB", "#00C2B8", "#FFA000", "#10B981"][index] }}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <span className="text-[14px] leading-5 text-slate-600">Более 5 000 клиентов доверяют нам</span>
            </div>
            <div className="flex items-center gap-2 text-[14px] leading-5 text-slate-600">
              <span className="font-semibold text-ink">4.9</span>
              <span className="flex text-orange">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" />
                ))}
              </span>
              средний рейтинг сервиса
            </div>
          </div>
        </motion.div>
        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="relative mx-auto h-[620px] w-full max-w-[560px] md:h-[660px]"
    >
      <FloatingCard className="left-0 top-20 w-40 rotate-[-8deg]" delay={0}>
        <div className="flex items-center gap-2">
          <Box size={20} className="text-primary" />
          <span className="text-[13px] font-semibold">ChinaBox</span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-full bg-success/10 px-3 py-2 text-[12px] font-semibold text-success">
          <Sparkles size={14} />
          Проверено
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <span className="h-9 rounded-lg bg-primary/10" />
          <span className="h-9 rounded-lg bg-cyan/10" />
          <span className="h-9 rounded-lg bg-orange/10" />
          <span className="h-9 rounded-lg bg-slate-100" />
        </div>
      </FloatingCard>

      <FloatingCard className="right-4 top-28 w-36 rotate-[7deg]" delay={0.2}>
        <div className="relative h-20 overflow-hidden rounded-2xl bg-soft">
          <Image
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=400&q=80"
            alt="Кроссовок Jordan"
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>
        <p className="mt-3 text-[13px] font-semibold">Jordan High</p>
        <p className="text-[12px] text-muted">¥890</p>
      </FloatingCard>

      <FloatingCard className="bottom-24 left-2 w-44 rotate-[5deg]" delay={0.35}>
        <div className="relative h-24 overflow-hidden rounded-2xl bg-soft">
          <Image
            src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=400&q=80"
            alt="Голубая худи"
            fill
            sizes="176px"
            className="object-cover"
          />
        </div>
        <p className="mt-3 text-[13px] font-semibold">Supreme hoodie</p>
      </FloatingCard>

      <FloatingCard className="bottom-14 right-2 w-36 rotate-[-6deg]" delay={0.48}>
        <div className="relative h-20 overflow-hidden rounded-2xl bg-soft">
          <Image
            src="https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=400&q=80"
            alt="Черная кепка"
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>
        <p className="mt-3 text-[13px] font-semibold">Черная кепка</p>
      </FloatingCard>

      <FloatingCard className="right-0 top-[430px] w-40 rotate-[8deg]" delay={0.6}>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan/10 text-cyan">
            <Headphones size={22} />
          </div>
          <div>
            <p className="text-[13px] font-semibold">Аксессуары</p>
            <p className="text-[12px] text-muted">часы и аудио</p>
          </div>
        </div>
      </FloatingCard>

      <div className="absolute left-16 top-[108px] h-[430px] w-[390px] rounded-[50%] border border-dashed border-primary/20" />

      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-2 top-2 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-primary shadow-card"
      >
        <Plane size={17} />
        Китай → РФ
      </motion.div>

      <PhoneMockup />
    </motion.div>
  );
}

function FloatingCard({
  className,
  delay,
  children
}: {
  className: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, delay, ease: "easeInOut" }}
      className={cn("absolute z-10 rounded-[20px] bg-white p-4 shadow-lift", className)}
    >
      {children}
    </motion.div>
  );
}

function Benefits() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <SectionHeader title="Почему выбирают ChinaBox" text="Весь путь покупки из Китая под контролем: от ссылки на товар до получения посылки в вашем городе." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {benefits.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="rounded-[20px] bg-soft p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
            >
              <div className={cn("mb-5 flex h-12 w-12 items-center justify-center rounded-full", item.color)}>
                <item.icon size={24} />
              </div>
              <h3 className="font-manrope text-[20px] font-bold leading-7">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-5 text-slate-600">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="bg-soft py-16 md:py-20">
      <div className="container-page">
        <SectionHeader title="Как это работает" text="Четыре понятных шага без лишних переписок, скрытых платежей и ручных пересчетов." />
        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="relative rounded-[20px] bg-white p-8 shadow-card">
              {index < steps.length - 1 ? (
                <div className="absolute -right-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-primary lg:flex">
                  <ArrowRight size={18} />
                </div>
              ) : null}
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-[20px] font-bold text-white">
                  {index + 1}
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan/10 text-cyan">
                  <step.icon size={24} />
                </div>
              </div>
              <h3 className="font-manrope text-[22px] font-bold leading-7">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-6 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section id="categories" className="py-16 md:py-20">
      <div className="container-page">
        <SectionHeader title="Популярные категории" text="Выкупаем самые востребованные товары с китайских площадок и помогаем подобрать безопасный вариант." />
        <div className="mt-10 grid auto-cols-[240px] grid-flow-col gap-6 overflow-x-auto pb-3 md:grid-flow-row md:grid-cols-3 md:overflow-visible lg:grid-cols-6">
          {categories.map((category) => (
            <article
              key={category.title}
              className="group overflow-hidden rounded-[20px] bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden bg-soft">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 240px, 220px"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between p-5">
                <h3 className="font-manrope text-[18px] font-bold">{category.title}</h3>
                <ArrowRight size={18} className="text-primary transition group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CalculatorSection({
  calcForm,
  setCalcForm,
  calcResult,
  onSubmit,
  onOrder
}: {
  calcForm: CalculatorFormState;
  setCalcForm: React.Dispatch<React.SetStateAction<CalculatorFormState>>;
  calcResult: CalculationResult | null;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onOrder: () => void;
}) {
  const rows = useMemo(
    () =>
      calcResult
        ? [
            ["Товар", calcResult.itemRUB],
            ["Комиссия", calcResult.commission],
            ["Доставка", calcResult.delivery]
          ]
        : [],
    [calcResult]
  );

  return (
    <section id="calculator" className="bg-soft py-16 md:py-20">
      <div className="container-page">
        <SectionHeader title="Рассчитайте стоимость вашего заказа" text="Укажите площадку, цену в юанях и город доставки. Итог покажем сразу на странице." />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <form onSubmit={onSubmit} className="rounded-[24px] bg-white p-6 shadow-card md:p-8">
            <div className="mb-6 grid gap-3 sm:grid-cols-3">
              <CalcMeta label="Курс" value={`¥1 = ${calculationSettings.rate} ₽`} />
              <CalcMeta label="Комиссия" value={`${calculationSettings.commissionPercent}%`} />
              <CalcMeta label="Доставка" value={`от ${formatRub(1990)}`} />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Ссылка на товар" className="md:col-span-2">
                <input
                  className="input"
                  placeholder="https://..."
                  value={calcForm.link}
                  onChange={(event) => setCalcForm((prev) => ({ ...prev, link: event.target.value }))}
                />
              </Field>
              <Field label="Площадка">
                <Select value={calcForm.platform} onChange={(value) => setCalcForm((prev) => ({ ...prev, platform: value }))} options={platforms} />
              </Field>
              <Field label="Стоимость в юанях (¥)">
                <input
                  className="input"
                  type="number"
                  min="1"
                  placeholder="Например: 890"
                  value={calcForm.cost}
                  onChange={(event) => setCalcForm((prev) => ({ ...prev, cost: event.target.value }))}
                />
              </Field>
              <Field label="Город доставки" className="md:col-span-2">
                <Select value={calcForm.city} onChange={(value) => setCalcForm((prev) => ({ ...prev, city: value }))} options={cities} />
              </Field>
            </div>
            <Button className="mt-6 w-full justify-center" variant="primary" type="submit">
              Получить расчет
            </Button>
            <p className="mt-4 text-[14px] leading-5 text-muted">
              Никаких скрытых платежей. Итоговая стоимость фиксируется до оплаты.
            </p>
          </form>

          <div className="rounded-[24px] bg-white p-6 shadow-card md:p-8">
            {calcResult ? (
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                    <BadgeCheck size={24} />
                  </div>
                  <div>
                    <p className="text-[14px] text-muted">Предварительный расчет</p>
                    <h3 className="font-manrope text-[22px] font-bold leading-7">Итого к оплате</h3>
                  </div>
                </div>
                <div className="rounded-[20px] bg-primary p-6 text-white">
                  <p className="text-[14px] text-white/75">Срок доставки: {calcResult.days}</p>
                  <p className="mt-2 font-manrope text-[40px] font-extrabold leading-[48px]">{formatRub(calcResult.total)}</p>
                </div>
                <div className="mt-6 grid gap-3">
                  {rows.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between rounded-2xl border border-line px-4 py-3">
                      <span className="text-[15px] text-muted">{label}</span>
                      <span className="font-semibold text-ink">{formatRub(Number(value))}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl bg-soft p-4 text-[14px] leading-5 text-muted">
                  Расчет сделан по курсу {calculationSettings.rate} ₽ за ¥1. Комиссия сервиса{" "}
                  {calculationSettings.commissionPercent}% уже включена отдельной строкой.
                </div>
                <Button className="mt-6 w-full justify-center" variant="primary" onClick={onOrder}>
                  Оформить заказ
                </Button>
              </div>
            ) : (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-[20px] border border-dashed border-line bg-soft p-8 text-center">
                <Calculator size={42} className="text-primary" />
                <h3 className="mt-5 font-manrope text-[22px] font-bold leading-7">Расчет появится здесь</h3>
                <p className="mt-3 max-w-[360px] text-[16px] leading-6 text-muted">
                  Заполните форму, и мы покажем товар, комиссию, доставку, общий итог и срок.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function CalcMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-soft px-4 py-3">
      <div className="text-[12px] font-medium uppercase tracking-normal text-muted">{label}</div>
      <div className="mt-1 font-manrope text-[18px] font-bold leading-6 text-ink">{value}</div>
    </div>
  );
}

function ServiceScope() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <div className="grid gap-8 rounded-[28px] border border-line bg-white p-6 shadow-card md:p-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan/10 px-4 py-2 text-[14px] font-medium text-cyan">
              <BadgeCheck size={18} />
              Полный цикл сервиса
            </div>
            <h2 className="mt-5 font-manrope text-[32px] font-extrabold leading-10 text-ink">
              Берем на себя весь путь от ссылки до посылки
            </h2>
            <p className="mt-4 text-[16px] leading-6 text-muted">
              Вы отправляете товар, мы проверяем площадку, выкупаем, контролируем склад, упаковываем и сопровождаем доставку до вашего города.
            </p>
            <div className="mt-6 grid gap-3 text-[14px] leading-5 text-slate-600">
              <div className="flex items-center gap-3">
                <Check size={18} className="text-success" />
                Фиксируем итоговую стоимость до оплаты
              </div>
              <div className="flex items-center gap-3">
                <Check size={18} className="text-success" />
                Присылаем фотоотчет со склада в Китае
              </div>
              <div className="flex items-center gap-3">
                <Check size={18} className="text-success" />
                Даем трек и статусы по маршруту Китай → РФ
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {serviceIncludes.map((item) => (
              <article key={item.title} className="rounded-[20px] bg-soft p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <item.icon size={23} />
                </div>
                <h3 className="font-manrope text-[20px] font-bold leading-7">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-5 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-14">
      <div className="container-page grid gap-4 rounded-[24px] bg-ink p-6 text-white md:grid-cols-4 md:p-8">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-[18px] border border-white/10 bg-white/5 p-6">
            <div className="font-manrope text-[32px] font-extrabold leading-10">{value}</div>
            <p className="mt-1 text-[14px] leading-5 text-white/70">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-16 md:py-20">
      <div className="container-page">
        <SectionHeader title="Отзывы клиентов" text="Реальные сценарии заказов: кроссовки, одежда, электроника и аксессуары." />
        <div className="mt-10 grid auto-cols-[310px] grid-flow-col gap-6 overflow-x-auto pb-3 lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible">
          {reviews.map((review, index) => (
            <article key={review.name} className="relative rounded-[20px] bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-[16px] font-bold text-white">
                  {review.name[0]}
                </div>
                <div>
                  <h3 className="font-manrope text-[18px] font-bold">{review.name}</h3>
                  <p className="text-[14px] text-muted">{review.city}</p>
                </div>
              </div>
              <div className="mt-5 flex text-orange">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 text-[16px] leading-6 text-slate-600">{review.text}</p>
              <div className="mt-6 flex items-end justify-between gap-4">
                <span className="text-[13px] font-medium text-primary">Заказ #{index + 18421}</span>
                <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-soft">
                  <Image src={review.product} alt="Фото купленного товара" fill sizes="80px" className="object-cover" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({
  openFaq,
  setOpenFaq
}: {
  openFaq: number;
  setOpenFaq: (index: number) => void;
}) {
  return (
    <section id="faq" className="bg-soft py-16 md:py-20">
      <div className="container-page max-w-[900px]">
        <SectionHeader title="FAQ" text="Короткие ответы на вопросы, которые чаще всего задают перед первым заказом." />
        <div className="mt-10 rounded-[24px] bg-white p-2 shadow-card">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={faq.question} className="border-b border-line last:border-0">
                <button
                  id={buttonId}
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="font-manrope text-[18px] font-bold leading-7">{faq.question}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft text-primary">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                    >
                      <p className="px-5 pb-5 text-[16px] leading-6 text-slate-600">{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ onLead }: { onLead: (name: string) => void }) {
  const [name, setName] = useState("");

  return (
    <section className="py-16 md:py-20">
      <div className="container-page overflow-hidden rounded-[28px] bg-primary p-6 text-white shadow-lift md:p-10 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex items-center gap-5">
            <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-[24px] bg-white/12 md:flex">
              <Box size={48} />
            </div>
            <div>
              <Logo light />
              <h2 className="mt-7 font-manrope text-[32px] font-extrabold leading-10">Готовы сделать заказ?</h2>
              <p className="mt-3 text-[16px] leading-6 text-white/75">
                Оставьте имя, и менеджер поможет рассчитать покупку с Poizon, Goofish или Pinduoduo.
              </p>
            </div>
          </div>
          <div className="rounded-[22px] bg-white p-4 md:p-5">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <input
                className="input"
                placeholder="Ваше имя"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <Button
                variant="primary"
                onClick={() => {
                  toast.success("Заявка подготовлена");
                  onLead(name);
                }}
              >
                Отправить заявку
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-muted">
              <span>Быстрый ответ</span>
              <span>•</span>
              <span>Персональный менеджер</span>
              <span>•</span>
              <span>Без обязательств</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contacts" className="border-t border-line bg-white py-12">
      <div className="container-page grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 text-[15px] leading-6 text-muted">
            Полный цикл заказа и доставки товаров из Китая в любой город России.
          </p>
        </div>
        <FooterColumn
          title="Навигация"
          items={[
            { label: "Как это работает", href: "#how" },
            { label: "Категории", href: "#categories" },
            { label: "Калькулятор", href: "#calculator" },
            { label: "Отзывы", href: "#reviews" }
          ]}
        />
        <FooterColumn
          title="Покупателям"
          items={[
            { label: "Политика", href: "#faq" },
            { label: "Возврат", href: "#faq" },
            { label: "Оплата", href: "#faq" },
            { label: "Доставка", href: "#faq" }
          ]}
        />
        <div>
          <h3 className="font-manrope text-[18px] font-bold">Контакты</h3>
          <div className="mt-4 grid gap-3 text-[15px] text-muted">
            <a className="hover:text-primary" href="https://t.me/" target="_blank" rel="noreferrer">
              Telegram: @chinabox
            </a>
            <a className="hover:text-primary" href="https://wa.me/" target="_blank" rel="noreferrer">
              WhatsApp: +7 900 000-00-00
            </a>
            <span>Ежедневно 24/7</span>
          </div>
          <div className="mt-5 flex gap-3">
            {[MessageCircle, Smartphone, HeartHandshake].map((Icon, index) => (
              <span key={index} className="flex h-10 w-10 items-center justify-center rounded-full bg-soft text-primary">
                <Icon size={19} />
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-line pt-6 text-[14px] text-muted">
        © 2024-2026 ChinaBox. Все права защищены.
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h3 className="font-manrope text-[18px] font-bold">{title}</h3>
      <div className="mt-4 grid gap-3 text-[15px] text-muted">
        {items.map((item) => (
          <a key={item.label} className="hover:text-primary" href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function LeadModal({
  open,
  onClose,
  context,
  initialName,
  calcResult,
  calcForm
}: {
  open: boolean;
  onClose: () => void;
  context: string;
  initialName: string;
  calcResult: CalculationResult | null;
  calcForm: CalculatorFormState;
}) {
  const [success, setSuccess] = useState(false);
  const modalTitleId = "lead-modal-title";
  const modalDescId = "lead-modal-description";
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<LeadForm>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: initialName,
      contact: "",
      comment: buildLeadComment(calcResult, calcForm)
    }
  });

  useEffect(() => {
    if (open) {
      reset({
        name: initialName,
        contact: "",
        comment: buildLeadComment(calcResult, calcForm)
      });
      setSuccess(false);
    }
  }, [calcForm, calcResult, initialName, open, reset]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSuccess(false);
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open]);

  const onSubmit = (data: LeadForm) => {
    const lead = {
      ...data,
      context,
      createdAt: new Date().toISOString()
    };

    try {
      const savedLeads = JSON.parse(window.localStorage.getItem("chinabox-leads") || "[]") as Array<typeof lead>;
      window.localStorage.setItem("chinabox-leads", JSON.stringify([lead, ...savedLeads].slice(0, 50)));
    } catch {
      window.localStorage.setItem("chinabox-leads", JSON.stringify([lead]));
    }

    setSuccess(true);
    toast.success("Заявка отправлена");
    reset();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSuccess(false);
              onClose();
            }
          }}
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 18, opacity: 0, scale: 0.98 }}
            className="relative w-full max-w-[520px] rounded-[28px] bg-white p-6 shadow-2xl md:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
            aria-describedby={modalDescId}
          >
            <button
              type="button"
              aria-label="Закрыть"
              className="focus-ring absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink"
              onClick={() => {
                setSuccess(false);
                onClose();
              }}
            >
              <X size={20} />
            </button>

            {success ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                  <Check size={32} />
                </div>
                <h2 id={modalTitleId} className="mt-6 font-manrope text-[32px] font-extrabold leading-10">
                  Заявка отправлена
                </h2>
                <p id={modalDescId} className="mt-3 text-[16px] leading-6 text-muted">
                  Менеджер свяжется с вами в течение 15 минут.
                </p>
                <Button
                  className="mx-auto mt-7"
                  variant="primary"
                  showArrow={false}
                  onClick={() => {
                    setSuccess(false);
                    onClose();
                  }}
                >
                  Хорошо
                </Button>
              </div>
            ) : (
              <>
                <div className="pr-12">
                  <p className="text-[14px] font-medium text-primary">{context || "Заявка ChinaBox"}</p>
                  <h2 id={modalTitleId} className="mt-2 font-manrope text-[32px] font-extrabold leading-10">
                    Оставить заявку
                  </h2>
                  <p id={modalDescId} className="mt-3 text-[16px] leading-6 text-muted">
                    Напишите, куда удобнее связаться. Комментарий можно оставить пустым.
                  </p>
                </div>
                <form className="mt-7 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                  <Field label="Имя" error={errors.name?.message}>
                    <input className="input" placeholder="Александр" autoFocus aria-invalid={Boolean(errors.name)} {...register("name")} />
                  </Field>
                  <Field label="Телефон / Telegram" error={errors.contact?.message}>
                    <input className="input" placeholder="+7 или @username" aria-invalid={Boolean(errors.contact)} {...register("contact")} />
                  </Field>
                  <Field label="Комментарий">
                    <textarea className="input min-h-[112px] resize-none py-3" placeholder="Ссылка на товар, город, пожелания" {...register("comment")} />
                  </Field>
                  <Button className="justify-center" variant="primary" type="submit">
                    Отправить заявку
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function SectionHeader({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      <h2 className="font-manrope text-[32px] font-extrabold leading-10 text-ink">{title}</h2>
      <p className="mt-3 text-[16px] leading-6 text-muted">{text}</p>
    </div>
  );
}

function Button({
  children,
  variant,
  size = "md",
  showArrow = true,
  className,
  type = "button",
  onClick
}: {
  children: React.ReactNode;
  variant: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl text-[16px] font-medium leading-5 transition-all duration-200 hover:scale-[1.02]",
        size === "sm" ? "px-5 py-3" : "px-8 py-4",
        variant === "primary" && "bg-primary text-white hover:bg-primary-hover",
        variant === "secondary" && "border border-primary bg-white text-primary hover:bg-slate-50",
        variant === "ghost" && "bg-transparent px-3 text-primary hover:bg-primary/5 hover:underline",
        className
      )}
    >
      {children}
      {showArrow ? <ArrowRight size={20} /> : null}
    </button>
  );
}

function Field({
  label,
  error,
  className,
  children
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("grid gap-2", className)}>
      <span className="text-[14px] font-medium leading-5 text-ink">{label}</span>
      {children}
      {error ? <span className="text-[13px] text-[#EF4444]">{error}</span> : null}
    </label>
  );
}

function Select({
  value,
  onChange,
  options
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div className="relative">
      <select className="input appearance-none pr-11" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
    </div>
  );
}
