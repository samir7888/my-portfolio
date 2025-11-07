import MyEducation from "./component/education";
import IntroSection from "./component/intro-section";
import { Navbar } from "./component/navbar";
import ProjectSection from "./component/projects-section";

export default function Home() {
  return (
    <div className="relative min-h-screen dark:bg-black flex flex-col justify-between">
      <div>

        <IntroSection />
        <ProjectSection />
        <MyEducation />
      </div>
      <div className="fixed bottom-12 z-20  left-1/2 -translate-x-1/2">
        <Navbar />
      </div>
    </div>
  );
}
