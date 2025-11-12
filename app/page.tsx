import AboutMe from "./component/about";
import MyEducation from "./component/education";
import IntroSection from "./component/intro-section";
import { Navbar } from "./component/navbar";
import ProjectSection from "./component/projects-section";
import WorkedPlaces from "./component/worked-places";

export default function Home() {
  return (
    <div className="relative min-h-screen dark:bg-black flex flex-col justify-between pb-34">
      <div>

        <IntroSection />
        <AboutMe />
        <WorkedPlaces />
        <ProjectSection />
        <MyEducation />
      </div>
      <div className="fixed bottom-12 z-20  left-1/2 -translate-x-1/2">
        <Navbar />
      </div>
    </div>
  );
}
