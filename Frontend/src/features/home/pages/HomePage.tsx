import Hero from "../components/Hero";
import { useNavigate } from "react-router-dom";
import LoginForm from "../../auth/components/LoginForm";
import Navbar from "../../../components/common/Navbar";
import Footer from "../../../components/common/Footer";

export default function HomePage() {
  const accentColor = {
    primary: "#2563eb",
    secondary: "#10b981",
    from: "#2563eb",
    via: "#3b82f6",
    to: "#8b5cf6",
    glow: "#2563eb",
  };

  const navigate = useNavigate();

  return (
    <>
      <Navbar
        onLogin={() => navigate("/login")}
        onGetStarted={() => navigate("/register")}
      />

      <main>
        <Hero
          accentColor={accentColor}
          onLogin={() => navigate("/register")}
          onNavigate={(page) => console.log(page)}
        />
      </main>

      <Footer/>
    </>
  );
}
