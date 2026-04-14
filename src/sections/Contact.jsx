import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

export default function Contact() {
  const formRef = useRef();
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    const templateParams = {
      name: `${form.firstName} ${form.lastName}`,
      email: form.email,
      subject: form.subject,
      message: form.message,
    };

    emailjs
      .send("service_qom7ftj", "template_3r6fxfc", templateParams, "9YLMYxa52rJjKMA-j")
      .then(() => {
        setSending(false);
        setSuccess(true);
        setForm({ firstName: "", lastName: "", email: "", subject: "", message: "" });
        setTimeout(() => setSuccess(false), 5000);
      })
      .catch(() => {
        setSending(false);
        alert("Something went wrong. Please try again or contact via WhatsApp.");
      });
  };

  const inputClass =
    "w-full bg-card border border-border rounded-lg px-4 py-3 text-textLight font-head text-[0.88rem] outline-none transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgba(79,158,255,0.12)] placeholder:text-muted";

  return (
    <section id="contact" className="py-28 px-[5vw]">
      <div className="flex items-center gap-4 font-mono text-xs text-accent tracking-[0.15em] uppercase mb-5">
        <span className="w-8 h-px bg-accent" />
        06 · Contact
      </div>
      <h2
        className="font-head font-extrabold tracking-tight leading-tight mb-16"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        Let's{" "}
        <em className="font-serif font-normal italic text-accent2">
          work together
        </em>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <h3 className="text-3xl font-extrabold mb-4 leading-snug">
            Have a project in mind? Let's make something extraordinary.
          </h3>
          <p className="text-muted leading-relaxed text-[0.9rem] mb-8">
            Whether you're looking for a React developer, a 3D visualization
            expert, or someone who can navigate complex cloud architectures — I'd
            love to hear from you.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 font-mono text-sm text-textLight">
              <div className="w-9 h-9 bg-card border border-border rounded-lg flex items-center justify-center text-base shrink-0">
                📧
              </div>
              <span>archanapatukuri@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-sm text-textLight">
              <div className="w-9 h-9 bg-card border border-border rounded-lg flex items-center justify-center text-base shrink-0">
                📱
              </div>
              <span>+91 9515590417</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-sm text-textLight">
              <div className="w-9 h-9 bg-card border border-border rounded-lg flex items-center justify-center text-base shrink-0">
                📍
              </div>
              <span>Bangalore, Karnataka, India</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[0.68rem] text-muted tracking-widest uppercase mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="Jane"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-[0.68rem] text-muted tracking-widest uppercase mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[0.68rem] text-muted tracking-widest uppercase mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="block font-mono text-[0.68rem] text-muted tracking-widest uppercase mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry, collaboration..."
                className={inputClass}
              />
            </div>

            <div>
              <label className="block font-mono text-[0.68rem] text-muted tracking-widest uppercase mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className={`${inputClass} min-h-[130px] leading-relaxed resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="self-start px-8 py-3.5 bg-accent text-bg border-none rounded-lg font-head font-extrabold text-sm tracking-wide
                shadow-[0_0_25px_rgba(79,158,255,0.3)] hover:shadow-[0_0_40px_rgba(79,158,255,0.5)] hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send Message ↗"}
            </button>

            {success && (
              <div className="p-4 bg-accent3/10 border border-accent3/25 rounded-lg text-accent3 font-mono text-sm text-center">
                ✓ Message received! I'll get back to you within 24 hours.
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
