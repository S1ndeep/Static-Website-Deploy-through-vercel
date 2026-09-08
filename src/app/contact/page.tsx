import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { siteConfig } from "@/data/site";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  ExternalLink,
  MessageCircle,
  Bus,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us & Campus Location — Sri Chanukya School, Pinnintipeta",
  description:
    "Get in touch with Sri Chanukya School near APGVB Bank, Pinnintipeta. Call +91 8919596497 or WhatsApp +91 8790417789 for admissions enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="REACH OUT & VISIT"
        title="We Would Love to Hear from You"
        italicWord="You"
        subtitle="Whether you have an admission query, wish to tour our classrooms, or want to speak with our teachers in Pinnintipeta, we are here to assist."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-14 sm:py-28 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Col: Contact Information (5 Cols) */}
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
              <div className="rounded-2xl border border-[#EAE3D6] bg-white p-5 sm:p-8 lg:p-10 shadow-sm space-y-5 sm:space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C99A3E] font-bold block mb-1">
                    CAMPUS DESK • ESTD. 2000
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#0A1628]">
                    Sri Chanukya School
                  </h2>
                </div>

                <div className="space-y-5 sm:space-y-6 text-sm text-[#525B6A]">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#C99A3E]" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0A1628]">Campus Address</h4>
                      <p className="text-xs sm:text-sm mt-1 leading-relaxed">{siteConfig.contact.address}</p>
                      <a
                        href={siteConfig.contact.mapEmbedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A1628] hover:text-[#C99A3E] transition-colors mt-2"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#C99A3E]" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0A1628]">Telephone Contact</h4>
                      <p className="text-xs sm:text-sm mt-1">
                        Admissions:{" "}
                        <a href={`tel:${siteConfig.contact.phone}`} className="font-semibold text-[#0A1628] hover:text-[#C99A3E]">
                          {siteConfig.contact.phone}
                        </a>
                      </p>
                      <p className="text-xs text-[#7C8797] mt-0.5">
                        Office:{" "}
                        <a href={`tel:${siteConfig.contact.officePhone}`} className="hover:underline">
                          {siteConfig.contact.officePhone}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#25D366] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0A1628]">WhatsApp Helpdesk</h4>
                      <p className="text-xs sm:text-sm mt-1">{siteConfig.contact.whatsapp}</p>
                      <a
                        href={siteConfig.social.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#25D366] hover:underline mt-1"
                      >
                        <span>Chat Directly on WhatsApp</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#C99A3E]" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0A1628]">Official Email</h4>
                      <a href={`mailto:${siteConfig.contact.email}`} className="text-xs sm:text-sm text-[#525B6A] hover:underline mt-1 block break-all">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#C99A3E]" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0A1628]">Office Timings</h4>
                      <p className="text-xs sm:text-sm mt-1">{siteConfig.contact.workingHours}</p>
                      <p className="text-xs text-[#7C8797] mt-0.5">Sunday Closed</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4 pt-3 border-t border-[#EAE3D6]">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#C99A3E] flex items-center justify-center shrink-0">
                      <Bus className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0A1628]">Transport Network</h4>
                      <p className="text-xs text-[#525B6A] mt-1 leading-relaxed">{siteConfig.contact.transport}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map & Directions Card */}
              <div className="rounded-2xl border border-[#EAE3D6] bg-white p-5 sm:p-8 shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[#C99A3E]" />
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#0A1628] font-bold">
                    Campus Location & Directions
                  </h3>
                </div>

                <div className="rounded-xl bg-[#FAF8F5] border border-[#EAE3D6] p-4 sm:p-6 text-center space-y-2">
                  <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-[#0A1628] mx-auto mb-1 stroke-[1.5]" />
                  <p className="font-serif text-base sm:text-lg text-[#0A1628]">
                    Sri Chanukya School
                  </p>
                  <p className="text-xs text-[#7C8797]">
                    Near APGVB Bank, Pinnintipeta, Andhra Pradesh — 532430
                  </p>
                  <div className="pt-2">
                    <a
                      href={siteConfig.contact.mapEmbedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-[#0A1628] text-white hover:bg-[#C99A3E] hover:text-[#0A1628] transition-colors w-full sm:w-auto"
                    >
                      <span>Get Directions on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Contact Message Form (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border-2 border-[#E4D9C8] bg-white p-5 sm:p-8 lg:p-12 shadow-lg space-y-5 sm:space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C99A3E] font-bold block mb-1">
                    COMMUNICATION PORTAL
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628]">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525B6A] mt-1.5 sm:mt-2 font-light">
                    Admissions are open for Playschool, Nursery to Class 10. Fill out your details below and our team will get back to you promptly.
                  </p>
                </div>

                <EnquiryForm type="contact" />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
