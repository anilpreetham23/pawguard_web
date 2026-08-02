import Container from "@/components/layout/container";
import SocialLinks from "@/components/shared/SocialLinks";
import NewsletterForm from "@/components/shared/NewsletterForm";
import BackToTop from "@/components/shared/BackToTop";
import FooterColumn from "@/components/layout/footer/FooterColumn";
import FooterLink from "@/components/layout/footer/FooterLink";
import Link from "next/link";
import {
  footerColumns,
  contactInfo,
  aboutDescription,
} from "@/constants/footer";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f0f0f] text-white" role="contentinfo">
      <Container>
        <div className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-6">
          <div className="space-y-5 lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold"
              aria-label="PawGuard Home"
            >
              <span aria-hidden="true">🐾</span>
              PawGuard
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-white/55">
              {aboutDescription}
            </p>
            <div className="space-y-2 text-sm text-white/55">
              {contactInfo.map((info) => (
                <p key={info.label} className="flex items-center gap-2">
                  {info.value}
                </p>
              ))}
            </div>
            <SocialLinks />
          </div>

          {footerColumns.map((column) => (
            <FooterColumn key={column.title} title={column.title}>
              {column.links.map((link) => (
                <FooterLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                />
              ))}
            </FooterColumn>
          ))}
        </div>

        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
            <div className="w-full max-w-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">
                Stay Connected
              </p>
              <NewsletterForm compact placeholder="Your email" buttonLabel="Join" />
            </div>
            <BackToTop />
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
          &copy; {currentYear} PawGuard. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
