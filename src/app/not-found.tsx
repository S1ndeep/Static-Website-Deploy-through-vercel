import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="min-h-[85vh] flex items-center justify-center py-20 bg-[#f9f9fc] text-[#1a1c1e] relative overflow-hidden px-6">
      {/* Ambient decorative glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#dae2ff]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-xl mx-auto text-center space-y-6 relative z-10">
        {/* School Crest Badge */}
        <div className="w-20 h-20 rounded-2xl bg-[#002766] border border-[#f59e0b]/40 shadow-[0_8px_24px_rgba(0,57,148,0.25)] p-2.5 mx-auto flex items-center justify-center">
          <Image
            src="/logo-mark.svg"
            alt="Sri Chanukya School Emblem"
            width={72}
            height={72}
            className="w-full h-full object-contain"
            priority
          />
        </div>

        <div>
          <span className="font-code-sm text-[11px] uppercase tracking-[0.15em] text-[#904d00] font-semibold bg-[#ffdcc3]/50 px-3 py-1 rounded-full inline-block mb-3">
            Error 404 · Page Uncharted
          </span>
          <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] text-[#1a1c1e] tracking-tight leading-tight">
            We couldn’t find that page
          </h1>
        </div>

        <p className="font-body-md text-[15px] text-[#434652] max-w-md mx-auto leading-relaxed">
          The link you followed may be outdated, or the page may have been relocated in our latest academic catalogue.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2451b2] text-[#bcccff] hover:bg-[#003994] hover:text-white font-label-lg text-[13px] shadow-[0_2px_8px_rgba(36,81,178,0.2)] transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/admissions"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#eeeef0] text-[#1a1c1e] hover:bg-[#eeeef0] font-label-lg text-[13px] shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">assignment_ind</span>
            <span>Admissions Information</span>
          </Link>
        </div>

        <div className="pt-8 text-center">
          <p className="font-code-sm text-[11px] text-[#747684]">
            Sri Chanukya School · Pinnintipeta, Andhra Pradesh · Estd. 2000
          </p>
        </div>
      </div>
    </section>
  );
}
