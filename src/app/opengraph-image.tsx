import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", background: "#fafafa", color: "#09090b" }}>
        <div style={{ fontSize: 36, color: "#52525b", marginBottom: 24 }}>Chikoma Sakala, Lusaka, Zambia</div>
        {["Software Engineer", "IT Support", "AI Enthusiast", "Digital Specialist"].map((role, i) => (
          <div key={role} style={{ fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.035em", color: i ? "#a1a1aa" : "#09090b" }}>{role}</div>
        ))}
      </div>
    ),
    size
  );
}
