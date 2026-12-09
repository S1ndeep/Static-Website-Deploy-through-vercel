"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, useSyncExternalStore, type FormEvent } from "react";
import { callSchool, school, whatsapp } from "@/data/horizons";

const topics = {
  admission: "Admission enquiry",
  visit: "Campus visit",
  callback: "Request a callback",
  transport: "School transport",
  general: "General enquiry",
} as const;

type Topic = keyof typeof topics;
const subscribe = () => () => {};
const hydrated = () => true;
const prerendered = () => false;

function EnquiryFields({ intent }: { intent: Topic }) {
  const ready = useSyncExternalStore(subscribe, hydrated, prerendered);
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const topic = String(form.get("topic")) as Topic;
    const subject = topics[topic];
    const message = String(form.get("message") ?? "").trim();
    const name = String(form.get("name") ?? "").trim();
    setDraft({
      subject,
      body: [`Hello Sri Chanukya School, I would like to discuss: ${subject}.`, message, name && `From ${name}`].filter(Boolean).join("\n\n"),
    });
  }

  return <div className="enquiry-panel">
    <p className="form-note">Prepare a message for the school office and send it from your own WhatsApp or email app.</p>
    <form onSubmit={prepare} onChange={() => setDraft(null)}>
      <fieldset disabled={!ready}>
      <label>What can we help with?<select name="topic" defaultValue={intent}>{Object.entries(topics).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
      <label>Your name (optional)<input name="name" autoComplete="name" maxLength={100} /></label>
      <label>Your message (optional)<textarea name="message" maxLength={700} aria-describedby="message-help" /></label>
      <p className="form-note" id="message-help">For a callback, include your preferred number and time. The office will advise you about any documents it needs.</p>
      <button className="sc-button sc-button--ink" type="submit">Prepare message</button>
      </fieldset>
    </form>
    <noscript><p className="form-note">Use the direct contact links to reach the school.</p></noscript>
    <div className="action-row"><a className="text-link" href={callSchool}>Call the school</a><Link className="text-link" href="/privacy-policy">Privacy Policy</Link></div>
    <div aria-live="polite">{draft && <div className="form-delivery">
      <p>Message prepared. Choose where to send it, then press Send in that app.</p>
      <div className="action-row"><a className="sc-button sc-button--gold" href={whatsapp(draft.body)}>Continue to WhatsApp</a><a className="sc-button sc-button--outline" href={`mailto:${school.contact.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Open email draft</a></div>
    </div>}</div>
  </div>;
}

function EnquiryWithIntent({ defaultTopic }: { defaultTopic: Topic }) {
  const params = useSearchParams();
  const requested = params.get("intent");
  const intent = requested && Object.hasOwn(topics, requested) ? requested as Topic : defaultTopic;
  return <EnquiryFields key={intent} intent={intent} />;
}

export default function EnquiryForm({ defaultTopic = "admission" }: { defaultTopic?: Topic }) {
  return <Suspense fallback={<EnquiryFields intent={defaultTopic} />}><EnquiryWithIntent defaultTopic={defaultTopic} /></Suspense>;
}
