import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import FullLogo from "/full-logo.png";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0A0C1C] pt-20 pb-10 overflow-hidden">

      {/* BG GLOWS */}
      <div className="absolute -top-20 left-0 w-[500px] h-[500px] bg-[#8B4CFF33] blur-[160px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#4B6FFF33] blur-[160px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* 1️⃣ BRAND */}
              <div>
                
                  <div className="text-3xl font-outfit font-semibold text-white lg:mt-[-60px] lg:ml-[-70px]">
                        <a href="/">
         <img
      src={FullLogo}
      alt="Nexora Digital Logo"
      className="w-82 select-none mx-auto md:mx-0 "
                          />
                          </a>
          </div>
          <p className="text-gray-400 font-inter lg:mt-[-50px]">
            Crafting premium websites, branding & digital experiences 
            that elevate your business.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6">
            {[Instagram, Facebook, Linkedin, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="p-2 rounded-full bg-white/5 border border-white/10 
                text-gray-300 hover:text-white hover:border-[#8B4CFF] 
                transition backdrop-blur-xl"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* 2️⃣ QUICK LINKS */}
        <div>
          <h3 className="text-white font-outfit text-2xl mb-5">Quick Links</h3>
          <ul className="space-y-3 text-gray-400 font-inter">
            <li><a className="hover:text-white transition" href="/">Home</a></li>
            <li><a className="hover:text-white transition" href="/services">Services</a></li>
            <li><a className="hover:text-white transition" href="/portfolio">Portfolio</a></li>
            <li><a className="hover:text-white transition" href="/about">About</a></li>
            <li><a className="hover:text-white transition" href="/contact">Contact</a></li>
          </ul>
        </div>



{/* 3️⃣ CONTACT */}
<div>
  <h3 className="text-white font-outfit text-2xl mb-5">Contact</h3>

  <ul className="space-y-4 text-gray-300 font-inter">

    {/* Email */}
    <li className="flex items-center gap-3 text-gray-400">
      <Mail size={20} className="text-gray-400" />
      <a
        href="mailto:nexoradigitaloffice@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-gray-400 transition"
      >
        nexoradigitaloffice@gmail.com
      </a>
    </li>

  {/* Phone (Combined Horizontal) */}
<li className="flex items-center gap-3 text-gray-400">
  <Phone size={20} className="text-gray-400" />

  <div className="flex items-center gap-2">
    <a
      href="tel:8949951116"
      className="hover:text-white transition"
    >
      8949951116
    </a>

    <span>/</span>

    <a
      href="tel:8875796652"
      className="hover:text-white transition"
    >
      8875796652
    </a>
  </div>
</li>


    {/* Location */}
    <li className="flex items-center gap-3 text-gray-400">
      <MapPin size={20} className="text-gray-400" />
      <a
        href="https://www.google.com/maps/place/Jaipur,+Rajasthan"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-gray-400 transition"
      >
        Jaipur, Rajasthan
      </a>
    </li>
  </ul>

  <a
    href="/contact"
    className="
      inline-block mt-6 px-6 py-3 rounded-xl 
      bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF]
      text-gray-400 font-inter shadow-[0_0_20px_rgba(139,76,255,0.4)]
      hover:shadow-[0_0_30px_rgba(139,76,255,0.6)]
      transition
    "
  >
    Work With Us →
  </a>
</div>


      </div>

      {/* COPYRIGHT BAR */}
      <div className="mt-16 pt-6 border-t border-white/10 text-center text-gray-400 font-inter text-sm">
        © {new Date().getFullYear()} Nexora Digital — All Rights Reserved.
      </div>

    </footer>
  );
}
