import AboutMe from "./component/about";
import MyEducation from "./component/education";
import IntroSection from "./component/intro-section";
import { Navbar } from "./component/navbar";
import ProjectSection from "./component/projects-section";
import WorkedPlaces from "./component/worked-places";
import Skills from "./component/skills";
import { Chatbot } from "./component/chatbot";

export default function Home() {
  return (
    <div className="relative min-h-screen dark:bg-black flex flex-col justify-between pb-34">
      <div className="px-2 md:px-0">

        <IntroSection />
        <AboutMe />
        <div className="relative">

        <WorkedPlaces />
        <Skills />
        <ProjectSection />
          </div>
        <MyEducation />
      </div>
      <div className="fixed bottom-22 md:bottom-12 z-20  left-1/2 -translate-x-1/2">
        <Navbar />
      </div>
      <Chatbot />
    </div>
  );
}
