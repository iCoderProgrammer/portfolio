import { Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ContactForm } from "@/components/ui/ContactForm";

/** Shared by the email and location rows, which had the same class string twice. */
const contactIcon =
  "glass grid size-10 shrink-0 place-items-center rounded-xl text-accent-text";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-lg">
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Let's connect"
          lead="Open to conversations about frontend engineering roles, technical collaboration, or interesting product challenges."
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 lg:grid-cols-5">
          {/* Info card */}
          <Reveal className="panel flex flex-col justify-between gap-8 p-7 sm:p-8 lg:col-span-2">
            <div>
              <h3 className="text-h3 font-semibold">Get in touch</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Prefer email? Reach me directly and I&apos;ll get back within a day.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-2 text-sm transition-colors duration-200 hover:bg-surface-2"
                >
                  <span
                    aria-hidden
                    className={contactIcon}
                  >
                    <Mail className="size-5" />
                  </span>
                  <span className="min-w-0 break-words font-medium">
                    {profile.email}
                  </span>
                </a>
                <p className="-mx-2 flex items-center gap-3 px-2 py-2 text-sm">
                  <span
                    aria-hidden
                    className={contactIcon}
                  >
                    <MapPin className="size-5" />
                  </span>
                  <span className="font-medium">{profile.location}</span>
                </p>
              </div>
            </div>

            <SocialLinks />
          </Reveal>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}