"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Send, Check } from "lucide-react";
import { profile } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";
import { Button } from "@/components/ui/Button";

const field =
  "w-full rounded-xl border border-purple-500/20 bg-background/50 backdrop-blur-md px-4 py-3 text-sm " +
  "text-foreground transition-all duration-300 placeholder:text-subtle " +
  "hover:border-purple-400/50 focus:border-purple-500 focus:shadow-[0_0_20px_rgba(168,85,247,0.25)] focus:outline-none";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(t);
  }, [sent]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={fadeUp}
      custom={0.08}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="glass rounded-3xl border border-purple-500/25 flex flex-col gap-5 p-7 sm:p-8 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] lg:col-span-3"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Ada Lovelace"
            className={field}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className={field}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell me about your project…"
          className={`${field} resize-none`}
        />
      </div>

      <Magnetic className="mt-1 self-start" strength={0.25}>
        <Button
          type="submit"
          size="lg"
          className="bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-[0_4px_20px_rgba(168,85,247,0.35)] hover:shadow-[0_8px_32px_rgba(168,85,247,0.65)]"
        >
          {sent ? (
            <>
              <Check className="size-4" aria-hidden /> Opening your mail app…
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden /> Send message
            </>
          )}
        </Button>
      </Magnetic>
    </motion.form>
  );
}