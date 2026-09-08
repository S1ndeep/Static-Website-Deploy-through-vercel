import HeroSection from "@/components/sections/HeroSection";
import EmotionalStatement from "@/components/sections/EmotionalStatement";
import ChildThriveSection from "@/components/sections/ChildThriveSection";
import MoreThanSchoolSection from "@/components/sections/MoreThanSchoolSection";
import DayJourneySection from "@/components/sections/DayJourneySection";
import ClassroomWorldSection from "@/components/sections/ClassroomWorldSection";
import ReadyForTomorrowSection from "@/components/sections/ReadyForTomorrowSection";
import CampusExperienceSection from "@/components/sections/CampusExperienceSection";
import StudentStoriesSection from "@/components/sections/StudentStoriesSection";
import EditorialAchievementsSection from "@/components/sections/EditorialAchievementsSection";
import EventsStorySection from "@/components/sections/EventsStorySection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import ParentCommunitySection from "@/components/sections/ParentCommunitySection";
import AdmissionsJourneySection from "@/components/sections/AdmissionsJourneySection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      {/* 01. Editorial Hero */}
      <HeroSection />

      {/* 02. The Emotional Hook */}
      <EmotionalStatement />

      {/* 03. What Makes a Child Thrive? */}
      <ChildThriveSection />

      {/* 04. More Than a School */}
      <MoreThanSchoolSection />

      {/* 05. A Day at Sri Chanukya */}
      <DayJourneySection />

      {/* 06. The Classroom Becomes a World */}
      <ClassroomWorldSection />

      {/* 07. Ready for Tomorrow (Balanced Future Vision) */}
      <ReadyForTomorrowSection />

      {/* 08. Campus Experience ("Explore Their World") */}
      <CampusExperienceSection />

      {/* 09. Student Stories ("Every Child Has a Story") */}
      <StudentStoriesSection />

      {/* 10. Editorial Achievements Archive (593/600 State Record) */}
      <EditorialAchievementsSection />

      {/* 11. Events Story Calendar */}
      <EventsStorySection />

      {/* 12. Leadership & Founders' Message */}
      <LeadershipSection />

      {/* 13. Why Parents Choose Sri Chanukya & Transport */}
      <ParentCommunitySection />

      {/* 14. Admissions Journey ("Where Should Their Journey Begin?") */}
      <AdmissionsJourneySection />

      {/* 15. Dramatic Final CTA */}
      <FinalCTASection />
    </>
  );
}
