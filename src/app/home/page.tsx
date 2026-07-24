import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";

export default function HomePage() {
  return (
    <main className="home-placeholder">
      <div className="home-placeholder-card">
        <div className="home-leaf">
          <Leaf size={32} />
        </div>

        <p className="home-eyebrow">ENERVERSE ECOSYSTEM</p>

        <h1>Welcome, Explorer.</h1>

        <p>
          The Gateway transition and application routing are working
          successfully. The full EnerVerse home experience will be designed
          after the login gateway is completed.
        </p>

        <Link href="/">
          <ArrowLeft size={18} />
          Return to Gateway
        </Link>
      </div>
    </main>
  );
}