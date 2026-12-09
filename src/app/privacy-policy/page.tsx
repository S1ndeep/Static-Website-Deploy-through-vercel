import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";
import styles from "./legal.module.css";

export const metadata = pageMetadata("/privacy-policy", "Privacy Policy", "How the Sri Chanukya School Android app and official website handle personal information, and how to contact the school about privacy or deletion.");

const sections = [
  ["scope", "Who we are and what this covers"],
  ["information", "Information we handle"],
  ["purposes", "How we use information"],
  ["permissions", "Android permissions"],
  ["sharing", "Who receives information"],
  ["security", "Data security"],
  ["children", "Children and student information"],
  ["retention", "Data retention"],
  ["deletion", "Request Account or Data Deletion"],
  ["choices", "Access, corrections and other requests"],
  ["notifications", "Notifications"],
  ["website", "Website and external links"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact us"],
] as const;

function Section({ index, children }: { index: number; children: React.ReactNode }) {
  const [id, title] = sections[index];
  return <section id={id} aria-labelledby={id + "-heading"}><h2 id={id + "-heading"}>{title}</h2>{children}</section>;
}

export default function PrivacyPolicyPage() {
  const { email, officePhone } = siteConfig.contact;
  const privacyEmail = `mailto:${email}?subject=Sri%20Chanukya%20School%20privacy%20enquiry`;

  return <div className={styles.page}><article className={styles.document} aria-labelledby="policy-title">
    <h1 id="policy-title">Privacy Policy</h1>
    <p>Sri Chanukya School Android app <span className={styles.meta}>(com.s1ndeep.srichanukyafrontend)</span> and official website.</p>
    <p className={styles.meta}>Last updated <time dateTime="2026-12-09">9 December 2026</time>. This revision takes effect when it is published on the official website.</p>
    <nav className={styles.contents} aria-labelledby="policy-contents">
      <h2 id="policy-contents">Contents</h2>
      <ol>{sections.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
    </nav>

    <Section index={0}>
      <p>Sri Chanukya School, Pinnintipeta, Srikakulam district, Andhra Pradesh, India, is responsible for the school information handled through these services. The app supports student and parent access to academic records and school communications, authorized administration, learning activities and alumni services.</p>
    </Section>
    <Section index={1}>
      <ul>
        <li><strong>School-provided records.</strong> Student names, roll numbers, class and section, parent or guardian mobile numbers, exam marks and results, and school-issued student or staff account information.</li>
        <li><strong>Sign-in and learning activity.</strong> The app sends login credentials to the school API. Signed-in sessions use tokens stored on the device. The school service records quiz attempts, scores and related learning activity.</li>
        <li><strong>Alumni submissions.</strong> Registration and profile information includes name, username, email, phone and cohort or graduation year. Members can also supply education or work details, city and country, a LinkedIn link, a biography and a profile photo. The service handles content members submit, including posts, achievements, contribution offers, gallery images, reports and blocking choices.</li>
        <li><strong>School and community uploads.</strong> Files and images selected for uploads, including staff event images, alumni photos and files used to import exam marks, are sent to the school service. A file can contain information about a student or another person.</li>
        <li><strong>Notifications and diagnostics.</strong> The app uses a Firebase registration token to identify where to deliver push messages. Google also uses a Firebase installation ID for messaging. Crashlytics processes installation and device information, app and Android version information, and technical details about crashes. The school service records technical events, including some account identifiers and notification delivery results.</li>
        <li><strong>Website enquiries.</strong> The enquiry form prepares the topic, optional name, and message in the current page. The school receives information you send through WhatsApp or email, including contact information made available by that channel.</li>
      </ul>
      <p>Account, academic and community records are handled by the school service. The app uses local preferences for session and app settings, and can cache content on your device. Push delivery and crash diagnostics also involve Google Firebase.</p>
    </Section>
    <Section index={2}>
      <p>We use school and app information to sign users in, provide role-based access, manage records and results, support lessons and quizzes, deliver announcements and notifications, operate and moderate the alumni community, and investigate technical or security problems. The school office uses enquiry messages to respond to questions or arrange a callback or visit.</p>
    </Section>
    <Section index={3}>
      <p>The app uses internet and network state access to connect to the school service and check connectivity. On Android 13 and later, Android asks whether the app may display notifications. Google Play services uses background messaging permissions to deliver push messages.</p>
      <p>For uploads, the app can open Android’s system picker so you can choose a file or image. Opening directions sends the school destination to a maps app. The school app does not request device location to open directions.</p>
    </Section>
    <Section index={4}>
      <p>Authorized school personnel access information for their assigned duties. Students and parents can view academic information through the school-issued account. The Learning Zone leaderboard can show student names, classes and quiz performance to other users with access to the relevant leaderboard.</p>
      <p>Verified alumni may view directory profiles and community submissions. The directory shows profile information such as names, graduation years, photos and professional details. Registration email addresses and phone numbers are excluded from the directory. Administrators handle moderation reports.</p>
      <p>Hosting providers process data to operate the school website and services. Google processes push identifiers and notification data through Firebase Cloud Messaging, and technical reports through Crashlytics. Information may also be disclosed to authorities when legally required.</p>
      <p><a href="https://firebase.google.com/support/privacy">Firebase privacy and security</a> · <a href="https://policies.google.com/privacy">Google Privacy Policy</a></p>
    </Section>
    <Section index={5}>
      <p>The app is configured to connect to the school API over HTTPS. The service uses password hashing and role-based authorization, and the app stores session tokens in encrypted Android preferences. Keep your sign-in details private. Contact the school if you believe someone else has accessed your account.</p>
    </Section>
    <Section index={6}>
      <p>The app is used by students, including children. The school issues student accounts, records academic information and provides access to the student and their parent or guardian. Authorized school staff manage school records. Some quiz results may be visible through the leaderboard described above.</p>
      <p>Parents and guardians can ask about how their child’s information is used, request access, correct a record, request deletion where applicable, or raise a concern with the school office.</p>
    </Section>
    <Section index={7}>
      <p>Account, academic and alumni information is kept to provide the relevant school or community service. A deletion request is reviewed separately from the school’s need to retain academic records. Some records may need to be kept for educational administration, security or applicable legal obligations.</p>
      <p>Handling differs for messages, notification tokens, service logs and backups. The school can explain the handling that applies to a particular request. Google describes service-specific retention in its <a href="https://firebase.google.com/support/privacy">Firebase privacy and security information</a>. For example, Crashlytics keeps crash traces and associated identifiers for 90 days before beginning removal from live and backup systems. This period applies to the data described by Google.</p>
    </Section>
    <Section index={8}>
      <p>Alumni can start account deletion from their profile or the verification-pending screen. Anyone can contact the school to request deletion of an app account or specific personal data. The <Link href="/delete-account">account and data deletion page</Link> explains both options and how to contact the school.</p>
    </Section>
    <Section index={9}>
      <p><a href={privacyEmail}>Email the school about a privacy request</a> to ask for access, a correction, an updated contact detail, deletion or help with a concern. You can also ask to withdraw consent for uses that depend on your consent. If you act for a child, say that you are the parent or guardian and let the office tell you how to verify your authority securely.</p>
    </Section>
    <Section index={10}>
      <p>Announcements are available in the app. Where push delivery is enabled, Firebase uses the app registration token and message details to send notifications to the device. You can change notification display permissions in Android settings. Turning off notification display does not itself delete your account or its records.</p>
    </Section>
    <Section index={11}>
      <p>The enquiry form keeps the draft on the current page until you choose an external service. Sending the message is a separate action in your email or WhatsApp app. These public pages use no website account cookies or analytics scripts. Vercel hosts the site and processes web requests separately. <a href="https://vercel.com/legal/privacy-policy">Vercel Privacy Policy</a></p>
      <p>Maps, WhatsApp and email links open separate services with their own privacy practices. Learn more from <a href="https://policies.google.com/privacy">Google</a> and <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp</a>.</p>
    </Section>
    <Section index={12}>
      <p>The school will post revisions here when services, data handling or applicable requirements change. The date at the top identifies the current revision.</p>
    </Section>
    <Section index={13}>
      <address>
        <strong>Sri Chanukya School</strong><br />
        Near APGVB Bank, Pinnintipeta, Srikakulam district, Andhra Pradesh 532430, India<br />
        Privacy enquiries <a href={privacyEmail}>{email}</a><br />
        School office <a href={`tel:${officePhone.replace(/\s/g, "")}`}>{officePhone}</a><br />
        Website <a href={siteConfig.domain}>www.srichanukyaschool.com</a>
      </address>
    </Section>
  </article></div>;
}
