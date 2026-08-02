import Container from "@/components/layout/container";
import SocialIcon from "@/components/shared/SocialIcon";
import { socialLinks } from "@/constants/footer";

export default function ContactSocial() {
  return (
    <section className="py-20">
      <Container>
        <div className="overflow-hidden rounded-2xl bg-[#0b1518] p-8 md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
                📣 Stay Connected
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                Follow PawGuard Online
              </h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                Rescue stories, event announcements, and daily moments from the
                shelter — join our growing community on social media.
              </p>
            </div>

            <div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow PawGuard on ${link.label}`}
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-cyan-400/50"
                    >
                      <span className="flex size-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors group-hover:bg-cyan-500">
                        <SocialIcon label={link.label} className="size-5" />
                      </span>
                      <span className="text-sm font-medium text-white/90">
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
