"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, MapPin, Check } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Magnetic } from "@/components/ui/Magnetic";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend: hand the message off to the user's mail client.
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const field =
    "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-brand-2 focus:ring-2 focus:ring-[var(--ring)]";

  return (
    <section id="contact" className="container-page scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Contact"
        title="Let's connect"
        lead="Open to conversations about frontend engineering roles, technical collaboration, or interesting product challenges."
      />

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-5">
        {/* Info card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="card-glow flex flex-col justify-between gap-8 p-7 lg:col-span-2"
        >
          <div>
            <h3 className="text-xl font-semibold">Get in touch</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Prefer email? Reach me directly and I&apos;ll get back within a day.
            </p>

            <div className="mt-6 flex flex-col gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm"
              >
                <span className="glass grid size-10 place-items-center rounded-xl text-brand-2">
                  <Mail className="size-5" />
                </span>
                <span className="font-medium">{profile.email}</span>
              </a>
              <div className="flex items-center gap-3 text-sm">
                <span className="glass grid size-10 place-items-center rounded-xl text-brand-2">
                  <MapPin className="size-5" />
                </span>
                <span className="font-medium">{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="glass grid size-10 place-items-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-foreground"
              >
                <s.icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={{ delay: 0.08 }}
          className="card-glow flex flex-col gap-4 p-7 lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ada Lovelace"
                className={field}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className={field}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project…"
              className={`${field} resize-none`}
            />
          </div>

          <Magnetic className="mt-1 inline-block" strength={0.25}>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-1 via-brand-2 to-brand-3 px-6 text-sm font-semibold text-white shadow-lg shadow-brand-2/30 transition-transform duration-300 hover:scale-[1.02] active:scale-95"
            >
              {sent ? (
                <>
                  <Check className="size-4" /> Opening your mail app…
                </>
              ) : (
                <>
                  <Send className="size-4" /> Send message
                </>
              )}
            </button>
          </Magnetic>
        </motion.form>
      </div>
    </section>
  );
}