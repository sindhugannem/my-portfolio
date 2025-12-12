import React, { useState } from "react";

// ------------------------------
// PROJECT DATA
// ------------------------------
const projects = [
  {
    title: "Real-Time Facial Emotion Detection System",
    year: 2025,
    tech: "Python • OpenCV • TensorFlow/Keras",
    description:
      "A CNN-based real-time emotion detection system that identifies multiple facial expressions from live video input.",
  },
  {
    title: "Plagiarism Analyzer",
    year: 2024,
    tech: "Python • NLP",
    description:
      "A text similarity tool using NLP techniques to detect plagiarism with preprocessing, tokenization, and scoring.",
  },
  {
    title: "E-Commerce Web Application (Full-Stack)",
    year: 2025,
    tech: "React • FastAPI • MongoDB • Docker",
    description:
      "A full-stack e-commerce platform with product listing, cart, checkout flow, REST APIs, and Docker deployment.",
  },
];

// ------------------------------
// SKILL ICONS
// ------------------------------
const skillIcons = [
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
];

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={
        dark
          ? "dark bg-[#1C1C1E] text-white min-h-screen font-[Inter]"
          : "bg-[#F5F5F7] text-[#1C1C1E] min-h-screen font-[Inter]"
      }
    >
      {/* ------------------------------ HEADER ------------------------------ */}
      <header className="bg-white/70 dark:bg-white/10 backdrop-blur-xl border-b border-gray-300 dark:border-gray-700 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">Sindhu</h1>

          <nav className="space-x-6 text-sm text-[#3A3A3C] dark:text-gray-300">
            <a href="#projects" className="hover:text-[#0071E3] transition">Projects</a>
            <a href="#about" className="hover:text-[#0071E3] transition">About</a>
            <a href="#skills" className="hover:text-[#0071E3] transition">Skills</a>
            <a href="#contact" className="hover:text-[#0071E3] transition">Contact</a>
          </nav>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded-lg border dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 transition text-sm"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </header>

      {/* ------------------------------ MAIN CONTENT ------------------------------ */}
      <main className="max-w-5xl mx-auto px-6 py-12 fade-in">

        {/* ------------------------------ HERO SECTION ------------------------------ */}
        <section className="bg-gradient-to-br from-white/70 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-10 rounded-3xl shadow-inner grid md:grid-cols-2 gap-10 items-center float">
          <div>
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
              Hi — I'm Sindhu
            </h2>

            <p className="mt-4 text-lg text-[#3A3A3C] dark:text-gray-300 leading-relaxed">
              Full-stack developer with a passion for building clean, modern applications,
              AI tools, and beautiful user experiences.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="/Sindhu_Portfolio.pdf"
                className="bg-[#0071E3] text-white px-5 py-2.5 rounded-lg text-sm shadow hover:bg-[#147CE5] transition"
                target="_blank"
              >
                Download Portfolio
              </a>

              <a
                href="https://github.com/sindhugannem"
                className="border border-gray-300 dark:border-gray-600 px-5 py-2.5 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Removed placeholder image */}
          <div className="hidden md:block backdrop-blur-xl bg-white/20 dark:bg-white/5 p-6 rounded-2xl shadow-lg border border-white/30 float"></div>
        </section>

        {/* ------------------------------ PROJECTS ------------------------------ */}
        <section id="projects" className="mt-20 fade-in">
          <h3 className="text-2xl font-semibold">Projects</h3>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div
                key={p.title}
                className="float bg-white dark:bg-gray-900 p-6 rounded-2xl border hover:shadow-[0_0_20px_rgba(0,113,227,0.3)] border-gray-200 dark:border-gray-700 transition-all"
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-semibold">{p.title}</h4>
                  <span className="text-sm opacity-70">{p.year}</span>
                </div>

                <p className="text-sm opacity-70 mt-2">{p.tech}</p>
                <p className="mt-3">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------ SKILLS ------------------------------ */}
        <section id="skills" className="mt-20 fade-in">
          <h3 className="text-2xl font-semibold">Skills</h3>

          <div className="mt-8 grid grid-cols-3 md:grid-cols-5 gap-6">
            {skillIcons.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col items-center bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition"
              >
                <img src={skill.logo} alt={skill.name} className="w-6 h-6 md:w-8 md:h-8" />
                <p className="mt-2 text-sm">{skill.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------ ABOUT ------------------------------ */}
        <section id="about" className="mt-20 fade-in">
          <h3 className="text-2xl font-semibold">About Me</h3>

          <p className="mt-4 leading-relaxed opacity-90">
            I am a Computer Science student passionate about building modern,
            user-friendly solutions using full-stack development and AI.
            I love working on problem-solving, UI design, and impactful software.
          </p>
        </section>

        {/* ------------------------------ CONTACT ------------------------------ */}
        <section id="contact" className="mt-20 mb-24 fade-in">
          <h3 className="text-2xl font-semibold">Contact</h3>

          <p className="mt-2 opacity-90">
            Open to internships and entry-level developer opportunities!
          </p>

          <div className="mt-4 space-y-2 text-sm">
            <p><strong>Email:</strong> gannemsindhu@gmail.com</p>
            <p><strong>Phone:</strong> +91-9966714256</p>
            <p><strong>GitHub:</strong> github.com/sindhugannem</p>
            <p><strong>LinkedIn:</strong> linkedin.com/in/sindhugannem</p>
          </div>
        </section>
      </main>

      {/* ------------------------------ FOOTER ------------------------------ */}
      <footer className="text-center py-6 text-sm opacity-70 border-t dark:border-gray-700">
        © {new Date().getFullYear()} Sindhu — Built with React & Tailwind CSS
      </footer>
    </div>
  );
}
