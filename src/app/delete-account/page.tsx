import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";
import styles from "../privacy-policy/legal.module.css";

export const metadata = pageMetadata("/delete-account", "Request Account or Data Deletion", "Request deletion of a Sri Chanukya School Android app account or associated personal data from the school.");

export default function DeleteAccountPage() {
  const { email, officePhone } = siteConfig.contact;
  const subject = encodeURIComponent("Account or data deletion request — Sri Chanukya School app");
  const message = encodeURIComponent("Account type (student/parent, staff, or alumni):\nI am requesting (delete my account, or delete specific personal data):\n");
  const deletionLink = `mailto:${email}?subject=${subject}&body=${message}`;

  return <div className={styles.page}><article className={styles.document} aria-labelledby="deletion-title">
    <h1 id="deletion-title">Request Account or Data Deletion</h1>
    <p>Sri Chanukya School Android app <span className={styles.meta}>(com.s1ndeep.srichanukyafrontend)</span></p>

    <section>
      <h2>Submit a request to the school</h2>
      <p><a href={deletionLink}>Email an account or data deletion request</a> to {email}. Tell us your account type and whether you want the whole account or specific personal data deleted. For a request about a student, say if you are their parent or guardian. The link opens an email draft for you to send.</p>
      <p>The school office can tell you how to confirm your identity or parental authority, what information the request covers and the expected processing time. Keep passwords, one-time codes, Aadhaar numbers and identity documents out of the initial email. You can also call the office on <a href={`tel:${officePhone.replace(/\s/g, "")}`}>{officePhone}</a>.</p>
    </section>

    <section>
      <h2>Alumni accounts created in the app</h2>
      <ol>
        <li>Sign in to the Alumni Portal.</li>
        <li>Open your profile and select <strong>Delete my account</strong>. If you are awaiting verification, use the same option on the verification screen.</li>
        <li>Review the notice and confirm. If you cannot sign in, use the email request above.</li>
      </ol>
      <p>The app requests deletion of the alumni account record and associated profile information. The service removes associated gallery entries and attempts to remove the files linked to those entries. You can ask the office about a particular contribution, uploaded file or other record linked to the account.</p>
    </section>

    <section>
      <h2>School-issued accounts and retained records</h2>
      <p>Student, parent and staff access is managed by the school. The office handles their requests and can explain whether the account, particular personal data or both can be deleted. App account deletion is separate from handling the school’s academic records.</p>
      <p>The school may need to retain records for educational administration, security or applicable legal obligations. Ask the office what applies to your request, including any linked records, service logs or backups.</p>
    </section>

    <p>See the <Link href="/privacy-policy">Privacy Policy</Link> for more about how Sri Chanukya School handles information.</p>
  </article></div>;
}
