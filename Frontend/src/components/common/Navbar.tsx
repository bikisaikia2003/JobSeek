import { Menu, Send } from "lucide-react";
import Button from "../ui/Button";

interface NavbarProps {
  onLogin?: () => void;
  onGetStarted?: () => void;
}

export default function Navbar({ onLogin, onGetStarted }: NavbarProps) {
  const navLinks = ["Features", "Pricing", "About", "Contact"];

  return (
    <header className="sticky top-0 z-50 bg-[#0B1020] backdrop-blur-md border-b border-gray-200 text-white shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-full border-2 border-cyan-500 flex items-center justify-center">
            <Send className="w-5 h-5 text-cyan-500" />
          </div>

          <h2 className="text-3xl font-bold">SkillNavigate</h2>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li
              key={link}
              className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors"
            >
              {link}
            </li>
          ))}
        </ul>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" onClick={onLogin}>
            Login
          </Button>

          <Button onClick={onGetStarted}>Get Started</Button>
        </div>

        {/* Mobile Menu */}
        <button className="md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </nav>
    </header>
  );
}
