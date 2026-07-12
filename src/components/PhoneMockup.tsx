"use client";

import { ArrowRight, Check, UserRound } from "lucide-react";
import Image from "next/image";

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function PhoneMockup() {
  return (
    <div className="absolute left-1/2 top-8 h-[580px] w-[292px] -translate-x-1/2 rounded-[44px] bg-slate-950 p-3 shadow-phone md:top-12 md:h-[610px] md:w-[306px]">
      <div className="relative h-full overflow-hidden rounded-[34px] bg-soft">
        <div className="absolute left-1/2 top-2 z-20 h-7 w-28 -translate-x-1/2 rounded-full bg-slate-950" />
        <div className="flex items-center justify-between px-6 pb-3 pt-5 text-[12px] font-semibold text-ink">
          <span>8:01</span>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm border border-ink/70" />
            <span className="h-2.5 w-2 rounded-sm bg-ink" />
          </div>
        </div>
        <div className="px-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12px] text-muted">Отслеживание</p>
              <h3 className="font-manrope text-[22px] font-bold leading-7">Заказ #A18531</h3>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
              <UserRound size={19} className="text-primary" />
            </div>
          </div>

          <div className="mt-6 flex items-center">
            {["Выкуп", "Склад", "Проверка", "В пути", "РФ"].map((step, index) => (
              <div key={step} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold",
                      index <= 3 ? "bg-primary text-white" : "bg-white text-muted"
                    )}
                  >
                    {index < 3 ? <Check size={14} /> : index + 1}
                  </div>
                  <span className={cn("text-[10px]", index === 3 ? "font-semibold text-primary" : "text-muted")}>
                    {step}
                  </span>
                </div>
                {index < 4 ? <div className={cn("mb-5 h-[2px] flex-1", index < 3 ? "bg-primary" : "bg-line")} /> : null}
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[24px] bg-white p-4 shadow-card">
            <div className="relative h-40 overflow-hidden rounded-[18px] bg-slate-100">
              <Image
                src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&q=80"
                alt="Кроссовки Nike Air Jordan"
                fill
                sizes="250px"
                className="object-cover"
                priority
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[14px] font-semibold leading-5">Nike Air Jordan 1 Retro High OG</p>
                <p className="mt-1 text-[13px] text-muted">Poizon • размер 42</p>
              </div>
              <span className="rounded-full bg-cyan/10 px-3 py-1 text-[13px] font-semibold text-cyan">¥890</span>
            </div>
          </div>

          <div className="mt-4 rounded-[22px] bg-white p-4 shadow-card">
            <div className="grid gap-3 text-[13px]">
              <div className="flex justify-between gap-4">
                <span className="text-muted">Трек-номер</span>
                <span className="font-semibold">1TR-6942-CN</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted">Статус</span>
                <span className="font-semibold text-primary">Товар в пути</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted">Транспорт</span>
                <span className="font-semibold">Китай → РФ</span>
              </div>
            </div>
            <button className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-[14px] font-medium text-white transition hover:bg-primary-hover">
              Открыть на 1Track
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
