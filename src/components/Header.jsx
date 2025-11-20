import { useState } from "react";
import FullLogo from "/full-logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="w-full fixed top-0 left-0 z-50 
      bg-gradient-to-br from-[#8B4CFF] via-[#5A2DFF] via-[#4B6FFF] to-[#0B0C17]
      backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-2 h-20 flex items-center justify-between">
        {/* Logo */}
              <div className="flex items-center gap-3 cursor-pointer">
                  <a href="/">
          <img
            src={FullLogo}
            alt="Nexora Digital Logo"
            className="w-56 select-none "
                      />
                      </a>
        </div>

        {/* Desktop Menu */}
       <nav className="hidden md:flex items-center gap-10">
  <a className="text-gray-200 hover:text-white font-inter transition" href="/">Home</a>
  <a className="text-gray-200 hover:text-white font-inter transition" href="/services">Services</a>
  <a className="text-gray-200 hover:text-white font-inter transition" href="/portfolio">Portfolio</a>
  <a className="text-gray-200 hover:text-white font-inter transition" href="/about">About</a>
  <a className="text-gray-200 hover:text-white font-inter transition" href="/contact">Contact</a>

  <a
    href="/pricing"
    className="px-4 py-2 rounded-md text-sm font-inter 
      bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-white 
      hover:opacity-90 transition"
  >
    Pricing
  </a>
</nav>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0B0C1C]/95 px-6 pb-4 border-t border-white/10">
          <a
            className="block py-3 text-gray-200 hover:text-white font-inter transition"
            href="#home"
          >
            Home
          </a>
          <a
            className="block py-3 text-gray-200 hover:text-white font-inter transition"
            href="#services"
          >
            Services
          </a>
          <a
            className="block py-3 text-gray-200 hover:text-white font-inter transition"
            href="#portfolio"
          >
            Portfolio
          </a>
          <a
            className="block py-3 text-gray-200 hover:text-white font-inter transition"
            href="#about"
          >
            About
          </a>
          <a
            className="block py-3 text-gray-200 hover:text-white font-inter transition"
            href="#contact"
          >
            Contact
          </a>

          <a
            href="#pricing"
            className="block mt-3 px-4 py-3 rounded-md text-sm font-inter 
              bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] 
              text-white text-center hover:opacity-90 transition"
          >
            Pricing
          </a>
        </div>
      )}
    </header>
  );
}
