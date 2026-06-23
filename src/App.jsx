import HIPAAAssessment from './HIPAAAssessment.jsx'

// ── Replace with your actual Etsy listing URLs before deploying ──────────────
const ETSY_FULL_KIT_URL = "https://www.etsy.com/shop/YOUR_SHOP_NAME"
const ETSY_STARTER_URL  = "https://www.etsy.com/shop/YOUR_SHOP_NAME"

function CTABanner() {
  return (
    <div style={{
      background: "linear-gradient(90deg, #0F3D3E 0%, #134E4A 100%)",
      borderTop: "2px solid #0D9488",
      padding: "28px 40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 20,
    }}>
      <div>
        <div style={{ fontSize: 10, color: "#A7F3D0", letterSpacing: 3, fontFamily: "Helvetica, sans-serif", textTransform: "uppercase", marginBottom: 6 }}>
          HIPAA Compliance Kit
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#fff", fontFamily: "Georgia, serif", marginBottom: 4 }}>
          Ready to close your compliance gaps?
        </div>
        <div style={{ fontSize: 14, color: "#D1FAE5", fontFamily: "Helvetica, sans-serif" }}>
          Get all 14 fillable PDF templates — instant download on Etsy
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a href={ETSY_FULL_KIT_URL} target="_blank" rel="noopener noreferrer" style={{
          background: "#fff", color: "#0F3D3E", textDecoration: "none", borderRadius: 8,
          padding: "12px 24px", fontSize: 13, fontWeight: 700, fontFamily: "Helvetica, sans-serif",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)", display: "inline-block",
        }}>
          Get Full Kit →
        </a>
        <a href={ETSY_STARTER_URL} target="_blank" rel="noopener noreferrer" style={{
          background: "transparent", color: "#A7F3D0", textDecoration: "none", borderRadius: 8,
          padding: "12px 24px", fontSize: 13, fontWeight: 700, fontFamily: "Helvetica, sans-serif",
          border: "1px solid #A7F3D0", display: "inline-block",
        }}>
          Starter Kit
        </a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1 }}>
        <HIPAAAssessment />
      </div>
      <CTABanner />
    </div>
  )
}
