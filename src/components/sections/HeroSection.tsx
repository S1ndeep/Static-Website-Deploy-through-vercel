"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const quickActions = [
  {
    icon: "school",
    label: "Our Academics",
    desc: "Programmes & curriculum",
    href: "/academics",
    color: "text-[#003994]",
    bg: "bg-[#f3f3f6]",
    activeBg: "group-hover:bg-[#dae2ff]",
  },
  {
    icon: "upload_file",
    label: "Admissions",
    desc: "Apply for 2025–26",
    href: "/admissions",
    color: "text-[#003994]",
    bg: "bg-[#f3f3f6]",
    activeBg: "group-hover:bg-[#dae2ff]",
  },
  {
    icon: "edit_square",
    label: "Activities",
    desc: "Clubs, sports & arts",
    href: "/activities",
    color: "text-[#904d00]",
    bg: "bg-[#f3f3f6]",
    activeBg: "group-hover:bg-[#ffdcc3]",
  },
  {
    icon: "apartment",
    label: "Campus Tour",
    desc: "Explore facilities",
    href: "/campus",
    color: "text-[#003994]",
    bg: "bg-[#f3f3f6]",
    activeBg: "group-hover:bg-[#dae2ff]",
  },
  {
    icon: "military_tech",
    label: "Achievements",
    desc: "593/600 State Record",
    href: "/achievements",
    color: "text-[#2451b2]",
    bg: "bg-[#2451b2]",
    activeBg: "",
    featured: true,
  },
];

const continueReading = [
  {
    title: "Machine Learning & AI Integration in Modern Education",
    subtitle: "How Sri Chanukya leads the way with AI-powered classrooms.",
    href: "/academics",
    img: "/images/campus/technology.jpg",
    tag: "Academics",
    tagColor: "text-[#904d00]",
    tagIcon: "auto_awesome",
    progress: 72,
    page: "p. 4 / 6",
    meta: "Updated this term",
  },
  {
    title: "Cognitive Science & Holistic Learning Approaches",
    subtitle: "Synaptic understanding: how our curriculum is built around how children learn.",
    href: "/academics",
    img: "/images/campus/classrooms.jpg",
    tag: "Research",
    tagColor: "text-[#6c2d00]",
    tagIcon: "slideshow",
    progress: 38,
    page: "p. 2 / 5",
    meta: "Faculty curated",
  },
  {
    title: "Student Life & Extracurricular Excellence",
    subtitle: "Beyond academics — clubs, sports, arts, and the rhythm of a balanced school day.",
    href: "/student-life",
    img: "/images/campus/sports.jpg",
    tag: "Student Life",
    tagColor: "text-[#003994]",
    tagIcon: "brush",
    progress: 55,
    page: "Gallery",
    meta: "Photo collection",
  },
];

const recentDocs = [
  {
    icon: "description",
    iconBg: "bg-[#dae2ff]/60 text-[#003994]",
    name: "Admissions Requirements & Process 2025–26",
    meta: "PDF Guide · 8 pages",
    tag: "Admissions",
    tagBg: "bg-[#eeeef0] text-[#1a1c1e]",
    date: "Updated Sep 2025",
    href: "/admissions",
  },
  {
    icon: "edit_note",
    iconBg: "bg-[#ffdcc3]/60 text-[#904d00]",
    name: "AP SSC Board Topper Achievement — 593/600",
    meta: "Announcement · 4 pages",
    tag: "Achievement",
    tagBg: "bg-[#ffdcc3]/60 text-[#6e3900]",
    date: "June 2026",
    href: "/achievements",
  },
  {
    icon: "auto_awesome",
    iconBg: "bg-[#ffdbca]/50 text-[#6c2d00]",
    name: "AI & Robotics Curriculum Overview",
    meta: "Programme Sheet · 12 pages",
    tag: "Academics",
    tagBg: "bg-[#ffdbca]/50 text-[#783200]",
    date: "Sep 2025",
    href: "/academics",
  },
  {
    icon: "event",
    iconBg: "bg-[#dae2ff]/60 text-[#003994]",
    name: "Annual School Calendar & Events 2025–26",
    meta: "Schedule · Full Year",
    tag: "Events",
    tagBg: "bg-[#eeeef0] text-[#1a1c1e]",
    date: "Sep 2025",
    href: "/events",
  },
];

