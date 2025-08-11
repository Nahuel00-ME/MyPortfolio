import React from "react";
import MiComponente from "./components/Home";
import Projects from "./components/projects";
import AboutMe from "./components/AboutMe";
import FloatingNav from "./components/FloatingNav";
import Contact from "./components/ContactMe";
import TechStack from "./components/TechStack";

function App() {
  return <>
    < MiComponente/>
    <AboutMe />
    <Projects />
    <TechStack />
    <Contact />
    <FloatingNav />


  </>

}
export default App;
