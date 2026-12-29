import React, { useEffect, useRef, useState } from "react";
import Header from "./components/layout/Header.jsx";
import Hero from "./components/sections/Hero.jsx";
import Marquee from "./components/sections/Marquee.jsx";
import Metrics from "./components/sections/Metrics.jsx";
import MernArchitecture from "./components/sections/MernArchitecture.jsx";
import Projects from "./components/sections/Projects.jsx";
import Experience from "./components/sections/Experience.jsx";
import Contact from "./components/sections/Contact.jsx";
import ProjectModal from "./components/projects/ProjectModal.jsx";
import Preloader from "./components/animations/Preloader.jsx";
import AnimationProvider from "./components/animations/AnimationProvider.jsx";
export default function App() {
    const [project, setProject] = useState(null), [toast, setToast] = useState(""); const timer = useRef(null);
    function showToast(message) { setToast(message); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(""), 3500); }
    useEffect(() => () => clearTimeout(timer.current), []);
    return <><Preloader /><Header /><main><Hero /><Marquee /><Metrics /><MernArchitecture /><Projects onSelect={setProject} /><Experience /></main><Contact showToast={showToast} />
        {project && <ProjectModal key={project} projectKey={project} onClose={() => setProject(null)} />}
        <div role="status" id="toast-msg" className={`bg-[#FF4D00] text-white border border-white px-5 py-3.5 font-mono-tech text-xs font-bold shadow-2xl ${toast ? "show" : ""}`}>{toast}</div><AnimationProvider /></>;
}
