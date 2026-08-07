"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Send, Check } from "lucide-react";
import { profile } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";
import { Button } from "@/components/ui/Button";

const field =
  "w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm " +
  "transition-colors duration-200 placeholder:text-subtle " +
  "hover:border-border-strong focus:border-brand-2";

/**
 * The mailto hand-off form. Split out of `Contact` so the surrounding
 * section — heading, address card, social row — can render on the server;
 * the controlled inputs are the only part that needs state.
 *
 * Behaviour is unchanged: there is no backend, so submitting composes a
 * message and opens the visitor's mail client.
 */
export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  // Return the button to its resting label. It used to latch on
  // "Opening your mail app…" permanently, which read as a stuck state
  // if the user came back to the page.
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(t);
  }, [sent]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend: hand the message off to the user's mail client.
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
      className="panel flex flex-col gap-5 p-7 sm:p-8 lg:col-span-3"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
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
          <label htmlFor="email" className="text-sm font-medium">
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
        <label htmlFor="message" className="text-sm font-medium">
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
        <Button type="submit" size="lg">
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