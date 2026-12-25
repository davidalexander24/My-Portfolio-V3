import ExperienceEducation from './components/ExperienceEducation';
import TechStack from './components/TechStack';
import Footers from './components/Footers';
import Projects from './components/Projects';
import PortfolioChatbot from "./components/PortfolioChatbot";
import Hero from './components/Hero';
import Background from './components/Background';

export default function Home() {
  return (
    <div className="min-h-screen grays flex flex-col text-gray-300">
      <Background />
      <main className="flex-grow w-full flex justify-center overflow-x-hidden relative z-10">
        <div className="w-full max-w-[800px] px-4 sm:px-6 flex flex-col gap-3 pt-10 md:pt-32 animate-fade-in2">
          <Hero />
          <ExperienceEducation />
          <TechStack />
          <Projects />
          <PortfolioChatbot />
        </div>
      </main>
      <Footers />
    </div>
  );
}
