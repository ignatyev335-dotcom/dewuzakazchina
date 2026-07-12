import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ChinaBox - доставка товаров из Китая в Россию";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F8FAFC",
          color: "#0F172A",
          fontFamily: "Arial, sans-serif",
          padding: 64
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            border: "1px solid #E2E8F0",
            borderRadius: 40,
            background: "#FFFFFF",
            padding: 56
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 88,
                height: 88,
                borderRadius: 24,
                background: "#2563EB",
                color: "#FFFFFF",
                fontSize: 44,
                fontWeight: 800
              }}
            >
              C
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 48, fontWeight: 800 }}>ChinaBox</div>
              <div style={{ fontSize: 24, color: "#64748B" }}>Доставка из Китая</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 800, letterSpacing: 0 }}>
              Заказ и доставка товаров из Poizon, Goofish и Pinduoduo
            </div>
            <div style={{ display: "flex", gap: 16, fontSize: 28, color: "#475569" }}>
              <span>Выкуп за 1 день</span>
              <span style={{ color: "#CBD5E1" }}>•</span>
              <span>Фотоотчет</span>
              <span style={{ color: "#CBD5E1" }}>•</span>
              <span>7-20 дней</span>
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
