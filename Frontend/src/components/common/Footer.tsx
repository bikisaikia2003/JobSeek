//Footer.tsx

import { Github, Linkedin, Mail, Send, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B1020] text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Brand Information */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-full border-2 border-cyan-500 flex items-center justify-center">
                <Send className="w-5 h-5 text-cyan-500" />
              </div>

              <h2 className="text-3xl font-bold">SkillNavigate</h2>
            </div>

            <p className="text-gray-400 leading-8 mb-6">
              AI-powered career navigation helping professionals map skills and
              land dream roles.
            </p>

            <p className="text-gray-400 leading-8">
              A flagship initiative of{" "}
              <span className="font-semibold text-white">
                World Industry & Academia Alliance
              </span>
              , a non-profit organization dedicated to bridging academia and
              industry.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-5">Product</h3>

            <ul className="space-y-4 text-gray-400">
              <li>Features</li>
              <li>Pricing</li>
              <li>Beta Program</li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold mb-5">Company</h3>

            <ul className="space-y-4 text-gray-400">
              <li>About</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Resource Links */}
          <div>
            <h3 className="font-semibold mb-5">Resources</h3>

            <ul className="space-y-4 text-gray-400">
              <li>Help Center</li>
              <li>FAQ</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-10" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-400">
            © 2026 SkillNavigate. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6 text-gray-400">
            <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />

            <Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />

            <Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />

            <Mail className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}
