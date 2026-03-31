import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const names = ["Coinbase", "Binance", "OpenSea", "Polygon", "a16z", "Paradigm"];

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#09090b",
          color: "white",
          padding: 48,
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 24, color: "#f87171", letterSpacing: 5 }}>LEAKED DOSSIER</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 74, fontWeight: 700, lineHeight: 1.05 }}>
            <span>We are naming</span>
            <span>every major</span>
            <span>player in Web3</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {names.map((name) => (
            <div
              key={name}
              style={{
                border: "1px solid #3f3f46",
                borderRadius: 999,
                padding: "10px 20px",
                fontSize: 28,
                opacity: 0.85,
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
