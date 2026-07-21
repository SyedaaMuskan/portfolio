import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Mail } from "lucide-react";
import muskan from "../assets/muskan.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pt-32 pb-24 md:pt-40 md:pb-32"
    >
      {/* ambient blobs */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-sand/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-32 w-[28rem] h-[28rem] rounded-full bg-taupe/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-ivory border border-sand px-4 py-1.5 text-xs font-semibold tracking-wide text-mocha uppercase">
            <Sparkles size={14} /> AI/ML Engineer &amp; Developer
          </span>

          <h1 className="font-display font-semibold text-espresso-dark text-5xl md:text-6xl lg:text-7xl leading-[1.05] mt-6">
            Hi, I'm Syeda
            <br />
            <span className="italic text-chocolate">Muskan</span>
          </h1>

          <p className="mt-6 text-espresso/70 text-lg max-w-md leading-relaxed">
            I build intelligent, agentic AI applications — from LLM-powered
            assistants to full-stack systems — using Python, FastAPI and
            modern AI tooling.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-espresso-dark text-cream-light px-8 py-3.5 font-semibold hover:bg-chocolate transition-colors"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-chocolate/40 text-chocolate px-8 py-3.5 font-semibold hover:bg-ivory transition-colors"
            >
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              download="Syeda_Muskan_Resume.pdf"
              className="inline-flex items-center rounded-full border border-chocolate/40 text-chocolate px-8 py-3.5 font-semibold hover:bg-ivory transition-colors"
            >
              Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-6 text-espresso/70">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=msyeda415@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-chocolate transition-colors"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/syeda-muskan-35472931a/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-chocolate transition-colors"
              aria-label="LinkedIn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a
              href="https://github.com/SyedaaMuskan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-chocolate transition-colors"
              aria-label="GitHub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path></svg>
            </a>
          </div>

          <motion.a
            href="#about"
            className="mt-16 hidden md:inline-flex items-center gap-2 text-sm text-espresso/50"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown size={16} /> Scroll to explore
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="absolute w-[22rem] h-[22rem] md:w-[26rem] md:h-[26rem] rounded-[3rem] bg-gradient-to-br from-taupe/40 to-chocolate/20 rotate-6" />
          <div className="relative w-[20rem] h-[24rem] md:w-[23rem] md:h-[28rem] rounded-[2.5rem] overflow-hidden border-4 border-ivory shadow-[0_30px_60px_rgba(59,36,21,0.25)]">
            <img
              src={muskan}
              alt="Syeda Muskan"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
