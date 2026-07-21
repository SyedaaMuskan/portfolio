import { motion } from "framer-motion";
import { Mail, MapPin, ExternalLink, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    // Web3Forms Access Key
    formData.append("access_key", "cfc75e03-652c-4c41-88e9-2e6950516dc0");
    formData.append("subject", `New message from ${formData.get("firstName")} via Portfolio`);

    const object = Object.fromEntries(formData);
    // Web3Forms expects a standard "name" field to process the submission correctly
    object.name = `${object.firstName} ${object.lastName}`;
    
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: json,
      });
      
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        formElement.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        console.error("Web3Forms Error:", result);
        setErrorMessage(result.message || "Submission rejected by server");
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error: any) {
      console.error("Network Error:", error);
      setErrorMessage(error?.message || "Network request failed");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="relative bg-espresso-dark text-cream-light py-28 md:py-36 overflow-hidden">
      <p className="pointer-events-none select-none absolute -bottom-10 left-1/2 -translate-x-1/2 font-display font-bold text-[18vw] leading-none text-cream/[0.04] whitespace-nowrap">
        CONTACT
      </p>

      <div className="relative max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-taupe text-xs font-semibold uppercase tracking-widest">
            Reach Out
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold mt-4">
            Let's build something
            <br />
            <span className="italic text-taupe">intelligent, together.</span>
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-x-10 gap-y-8 bg-cream/5 border border-cream/15 rounded-3xl p-8 md:p-12 relative"
        >
          <div>
            <label className="block text-sm text-cream/60 mb-2">First Name</label>
            <input
              type="text"
              name="firstName"
              required
              className="w-full bg-transparent border-b border-cream/25 py-2.5 focus:outline-none focus:border-taupe transition-colors placeholder:text-cream/30"
              placeholder="Syeda"
            />
          </div>
          <div>
            <label className="block text-sm text-cream/60 mb-2">Last Name</label>
            <input
              type="text"
              name="lastName"
              required
              className="w-full bg-transparent border-b border-cream/25 py-2.5 focus:outline-none focus:border-taupe transition-colors placeholder:text-cream/30"
              placeholder="Muskan"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-cream/60 mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full bg-transparent border-b border-cream/25 py-2.5 focus:outline-none focus:border-taupe transition-colors placeholder:text-cream/30"
              placeholder="you@example.com"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-cream/60 mb-2">Message</label>
            <textarea
              name="message"
              required
              rows={4}
              className="w-full bg-transparent border-b border-cream/25 py-2.5 focus:outline-none focus:border-taupe transition-colors placeholder:text-cream/30 resize-none"
              placeholder="Type your message here"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="md:col-span-2 mt-2 inline-flex justify-center items-center rounded-full bg-cream text-espresso-dark px-8 py-3.5 font-semibold hover:bg-taupe transition-colors w-fit mx-auto disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>
          
          {status === "success" && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:col-span-2 flex items-center justify-center gap-2 text-green-400 mt-2"
            >
              <CheckCircle size={18} />
              <span>Message sent successfully!</span>
            </motion.div>
          )}
          
          {status === "error" && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:col-span-2 flex flex-col items-center justify-center gap-1 text-red-400 mt-2 text-center"
            >
              <span className="font-semibold">Something went wrong.</span>
              <span className="text-xs opacity-80">{errorMessage}</span>
            </motion.div>
          )}
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-8 mt-14 text-sm text-cream/60"
        >
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=msyeda415@gmail.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cream transition-colors">
            <Mail size={16} /> msyeda415@gmail.com
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={16} /> Hyderabad, Sindh, Pakistan
          </span>
          <a href="https://github.com/SyedaaMuskan" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cream transition-colors">
            <ExternalLink size={16} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/syeda-muskan-35472931a/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cream transition-colors">
            <ExternalLink size={16} /> LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
