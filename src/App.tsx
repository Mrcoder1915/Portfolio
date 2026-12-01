import { BrowserRouter } from "react-router-dom";
import Header from "./components/header.js";
import Profile from "./components/profile.js";
import About from "./components/about.js";
import Experience from "./components/experience.js";
import Technology from "./components/technology.js";
import Project from "./components/Project.js";
function App() {
  return (
    <BrowserRouter>
      <main className="w-full 3xl:mx-auto  3xl:max-w-[1920px] mt-[67px] select-none">
        <Header />
        <div className="w-full md:flex relative 3xl:max-w-[1920px]">
          <Profile />
          <div className="w-full md:w-[50%] relative md:absolute md:top-0 md:right-0 overflow-hidden bg-[#1C1A1A]">
            <About />
            <Experience />
            <Technology />
            <Project />
          </div>
        </div>
      </main>
    </BrowserRouter>
  );
}

export default App;
