import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function AuthErrorPage() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background:
          "radial-gradient(circle at top left, rgba(165,218,127,.28), transparent 35%), #f7f8f4",
      }}
    >
      <section
        style={{
          width: "min(520px, 100%)",
          padding: "42px",
          border: "1px solid #dbe4d8",
          borderRadius: "28px",
          background: "white",
          boxShadow: "0 28px 80px rgba(23,75,43,.15)",
          textAlign: "center",
        }}
      >
        <AlertTriangle size={40} color="#9b5b25" />
        <h1 style={{ margin: "18px 0 10px", color: "#14251b" }}>
          Sign-in could not be completed
        </h1>
        <p style={{ margin: "0 0 26px", color: "#68726b", lineHeight: 1.6 }}>
          The authentication link may have expired or the provider configuration
          is incomplete. Return to the gateway and try again.
        </p>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#2f6b3c",
            fontWeight: 800,
            textDecoration: "none",
          }}
        >
          <ArrowLeft size={18} />
          Return to Gateway
        </Link>
      </section>
    </main>
  );
}
