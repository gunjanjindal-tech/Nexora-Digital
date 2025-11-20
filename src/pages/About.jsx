import { motion } from "framer-motion";
import {
  Users,
  Target,
  Lightbulb,
  Rocket,
  Trophy
} from "lucide-react";

export default function About() {
  return (
    <section className="w-full min-h-screen bg-[#0A0C1C] pt-28 pb-32 relative overflow-hidden">

      {/* Background Glows */}
      <div className="absolute -top-40 left-1/3 w-[600px] h-[600px] bg-[#8B4CFF22] blur-[150px] rounded-full"></div>
      <div className="absolute -bottom-40 right-1/3 w-[600px] h-[600px] bg-[#4B6FFF22] blur-[150px] rounded-full"></div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center relative z-10"
      >
        <h1 className="text-6xl font-outfit text-white font-semibold">
          About{" "}
          <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">
            Nexora Digital
          </span>
        </h1>
        <p className="text-gray-400 font-inter text-xl mt-5 max-w-3xl mx-auto">
          Building powerful brands through creativity, strategy, and modern digital experiences.
        </p>
      </motion.div>

      {/* ABOUT SECTION */}
      <div className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-1 lg:grid-cols-2 gap-14 relative z-10">

        {/* LEFT — TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="
            p-12 rounded-3xl 
            bg-gradient-to-br from-[#15172A] via-[#0F1120] to-[#0A0C1C]
            border border-white/10 
            backdrop-blur-2xl 
            shadow-[0_20px_50px_rgba(0,0,0,0.45)]
            hover:shadow-[0_20px_80px_rgba(139,76,255,0.25)]
            transition
          "
        >
          <h2 className="text-white text-3xl font-outfit mb-5">Who We Are</h2>

          <p className="text-gray-300 font-inter leading-relaxed mb-6">
            Nexora Digital is a modern digital agency committed to building premium websites,
            strong brands, and strategic online growth. We blend creativity with technology to
            deliver clean, fast, and visually stunning experiences.
          </p>

          <p className="text-gray-300 font-inter leading-relaxed mb-6">
            From web design to SEO, content strategy and social media — our goal is to help
            businesses grow, scale, and shine online with a strong digital presence.
          </p>

          <p className="text-gray-300 font-inter leading-relaxed">
            We believe in quality, performance, and long-term results — everything crafted with
            passion, strategy, and a premium touch.
          </p>
        </motion.div>

        {/* RIGHT — FEATURES */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-8"
        >
          {[
            {
              icon: <Users className="text-[#8B4CFF]" size={40} />,
              title: "Creative Team",
              desc: "A young & passionate team focused on quality and innovation.",
            },
            {
              icon: <Target className="text-[#4B6FFF]" size={40} />,
              title: "Strategic Approach",
              desc: "Every project starts with research, planning & proper execution.",
            },
            {
              icon: <Lightbulb className="text-[#8B4CFF]" size={40} />,
              title: "Unique Designs",
              desc: "Modern, clean & premium visuals that stand out from competitors.",
            },
            {
              icon: <Rocket className="text-[#4B6FFF]" size={40} />,
              title: "Growth Focused",
              desc: "Optimized for results — speed, SEO, conversions & engagement.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="
                bg-white/5 border border-white/10 backdrop-blur-xl 
                p-8 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.35)]
                hover:border-[#8B4CFF] hover:shadow-[0_20px_60px_rgba(139,76,255,0.25)]
                transition
              "
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-white font-outfit text-2xl mb-2">{item.title}</h3>
              <p className="text-gray-300 font-inter">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* MISSION SECTION */}
      <div className="max-w-6xl mx-auto px-6 mt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="
            p-14 rounded-3xl bg-white/5 border border-white/10 
            backdrop-blur-2xl 
            shadow-[0_20px_60px_rgba(0,0,0,0.45)]
            hover:shadow-[0_20px_80px_rgba(139,76,255,0.25)]
            transition
          "
        >
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="text-[#8B4CFF]">
              <Trophy size={90} />
            </div>

            <div>
              <h2 className="text-white text-4xl font-outfit mb-4">
                Our Mission
              </h2>
              <p className="text-gray-300 font-inter leading-relaxed text-lg">
                To help businesses and creators build a meaningful online presence with premium
                design, reliable development, and performance-driven digital marketing.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <div className="text-center mt-28 relative z-10">
        <h2 className="text-4xl font-outfit text-white">
          Let’s build your digital{" "}
          <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">
            success story
          </span>
        </h2>

        <button className="mt-10 px-8 py-4 text-lg rounded-lg bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-white font-inter hover:opacity-90 transition cursor-pointer">
          Contact Us →
        </button>
      </div>
    </section>
  );
}