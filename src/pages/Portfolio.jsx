import { motion } from "framer-motion";

export default function Portfolio() {
  const projects = [
    {
      title: "Luxury Fashion Store",
      category: "Web Design & Development",
      img: "/portfolio1.jpg",
    },
    {
      title: "Creative Agency Branding",
      category: "Branding & Creative",
      img: "/portfolio2.jpg",
    },
    {
      title: "Social Media Growth Campaign",
      category: "Social Media Marketing",
      img: "/portfolio3.jpg",
    },
    {
      title: "E-Commerce Dashboard UI",
      category: "UI/UX Design",
      img: "/portfolio4.jpg",
    },
  ];

  return (
    <section
      id="portfolio"
      className="w-full min-h-screen bg-[#0A0C1C] py-28 relative overflow-hidden"
    >
      {/* BG Glows */}
      <div className="absolute -top-40 left-10 w-[500px] h-[500px] bg-[#8B4CFF33] blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#4B6FFF33] blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h1 className="font-outfit text-6xl font-semibold text-white">
            Our{" "}
            <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">
              Portfolio
            </span>
          </h1>

          <p className="text-gray-400 font-inter text-lg mt-4 max-w-2xl mx-auto">
            A showcase of modern websites, branding & digital work crafted
            for growing businesses.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-20">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.04 }}
              className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl
                hover:border-[#8B4CFF] hover:shadow-[0_20px_60px_rgba(139,76,255,0.25)]
                transition overflow-hidden"
            >
              {/* Image */}
              <div className="w-full h-56 overflow-hidden">
                <img
                  src={project.img}
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-white text-2xl font-outfit mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm font-inter mb-4">
                  {project.category}
                </p>

                <a
                  href="#"
                  className="inline-block px-4 py-2 rounded-lg bg-gradient-to-r 
                    from-[#8B4CFF] to-[#4B6FFF] text-white font-inter text-sm
                    hover:opacity-90 transition"
                >
                  View Project →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Under Portfolio */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-center mt-20"
        >
          <a
            href="/contact"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF]
              text-white font-inter text-lg shadow-[0_0_25px_rgba(139,76,255,0.5)]
              hover:shadow-[0_0_40px_rgba(139,76,255,0.7)] transition"
          >
            Start Your Project →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