export default function HeroSection() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      let h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, "0");
      const ampm = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
      setTime(`${h}:${m} ${ampm}`);
    };
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <section className="min-h-screen bg-[#f9f9fc] px-4 sm:px-6 pb-16 overflow-hidden w-full">
      {/* Ambient glow */}
      <div className="absolute top-20 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#dae2ff]/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto w-full">
        {/* 1. Warm Greeting Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 py-6 sm:py-10">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-[#434652] flex-wrap">
              <span className="font-label-md text-[11px] uppercase tracking-[0.08em] font-semibold text-[#904d00]">
                Scholar Workspace
              </span>
              <span className="w-1 h-1 rounded-full bg-[#c4c6d4]"></span>
              <span className="font-code-sm text-[11px]">Academic Year 2025–26</span>
            </div>
            <h1 className="font-serif text-[clamp(1.75rem,5vw,3rem)] text-[#1a1c1e] tracking-tight leading-tight">
              {getGreeting()},{" "}
              <span className="italic text-[#003994]">Welcome</span>{" "}
              <span className="inline-block">👋</span>
            </h1>
            <p className="font-serif italic text-[14px] sm:text-[15px] text-[#434652] max-w-xl">
              Explore Sri Chanukya School — 25+ years of excellence in Pinnintipeta. Discover academics, campus life, and admissions.
            </p>
          </div>

          {/* Status Pill */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-[0_1px_4px_rgba(30,32,34,0.06)] border border-[#eeeef0] self-start md:self-auto max-w-full">
            <div className="flex items-center gap-1.5 text-[#003994]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#003994] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#003994]"></span>
              </span>
              <span className="font-label-md text-[10px] sm:text-[11px] font-semibold text-[#003994] uppercase tracking-wider">
                Admissions Open
              </span>
            </div>
            <span className="w-px h-3.5 bg-[#e2e2e5]"></span>
            <div className="flex items-center gap-1 text-[#434652] font-code-sm text-[11px]">
              <span className="material-symbols-outlined text-[13px]">schedule</span>
              <span id="live-clock">{time}</span>
            </div>
            <span className="w-px h-3.5 bg-[#e2e2e5]"></span>
            <span className="font-label-md text-[10px] sm:text-[11px] px-2 py-0.5 bg-[#eeeef0] text-[#1a1c1e] rounded">
              Estd. 2000
            </span>
          </div>
        </section>

        {/* 2. Document Drop / Quick Intro Banner */}
        <section className="w-full mb-8 sm:mb-12">
          <div className="relative group rounded-xl bg-white p-5 sm:p-8 shadow-[0_1px_4px_rgba(30,32,34,0.05)] border border-[#eeeef0] hover:shadow-[0_4px_20px_-4px_rgba(30,32,34,0.10)] transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[radial-gradient(#1a1c1e_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                <div className="w-16 h-16 rounded-xl bg-[#002766] p-2 border border-[#f59e0b]/40 shadow-[0_4px_12px_rgba(0,57,148,0.2)] flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shrink-0">
                  <Image
                    src="/logo-mark.svg"
                    alt="Sri Chanukya School Crest"
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <span className="font-headline-sm text-[18px] text-[#1a1c1e]">
                      Sri Chanukya School, Pinnintipeta
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-[#ffdcc3] text-[#6e3900]">
                      593/600 Record
                    </span>
                  </div>
                  <p className="font-body-md text-[14px] text-[#434652] max-w-md">
                    AP State Board English Medium school offering Playschool to Class 10 with integrated AI, Robotics, IIT-JEE & NEET Foundation.
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-1.5">
                    {["AI Learning", "Robotics Lab", "IIT-JEE Prep", "NEET Foundation", "Sports"].map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-[#eeeef0] text-[#434652] font-code-sm text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <Link
                  href="/admissions"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#003994] text-white font-label-lg text-[13px] shadow-sm hover:bg-[#2451b2] active:scale-[0.985] transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">assignment_ind</span>
                  <span>Apply for Admission</span>
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#f3f3f6] text-[#1a1c1e] font-label-lg text-[13px] hover:bg-[#eeeef0] transition-colors border border-[#eeeef0]"
                >
                  <span className="material-symbols-outlined text-[16px]">phone</span>
                  <span>Contact School</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Quick Actions */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline-sm text-[18px] text-[#1a1c1e]">Quick Actions</h2>
            <span className="font-label-md text-[11px] text-[#434652] uppercase tracking-wider">Explore School</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {quickActions.map((action, i) => (
              <Link
                key={i}
                href={action.href}
                className={`group relative flex flex-col p-3 sm:p-4 rounded-xl shadow-[0_1px_3px_rgba(30,32,34,0.04)] hover:shadow-[0_4px_12px_-2px_rgba(30,32,34,0.08)] hover:-translate-y-0.5 transition-all text-left overflow-hidden border ${
                  action.featured
                    ? "bg-[#2451b2] border-[#2451b2]"
                    : "bg-white border-[#eeeef0]"
                }`}
              >
                {action.featured && (
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] uppercase font-bold tracking-wider bg-[#dae2ff]/30 text-[#dae2ff]">
                    Record
                  </div>
                )}
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors ${
                    action.featured
                      ? "bg-white/20 text-white"
                      : `${action.bg} ${action.color} ${action.activeBg}`
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{action.icon}</span>
                </div>
                <span className={`font-label-lg text-[13px] font-semibold ${action.featured ? "text-white" : "text-[#1a1c1e]"}`}>
                  {action.label}
                </span>
                <span className={`font-body-sm text-[12px] mt-0.5 ${action.featured ? "text-[#dae2ff]/80" : "text-[#434652]"}`}>
                  {action.desc}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Continue Reading / Featured Pages */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <h2 className="font-headline-sm text-[18px] text-[#1a1c1e]">Explore Our World</h2>
              <span className="px-2 py-0.5 rounded-full bg-[#e8e8ea] font-label-md text-[11px] text-[#434652]">
                3 Highlights
              </span>
            </div>
            <Link href="/academics" className="font-label-lg text-[13px] text-[#003994] hover:underline flex items-center gap-1">
              <span>View all</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {continueReading.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="group relative flex flex-col rounded-xl bg-white shadow-[0_1px_3px_rgba(30,32,34,0.04)] hover:shadow-[0_4px_20px_-4px_rgba(30,32,34,0.10)] hover:-translate-y-1 transition-all overflow-hidden border border-[#eeeef0]"
              >
                <div className="relative h-44 w-full overflow-hidden bg-[#eeeef0]">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Progress Badge */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm flex items-center justify-between">
                    <span className="font-code-sm text-[11px] text-[#1a1c1e]">{item.page}</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-16 h-1.5 bg-[#e8e8ea] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#003994] rounded-full"
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                      <span className="font-label-md text-[11px] font-bold text-[#003994]">
                        {item.progress}%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-grow gap-2">
                  <div className="flex items-center justify-between text-[#434652] font-code-sm text-[11px]">
                    <span className={`flex items-center gap-1 font-semibold ${item.tagColor}`}>
                      <span className="material-symbols-outlined text-[13px]">{item.tagIcon}</span>
                      {item.tag}
                    </span>
                    <span>{item.meta}</span>
                  </div>
                  <h3 className="font-headline-md text-[15px] text-[#1a1c1e] group-hover:text-[#003994] transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-serif italic text-[13px] text-[#434652] line-clamp-2 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Recent Documents / Quick Links Table */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-headline-sm text-[18px] text-[#1a1c1e]">School Resources</h2>
              <p className="font-body-sm text-[12px] text-[#434652]">Guides, announcements and programme sheets.</p>
            </div>
            <div className="flex items-center bg-[#f3f3f6] p-0.5 rounded-xl self-start sm:self-auto border border-[#eeeef0]">
              {["All", "Admissions", "Academics", "Events"].map((f, i) => (
                <button
                  key={f}
                  className={`px-3 py-1.5 rounded-lg font-label-lg text-[12px] transition-all ${
                    i === 0
                      ? "bg-white text-[#1a1c1e] shadow-sm border border-[#eeeef0]"
                      : "text-[#434652] hover:text-[#1a1c1e]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-[0_1px_3px_rgba(30,32,34,0.04)] border border-[#eeeef0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#f3f3f6]/70 text-[#434652] font-label-md text-[10px] uppercase tracking-wider">
                    <th className="py-3 px-4">Resource</th>
                    <th className="py-3 px-3 hidden sm:table-cell">Category</th>
                    <th className="py-3 px-3 hidden md:table-cell">Date</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3f3f6]">
                  {recentDocs.map((doc, i) => (
                    <tr key={i} className="hover:bg-[#f3f3f6]/50 transition-colors group">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${doc.iconBg}`}>
                            <span className="material-symbols-outlined text-[18px]">{doc.icon}</span>
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-label-lg text-[13px] text-[#1a1c1e] group-hover:text-[#003994] transition-colors truncate">
                              {doc.name}
                            </span>
                            <span className="font-code-sm text-[11px] text-[#434652]">{doc.meta}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 hidden sm:table-cell">
                        <span className={`px-2 py-0.5 rounded-full font-label-md text-[10px] ${doc.tagBg}`}>
                          {doc.tag}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-code-sm text-[11px] text-[#434652] hidden md:table-cell">
                        {doc.date}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1 text-[#434652]">
                          <button className="p-1.5 rounded hover:text-[#003994] hover:bg-[#eeeef0] transition-colors" title="Bookmark">
                            <span className="material-symbols-outlined text-[16px]">bookmark</span>
                          </button>
                          <Link
                            href={doc.href}
                            className="px-3 py-1 rounded-xl bg-[#eeeef0] text-[#1a1c1e] font-label-lg text-[12px] hover:bg-[#003994] hover:text-white transition-all"
                          >
                            Open
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-4 py-3 bg-[#f3f3f6]/40 text-[#434652] font-body-sm text-[12px] border-t border-[#eeeef0]">
              <span>Showing 4 of 12 resources</span>
              <div className="flex items-center gap-1">
                <button className="p-1 rounded hover:bg-[#eeeef0] disabled:opacity-30" disabled>
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                <span className="font-code-sm text-[11px] px-2">Page 1 of 3</span>
                <button className="p-1 rounded hover:bg-[#eeeef0]">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
