import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Navbar";
import { MovingBorder } from "@/components/ui/spotlight";

export function Closing() {
  return (
    <Section id="closing" className="bg-muted/30">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl rounded-3xl border border-border bg-gradient-to-br from-card via-card to-accent/5 p-10 text-center"
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
          Closing Note
        </p>
        <h2 className="text-3xl font-bold text-foreground md:text-4xl">
          {profile.closing.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          {profile.closing.message}
        </p>
      </motion.div>
    </Section>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const mailto = [
      `mailto:${profile.email}`,
      `?subject=${encodeURIComponent(subject || `Message from ${name || "visitor"}`)}`,
      `&body=${encodeURIComponent(
        `Hi Mohammed,\n\n${message}\n\n---\nFrom: ${name}\nReply to: ${email}`,
      )}`,
    ].join("");

    window.location.href = mailto;
  };

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Reach Out"
        title="Let's Get in Touch"
        description="Fill out the form below — it will open your mail client with a pre-filled message."
      />

      <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Direct Links</h3>
            <div className="space-y-3">
              {profile.social.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border p-3 transition hover:border-accent/50 hover:bg-muted/50"
                >
                  <BrandIcon
                    slug={link.icon}
                    title={link.name}
                    className="h-5 w-5 shrink-0 text-foreground"
                    colored={link.icon !== "github"}
                  />
                  <span className="text-sm font-medium">{link.name}</span>
                </a>
              ))}
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border border-border p-3 transition hover:border-accent/50 hover:bg-muted/50"
              >
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm font-medium">{profile.email}</span>
              </a>
              <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm font-medium">{profile.phone}</span>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-border bg-card p-6"
        >
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-foreground">
              Your Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-foreground">
              Your Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="subject" className="mb-1 block text-sm font-medium text-foreground">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Collaboration opportunity"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Tell me about your project or opportunity..."
            />
          </div>
          <button type="submit" className="w-full">
            <MovingBorder containerClassName="w-full cursor-pointer">
              Send Message →
            </MovingBorder>
          </button>
        </form>
      </div>
    </Section>
  );
}
