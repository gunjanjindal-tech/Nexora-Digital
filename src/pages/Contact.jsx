import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Send } from "lucide-react";

export default function Contact() {

  const formRef = useRef();

  // SEND EMAIL FUNCTION
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_eqtyu8r",       // 🔥 YOUR SERVICE ID
        "template_xxxxxx",       // 🔥 YOUR TEMPLATE ID
        formRef.current,
        "public_key_xxxxxx"      // 🔥 YOUR PUBLIC KEY
      )
      .then(
        () => {
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          alert("Failed to send message.");
          console.log(error);
        }
      );
  };

  return (
    <section className="w-full min-h-screen bg-[#0A0C1C] py-32 relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B4CFF10] via-transparent to-[#4B6FFF10] blur-3xl"></div>
      <div className="absolute -top-40 left-1/3 w-[600px] h-[600px] bg-[#8B4CFF33] rounded-full blur-[150px]"></div>
      <div className="absolute -bottom-40 right-1/3 w-[600px] h-[600px] bg-[#4B6FFF33] rounded-full blur-[150px]"></div>

      {/* Title Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20 relative z-10"
      >
        <h1 className="font-outfit text-6xl font-semibold text-white">
          Let’s <span className="bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] text-transparent bg-clip-text">Connect</span>
        </h1>
        <p className="font-inter text-gray-400 text-xl mt-4">
          We’d love to hear from you and help build something amazing.
        </p>
      </motion.div>

      {/* MAIN CONTACT GRID */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 relative z-10">

        {/* LEFT — CONTACT INFO */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="
            p-12 rounded-3xl 
            bg-gradient-to-br from-[#15172A] via-[#0F1120] to-[#0A0C1C]
            border border-white/10 
            backdrop-blur-2xl 
            shadow-[0_20px_60px_rgba(0,0,0,0.45)]
            hover:shadow-[0_25px_80px_rgba(139,76,255,0.25)]
            transition
          "
        >
          <h2 className="text-white text-3xl font-outfit mb-5">Get in Touch</h2>
          <p className="text-gray-400 font-inter leading-relaxed mb-10">
            Have a project in mind? Let’s bring your brand to life with powerful digital strategy,
            stunning visuals, and seamless execution.
          </p>

          <div className="space-y-6">

            {/* EMAIL */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white">
                <Mail size={22} />
              </div>
              <a 
                href="mailto:nexoradigitaloffice@gmail.com"
                className="text-gray-300 font-inter text-lg hover:text-white transition"
                target="_blank"
              >
                nexoradigitaloffice@gmail.com
              </a>
            </div>

            {/* PHONE */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white">
                <Phone size={22} />
              </div>

              <div className="flex items-center gap-2 text-gray-300 font-inter text-lg">
                <a href="tel:8949951116" className="hover:text-white transition">
                  8949951116
                </a>
                <span className="text-gray-500">/</span>
                <a href="tel:8875796652" className="hover:text-white transition">
                  8875796652
                </a>
              </div>
            </div>

            {/* LOCATION */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-white">
                <MapPin size={22} />
              </div>
              <a 
                href="https://www.google.com/maps/place/Jaipur,+Rajasthan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 font-inter text-lg hover:text-white transition"
              >
                Jaipur, Rajasthan
              </a>
            </div>

          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-6 mt-10">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="
                  w-12 h-12 rounded-xl flex items-center justify-center
                  bg-white/5 border border-white/10 text-gray-300
                  hover:text-white hover:border-[#8B4CFF] hover:shadow-[0_0_20px_#8B4CFF55]
                  transition cursor-pointer
                "
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — FORM (EmailJS Connected) */}
        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="
            p-12 rounded-3xl 
            bg-gradient-to-br from-[#15172A] via-[#0F1120] to-[#0A0C1C]
            border border-white/10 
            backdrop-blur-2xl 
            shadow-[0_20px_60px_rgba(0,0,0,0.45)]
            hover:shadow-[0_25px_80px_rgba(139,76,255,0.25)]
            transition space-y-6
          "
        >

          {/* INPUT FIELDS */}
          <div>
            <label className="block text-gray-300 font-inter mb-1">Your Name</label>
            <input
              type="text"
              name="from_name"
              placeholder="Enter your name"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-inter focus:border-[#8B4CFF] outline-none transition"
            />
          </div>

          <div>
            <label className="block text-gray-300 font-inter mb-1">Email Address</label>
            <input
              type="email"
              name="from_email"
              placeholder="Enter your email"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-inter focus:border-[#8B4CFF] outline-none transition"
            />
          </div>

          <div>
            <label className="block text-gray-300 font-inter mb-1">Phone Number</label>
            <input
              type="text"
              name="from_phone"
              placeholder="Enter your phone"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-inter focus:border-[#8B4CFF] outline-none transition"
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label className="block text-gray-300 font-inter mb-1">Message</label>
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-inter focus:border-[#8B4CFF] outline-none transition"
            ></textarea>
          </div>

          {/* SEND BUTTON */}
          <button
            type="submit"
            className="
              w-full py-4 rounded-lg 
              bg-gradient-to-r from-[#8B4CFF] to-[#4B6FFF] 
              text-white font-inter text-lg
              hover:opacity-90 transition flex items-center justify-center gap-2
            "
          >
            Send Message <Send size={20} />
          </button>

        </motion.form>
      </div>
    </section>
  );
}
