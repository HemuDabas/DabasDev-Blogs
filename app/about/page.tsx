import {
  Code2,
  Globe,
  Database,
  Cpu,
  Terminal,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function AboutPage() {
  const skills = [
    {
      icon: <Globe className="w-6 h-6 text-blue-400" />,
      title: "Frontend Excellence",
      description:
        "Crafting immersive user interfaces with React and Next.js, focusing on performance, accessibility, and modern aesthetics.",
    },
    {
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      title: "Backend & Database",
      description:
        "Architecting robust server-side logic and managing scalable data solutions with MongoDB and Node.js.",
    },
    {
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      title: "Full-Stack Integration",
      description:
        "Bridging the gap between client and server with seamless REST API development and state management.",
    },
    {
      icon: <Terminal className="w-6 h-6 text-amber-400" />,
      title: "Modern Tooling",
      description:
        "Leveraging TypeScript, Tailwind CSS, and advanced Next.js features like Server Components and Actions.",
    },
  ];

  return (
    <div className="w-full">
      <Navbar />

      {/* Main container with navbar spacing */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-12">

        {/* HERO */}
        <div className="relative mb-16 md:mb-24">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-soft rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-soft rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center space-y-6">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-soft border border-brand-soft text-brand-primary text-xs font-semibold uppercase tracking-wider">
              <Code2 className="w-4 h-4" />
              Full-Stack Developer
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              I am{" "}
              <span className="brand-gradient bg-clip-text text-white rounded-xl">
                Kuldeep Dabas
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              A dedicated software engineer specializing in building
              high-performance static and dynamic web applications. I transform
              complex ideas into elegant digital solutions.
            </p>

          </div>
        </div>

        {/* BIO + SKILLS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mb-16 md:mb-20 items-center">

          {/* LEFT TEXT */}
          <div className="space-y-6">

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Professional Journey
            </h2>

            <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">
              As a Full-Stack Developer, my core philosophy is built around
              efficiency, scalability, and user-centric design. I specialize in
              the modern web ecosystem, primarily utilizing Next.js,
              React, and MongoDB to deliver seamless full-stack
              experiences.
            </p>

            <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">
              From handling complex RESTful APIs to meticulous UI styling, I
              take pride in every line of code I write. This blog serves as a
              platform to share my technical explorations, insights, and the
              lessons I've learned while navigating the ever-evolving landscape
              of software development.
            </p>

            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-[var(--brand-primary)] font-semibold hover:gap-3 transition-all"
              >
                Explore my latest blogs
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

          </div>

          {/* SKILLS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {skills.map((skill, idx) => (
              <div
                key={idx}
                className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-neutral-700 transition-colors group"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>

                <h3 className="font-bold text-white mb-2 text-sm sm:text-base">
                  {skill.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-500">
                  {skill.description}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* CTA */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-10 relative overflow-hidden text-center">

          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)]/50 to-transparent" />

          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">
            Why follow this blog?
          </h2>

          <p className="text-neutral-400 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
            In an industry that moves at lightning speed, staying updated is
            key. I document real-world challenges, deep dives into frameworks,
            and optimization techniques that you can apply directly to your
            projects.
          </p>

          <div className="flex justify-center">
            <Link
              href="/admin/login"
              className="px-6 sm:px-8 py-3 bg-white text-black rounded-xl font-bold hover:bg-neutral-200 transition-all active:scale-95"
            >
              Join the Community
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}