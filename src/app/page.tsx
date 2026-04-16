import HeroSection from '@/components/HeroSection';
import IntroductionSection from '@/components/IntroductionSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectSection from '@/components/ProjectSection';
import ActivitiesSection from '@/components/ActivitiesSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-[#EFECE3] font-sans">
      <HeroSection />
      <div className="w-full max-w-[1180px] px-0 pb-10">
        <IntroductionSection />
        <SkillsSection />
        <ProjectSection />
        <ActivitiesSection />
        <ContactSection />
      </div>
    </div>
  );
}
