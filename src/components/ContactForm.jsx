import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function ContactForm() {
  return (
    <section className="w-full bg-[#0A0C1C] py-28 px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B4CFF15] via-transparent to-[#4B6FFF15] blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-outfit text-5xl md:text-6xl text-white font-semibold">
            Let’s <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">Connect</span>
          </h1>
          <p className="text-gray-400 font-inter text-lg mt-4">
            Have a project? I’d love to hear from you.
          </p>
        </motion.div>

        {/* FORM CARD */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
            p-10 rounded-3xl
            bg-gradient-to-br from-[#15172A] via-[#0F1120] to-[#0A0C1C]
            border border-white/10
            backdrop-blur-xl
            shadow-[0_20px_60px_rgba(0,0,0,0.45)]
            hover:shadow-[0_25px_80px_rgba(139,76,255,0.3)]
            transition space-y-6
          "
        >

          {/* NAME */}
          <div>
            <label className="block text-gray-300 font-inter mb-1">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="
                w-full bg-white/5 border border-white/10 rounded-lg 
                px-4 py-3 text-white font-inter
                focus:border-[#8B4CFF] outline-none transition
              "
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-gray-300 font-inter mb-1">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full bg-white/5 border border-white/10 rounded-lg 
                px-4 py-3 text-white font-inter
                focus:border-[#8B4CFF] outline-none transition
              "
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="block text-gray-300 font-inter mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="Enter your phone"
              className="
                w-full bg-white/5 border border-white/10 rounded-lg 
                px-4 py-3 text-white font-inter
                focus:border-[#8B4CFF] outline-none transition
              "
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label className="block text-gray-300 font-inter mb-1">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="
                w-full bg-white/5 border border-white/10 rounded-lg 
                px-4 py-3 text-white font-inter
                focus:border-[#8B4CFF] outline-none transition
              "
            ></textarea>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="
              w-full py-4 rounded-lg 
              bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF]
              text-white font-inter text-lg
              flex items-center justify-center gap-2
              hover:opacity-90 transition
            "
          >
            Send Message <Send size={20} />
          </button>

        </motion.form>
      </div>
    </section>
  );
}
