import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Smartphone,
  Sparkles,
  Rocket,
  PenTool,
  CheckCircle2,
  Layers,
  Monitor,
  CloudLightning,
  ShieldCheck
} from "lucide-react";

export default function Services() {

  // FEATURED SERVICES
  const featured = [
    {
      title: "Web Development",
      desc: "Blazing fast, responsive, SEO-friendly websites built with modern technologies and flawless UI.",
      icon: <Monitor size={50} strokeWidth={1.3} />,
    },
    {
      title: "Website Designing",
      desc: "Premium, aesthetic UI/UX designs crafted with deep focus on colors, spacing, and modern layout trends.",
      icon: <Palette size={50} strokeWidth={1.3} />,
    },
    {
      title: "Social Media Management",
      desc: "High-quality content, reels, strategy & branding designed to grow your presence and build trust.",
      icon: <Smartphone size={50} strokeWidth={1.3} />,
    },
  ];

  // MAIN SERVICES LIST
  const services = [
    {
      title: "Branding & Identity",
      desc: "Build a powerful brand identity through logos, colors, typography & creative direction.",
      icon: <Sparkles size={42} strokeWidth={1.5} />,
      points: ["Logo design", "Brand palette", "Identity guidelines", "Business assets"],
    },
    {
      title: "SEO & SMO",
      desc: "Rank higher, gain visibility & drive organic growth through advanced optimization strategies.",
      icon: <Rocket size={42} strokeWidth={1.5} />,
      points: ["Keyword planning", "On-page SEO", "Organic traffic growth", "SMO strategies"],
    },
    {
      title: "Content & Ads",
      desc: "High-converting ad creatives, targeting, copywriting & content strategy for brands.",
      icon: <PenTool size={42} strokeWidth={1.5} />,
      points: ["Ad creatives", "Scripts + captions", "Targeted ads", "Conversion-driven content"],
    },
    {
      title: "Creative Designing",
      desc: "Social media posts, brochures, business cards & all brand creative assets.",
      icon: <Layers size={42} strokeWidth={1.5} />,
      points: ["Post designs", "Brochures", "Business cards", "Graphic assets"],
    },
    {
      title: "Performance & Speed",
      desc: "Fully optimized fast websites with clean code & zero lag performance.",
      icon: <CloudLightning size={42} strokeWidth={1.5} />,
      points: ["Optimization", "Fast load speed", "Clean coding", "SEO-friendly structure"],
    },
    {
      title: "Security & Support",
      desc: "Secure deployment, maintenance & post-launch support for your business.",
      icon: <ShieldCheck size={42} strokeWidth={1.5} />,
      points: ["Secure hosting", "Updates", "Monitoring", "Backups"],
    },
  ];

  // BENEFITS
  const benefits = [
    "Responsive Design",
    "SEO Optimized",
    "Fast Delivery",
    "Premium Look",
    "Modern UI/UX",
    "Dedicated Support"
  ];

  return (
    <section className="w-full bg-[#0A0C1C] pt-28 pb-32 relative overflow-hidden">
      
      {/* Soft glowing background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#8B4CFF]/25 blur-[150px] rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#4B6FFF]/25 blur-[150px] rounded-full"></div>

      {/* HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-6xl font-outfit text-white font-semibold">
          Our <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">Services</span>
        </h1>
        <p className="text-gray-400 font-inter text-xl mt-4 mx-auto whitespace-nowrap">
          Powering your brand with creativity, strategy & modern digital solutions.
        </p>
      </motion.div>

      {/* FEATURED SERVICES */}
      <div className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        {featured.map((service, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.04 }}
            className="
              p-10 rounded-2xl 
            bg-gradient-to-br from-[#1A1C2F] via-[#12131F] to-[#0A0C1C]

              border border-white/10
              shadow-[0_20px_50px_rgba(0,0,0,0.4)]
              hover:shadow-[0_25px_80px_rgba(139,76,255,0.35)]
              transition
            "
          >
            <div className="flex justify-center text-[#8B4CFF] mb-6">
              {service.icon}
            </div>

            <h3 className="text-white text-2xl font-outfit mb-3 text-center">{service.title}</h3>
            <p className="text-gray-300 font-inter text-center">{service.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* FULL GRID TITLE */}
      <div className="text-center mt-32 mb-10">
        <h2 className="text-white text-4xl font-outfit font-semibold">
          Complete <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">Digital Solutions</span>
        </h2>
        <p className="text-gray-400 font-inter mt-3 text-lg">
          Everything your brand needs to grow, scale & stand out.
        </p>
      </div>

      {/* FULL SERVICES GRID */}
      <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, translateY: -6 }}
            className="p-10 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[#8B4CFF] hover:shadow-[0_20px_60px_rgba(139,76,255,0.25)] transition"
          >
            <div className="text-[#8B4CFF] mb-5 flex justify-center">
              {service.icon}
            </div>

            <h3 className="text-white text-2xl font-outfit mb-3 text-center">
              {service.title}
            </h3>

            <p className="text-gray-400 text-center font-inter mb-5">
              {service.desc}
            </p>

            <hr className="border-white/10 mb-5" />

            <ul className="space-y-2">
              {service.points.map((p, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-300 font-inter">
                  <CheckCircle2 size={16} className="text-[#8B4CFF]" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* BENEFITS */}
      <div className="max-w-6xl mx-auto mt-24 px-6">
        <h2 className="text-center text-white text-3xl font-outfit mb-10">
          What You Get with <span className="text-[#8B4CFF]">Nexora Digital</span>
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 bg-white/5 border border-white/10 p-5 rounded-xl backdrop-blur-lg"
            >
              <CheckCircle2 className="text-[#8B4CFF]" />
              <p className="text-gray-300 font-inter">{b}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto text-center mt-32">
        <h2 className="text-4xl font-outfit text-white">
          Ready to build something{" "}
          <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">
            amazing?
          </span>
        </h2>

        <button className="mt-10 px-8 py-4 text-lg rounded-lg bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-white font-inter hover:opacity-90 transition cursor-pointer">
          Get Started →
        </button>
      </div>
    </section>
  );
}
