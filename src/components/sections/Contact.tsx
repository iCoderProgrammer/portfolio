"use client";

import { Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ContactForm } from "@/components/ui/ContactForm";
import { Magnetic } from "@/components/ui/Magnetic";
import { ContactBackdrop } from "@/components/three/ContactBackdrop";
import { useGsapEffect } from "@/lib/useGsapEffect";

const contactIcon =
  "glass grid size-10 shrink-0 place-items-center rounded-xl text-purple-400 border border-purple-500/20";

export function Contact() {
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelector("[data-contact-info]"),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
        },
      }
    );
  });

  return (
    <section ref={scopeRef} id="contact" aria-labelledby="contact-title" className="relative section-lg overflow-hidden">
      <ContactBackdrop />

      <div className="container-page relative z-10">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Let's connect"
          lead="Open to conversations about frontend engineering roles, technical collaboration, or interesting product challenges."
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 lg:grid-cols-5">
          {/* Info card */}
          <Reveal className="h-full lg:col-span-2">
            <div
              data-contact-info
              className="glass rounded-3xl border border-purple-500/25 flex flex-col justify-between gap-8 p-7 sm:p-8 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] h-full"
            >
              <div>
                <h3 className="text-h3 font-semibold text-foreground">Get in touch</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Prefer email? Reach me directly and I&apos;ll get back within a day.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  <Magnetic strength={0.15}>
                    <a
                      href={`mailto:${profile.email}`}
                      className="group -mx-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-300 hover:bg-purple-500/10 hover:border hover:border-purple-500/30"
                    >
                      <span
                        aria-hidden
                        className={contactIcon}
                      >
                        <Mail className="size-5 text-purple-400" />
                      </span>
                      <span className="min-w-0 break-words font-medium text-foreground group-hover:text-purple-300">
                        {profile.email}
                      </span>
                    </a>
                  </Magnetic>

                  <div className="-mx-2 flex items-center gap-3 px-3 py-2.5 text-sm">
                    <span
                      aria-hidden
                      className={contactIcon}
                    >
                      <MapPin className="size-5 text-purple-400" />
                    </span>
                    <span className="font-medium text-foreground">{profile.location}</span>
                  </div>
                </div>
              </div>

              <SocialLinks />
            </div>
          </Reveal>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}