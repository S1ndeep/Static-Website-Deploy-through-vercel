import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata = pageMetadata("/community-guidelines", "Community Guidelines — Sri Chanukya School Alumni", "Rules for posting in the Sri Chanukya School app's alumni community, and how reporting, blocking and moderation work.");

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-xl sm:text-2xl text-[#0A1628]">{title}</h2>
      <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#525B6A]">{children}</div>
    </section>
  );
}

export default function CommunityGuidelinesPage() {
  const { email } = siteConfig.contact;

  return (
    <>
      <PageHero
        eyebrow="ALUMNI COMMUNITY"
        title="Community Guidelines"
        italicWord="Guidelines"
        subtitle="Everyone who posts in the alumni community of the Sri Chanukya School app agrees to these rules."
        breadcrumbs={[{ label: "Community Guidelines" }]}
      />

      <section className="policy-shell py-12 sm:py-20 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <div className="policy-card max-w-3xl mx-auto space-y-10 rounded-2xl border border-[#EAE3D6] bg-white p-5 sm:p-10 shadow-sm">
            <Section title="Not allowed">
              <ul className="list-disc pl-5 space-y-1">
                <li>Harassment, bullying, threats, hate speech or discrimination of any kind.</li>
                <li>Sexual, violent, graphic or otherwise objectionable content.</li>
                <li>Spam, scams, chain messages, misleading claims or unsolicited advertising.</li>
                <li>Sharing anyone&rsquo;s personal details (phone numbers, addresses, photos of students) without consent.</li>
                <li>Impersonating another person, the School or its staff.</li>
                <li>Anything illegal, or content that infringes someone else&rsquo;s rights.</li>
              </ul>
            </Section>

            <Section title="Reporting and blocking">
              <p>Every post has a <strong>⋮</strong> menu with <strong>Report post</strong>, <strong>Report user</strong> and{" "}
                <strong>Block user</strong>. The same options are on every profile in the alumni directory. Blocking
                hides that person&rsquo;s posts from your feed straight away; they are not notified.</p>
            </Section>

            <Section title="Moderation">
              <p>School administrators review every report and act on reported content within 24 hours. They may
                remove posts and suspend accounts that break these rules. A suspended account cannot sign in to the
                Alumni Portal and its posts are hidden. To appeal a decision, email{" "}
                <a href={`mailto:${email}`} className="font-semibold text-[#0A1628] underline">{email}</a>.</p>
            </Section>

            <Section title="Agreement">
              <p>You accept these guidelines when you create an alumni account and before your first post. See also our{" "}
                <Link href="/privacy-policy" className="font-semibold text-[#0A1628] underline">Privacy Policy</Link>.</p>
            </Section>
          </div>
        </Container>
      </section>
    </>
  );
}
