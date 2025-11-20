import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <div className="w-full overflow-hidden">

      {/* ---------------------------------------- */}
      {/* 1️⃣ HERO SECTION */}
      {/* ---------------------------------------- */}
      <section
        id="home"
        className="w-full min-h-screen relative overflow-hidden bg-[#0A0C1C] flex items-center pt-32"
      >
        {/* FLOATING GRADIENT BLOBS */}
        <div className="absolute -top-40 left-0 w-[500px] h-[500px] bg-[#8B4CFF55] blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-0 w-[450px] h-[450px] bg-[#4B6FFF55] blur-[150px] rounded-full animate-pulse"></div>

        {/* MOVING SPOTLIGHT */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2, x: [0, 50, -50, 0], y: [0, -30, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute w-[500px] h-[500px] bg-gradient-to-b from-[#ffffff33] to-transparent blur-[100px] rounded-full"
        />

        {/* HERO CONTENT */}
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* LEFT TEXT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-6xl md:text-7xl font-outfit font-semibold text-white leading-tight">
              We Create  
              <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">
                {" "}
                Digital Excellence
              </span>
            </h1>

            <p className="text-gray-300 font-inter text-xl mt-6 leading-relaxed">
              Nexora Digital crafts modern websites, premium designs,  
              and high-impact digital solutions that elevate your brand.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex items-center gap-5 mt-10">

              {/* Primary CTA */}
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                className="px-7 py-3 rounded-xl text-white font-inter text-lg 
                  bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF]
                  shadow-[0_0_20px_rgba(139,76,255,0.35)]
                  hover:shadow-[0_0_30px_rgba(139,76,255,0.55)]
                  flex items-center gap-2 transition"
              >
                Let’s Work Together <ArrowRight size={20} />
              </motion.a>

              {/* Secondary CTA */}
              <motion.a
                href="/portfolio"
                whileHover={{ scale: 1.05 }}
                className="px-7 py-3 rounded-xl text-lg font-inter text-white 
                  border border-white/20 bg-white/5 backdrop-blur-xl
                  hover:border-[#8B4CFF] hover:text-[#C9BFFF]
                  transition"
              >
                View Portfolio
              </motion.a>
            </div>
          </motion.div>

          {/* RIGHT SHOWCASE BOX */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#8B4CFF33] blur-[120px]"></div>

            <motion.div
              animate={{ 
                y: [0, -15, 0], 
                rotate: [0, 1.5, -1.5, 0] 
              }}
              transition={{ duration: 6, repeat: Infinity }}
              className="
                w-full h-[380px]
                bg-gradient-to-br from-[#15172A] via-[#0F1120] to-[#0A0C1C]
                border border-white/10
                rounded-3xl backdrop-blur-xl
                shadow-[0_20px_60px_rgba(0,0,0,0.45)]
                flex items-center justify-center
                text-gray-400 font-inter text-xl
              "
            >
              ⭐ Your Website — Reimagined by Nexora Digital
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------- */}
      {/* 2️⃣ WHY CHOOSE US */}
      {/* ---------------------------------------- */}
      <section className="w-full py-28 bg-[#0A0C1C] relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#8B4CFF22] blur-[180px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-center text-5xl font-outfit font-semibold text-white">
            Why <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">Choose Us?</span>
          </h2>

          <p className="text-center text-gray-400 font-inter text-lg mt-4 max-w-2xl mx-auto">
            We offer premium digital solutions built with creativity, precision, and modern technology.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
            {[
              { title: "Modern Designs", desc: "Clean, aesthetic and fully responsive UI/UX.", icon: "🎨" },
              { title: "Fast Delivery", desc: "On-time project delivery with high quality.", icon: "⚡" },
              { title: "SEO Optimized", desc: "Rank your business higher with optimized code.", icon: "🚀" },
              { title: "Client Support", desc: "Support even after project completion.", icon: "🤝" },
            ].map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, translateY: -6 }}
                className="
                  p-10 rounded-2xl 
                  bg-gradient-to-br from-[#15172A] via-[#0F1120] to-[#0A0C1C]
                  border border-white/10 backdrop-blur-xl
                  shadow-[0_10px_40px_rgba(0,0,0,0.45)]
                  hover:shadow-[0_20px_60px_rgba(139,76,255,0.25)]
                  transition text-center
                "
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-white text-2xl font-outfit mb-3">{f.title}</h3>
                <p className="text-gray-400 font-inter">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------- */}
      {/* 3️⃣ SERVICES PREVIEW */}
      {/* ---------------------------------------- */}
      <section className="w-full py-28 bg-[#0A0C1C] relative overflow-hidden">
        <div className="absolute -bottom-20 right-20 w-[500px] h-[500px] bg-[#4B6FFF22] blur-[180px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-center text-5xl font-outfit font-semibold text-white">
            Our <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">Services</span>
          </h2>

          <p className="text-center text-gray-400 font-inter text-lg mt-4 max-w-2xl mx-auto">
            We help you grow digitally with premium web development, creative design & marketing solutions.
          </p>

          {/* 3 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
            {[
              { title: "Web Development", desc: "Custom modern websites made to perform.", icon: "💻" },
              { title: "Social Media", desc: "Brand-focused content & growth strategy.", icon: "📱" },
              { title: "Branding", desc: "Logos, palettes & visual identity.", icon: "✨" },
            ].map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, translateY: -6 }}
                className="
                  p-10 rounded-2xl 
                  bg-gradient-to-br from-[#15172A] via-[#0F1120] to-[#0A0C1C]
                  border border-white/10 backdrop-blur-xl
                  shadow-[0_10px_40px_rgba(0,0,0,0.45)]
                  hover:shadow-[0_20px_60px_rgba(139,76,255,0.25)]
                  transition text-center
                "
              >
                <div className="text-5xl mb-4">{s.icon}</div>
                <h3 className="text-white text-2xl font-outfit mb-3">{s.title}</h3>
                <p className="text-gray-400 font-inter">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* View All */}
          <div className="text-center mt-12">
            <a
              href="/services"
              className="px-8 py-4 rounded-xl font-inter text-white text-lg 
                bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF]
                shadow-[0_0_25px_rgba(139,76,255,0.35)]
                hover:shadow-[0_0_35px_rgba(139,76,255,0.55)]
                transition"
            >
              View All Services →
            </a>
          </div>
        </div>
      </section>

      {/* ---------------------------------------- */}
      {/* 4️⃣ PORTFOLIO PREVIEW */}
      {/* ---------------------------------------- */}
      <section className="w-full py-28 bg-[#0A0C1C] relative overflow-hidden">
        <div className="absolute top-0 left-20 w-[500px] h-[500px] bg-[#8B4CFF22] blur-[180px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-center text-5xl font-outfit font-semibold text-white">
            Our <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">Work</span>
          </h2>

          <p className="text-center text-gray-400 font-inter text-lg mt-4 max-w-2xl mx-auto">
            A showcase of beautiful, high-performing websites and designs.
          </p>

          {/* 3 Portfolio Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.05 }}
                className="
                  h-64 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl
                  shadow-[0_10px_40px_rgba(0,0,0,0.5)]
                  hover:shadow-[0_15px_60px_rgba(139,76,255,0.35)]
                  transition flex items-center justify-center text-gray-400
                "
              >
                Project {item}
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/portfolio"
              className="px-8 py-4 rounded-xl font-inter text-white text-lg 
                bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF]
                shadow-[0_0_25px_rgba(139,76,255,0.35)]
                hover:shadow-[0_0_35px_rgba(139,76,255,0.55)]
                transition"
            >
              View Full Portfolio →
            </a>
          </div>
        </div>
          </section>
          
                <ContactForm/>
          

      {/* ---------------------------------------- */}
      {/* 5️⃣ CTA BANNER */}
      {/* ---------------------------------------- */}
      <section className="w-full py-28 bg-[#0A0C1C] relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#8B4CFF22] to-[#4B6FFF22] blur-[140px]"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl font-outfit text-white font-semibold leading-tight">
            Ready to Build Something  
            <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">
              {" "}
              Extraordinary?
            </span>
          </h2>

          <p className="text-gray-300 font-inter text-xl mt-6">
            Let’s bring your brand to life with premium design, strategy & development.
          </p>

          <div className="mt-10">
            <a
              href="/contact"
              className="
                px-10 py-4 rounded-xl 
                bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] 
                text-white font-inter text-lg
                shadow-[0_0_25px_rgba(139,76,255,0.35)]
                hover:shadow-[0_0_35px_rgba(139,76,255,0.55)]
                transition inline-block
              "
            >
              Contact Us →
            </a>
          </div>
        </div>
          </section>
          
    
          

    </div>
  );
}
