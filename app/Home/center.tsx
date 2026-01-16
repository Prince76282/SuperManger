"use client";
import LogoLoop from "@/components/LogoLoop";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
} from "react-icons/si";

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
];

import { useState } from "react";
import { Mail, User, ArrowRight, Layers } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"mail" | "go">("mail");

  return (
    <main className="w-full bg-white">
      {/* ================= Trusted Section (TEXT UNCHANGED) ================= */}
      <div className="pt-12 pb-8">
        <p className="text-center text-gray-600 text-lg mb-8 font-medium">
          Trusted by the most innovative companies in the world
        </p>

        <div className="relative h-[120px] overflow-hidden  border-gray-200">
          <LogoLoop
            logos={techLogos}
            speed={120}
            direction="left"
            logoHeight={48}
            gap={48}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
          />
        </div>
      </div>

      {/* ================= Header ================= */}
      <div className="px-6 md:px-12 py-10">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10 gap-4">
          <h1 className="text-4xl md:text-5xl text-gray-900 tracking-tight font-normal">
            Your Superhuman suite
            <span className="animate-pulse font-light">|</span>
          </h1>

          <button className="border border-purple-300 text-purple-700 px-6 py-2 rounded hover:bg-purple-50 transition font-medium text-sm">
            Get the suite
          </button>
        </div>

        {/* ================= Tabs ================= */}
        <div className="grid grid-cols-2 border border-gray-200 rounded-sm overflow-hidden">
          <Tab
            icon={<Mail size={16} />}
            label="Mail"
            active={activeTab === "mail"}
            onClick={() => setActiveTab("mail")}
          />
          <Tab
            icon={<User size={16} />}
            label="Go"
            active={activeTab === "go"}
            onClick={() => setActiveTab("go")}
          />
        </div>
      </div>

      <div className="border-t border-gray-200 border-dashed mx-6 md:mx-12" />

      {/* ================= Content Switch ================= */}
      {activeTab === "mail" && <MailContent />}
      {activeTab === "go" && <GoContent />}
    </main>
  );
}

/* ================= Tab Button ================= */
function Tab({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 py-4 transition font-medium ${
        active
          ? "bg-gray-100 text-gray-900"
          : "bg-white text-gray-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

/* ================= Mail Content ================= */
function MailContent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 bg-gray-50/50">
      <div className="p-8 md:p-16 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center">
            <Mail size={14} className="text-white" />
          </div>
          <span className="text-gray-700 font-medium">Mail</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-medium text-gray-900 mb-6">
          The most productive email app ever made
        </h2>

        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Fly through your inbox twice as fast, stay focused, and save up to 4
          hours every single week with powerful shortcuts and AI.
        </p>

        <button className="text-purple-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
          Learn more about Mail <ArrowRight size={16} />
        </button>
      </div>

      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-purple-200 to-blue-200">
        <Layers size={120} className="text-purple-500/40" />
      </div>
    </div>
  );
}

/* ================= Go Content ================= */
function GoContent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 bg-gray-50/50">
      <div className="p-8 md:p-16 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center">
            <User size={14} className="text-white" />
          </div>
          <span className="text-gray-700 font-medium">Go</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-medium text-gray-900 mb-6">
          Your AI assistant, everywhere you work
        </h2>

        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Instantly summarize meetings, draft responses, and get answers across
          all your tools — without switching context.
        </p>

        <button className="text-red-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
          Learn more about Go <ArrowRight size={16} />
        </button>
      </div>

      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-red-200 to-orange-200">
        <User size={120} className="text-red-500/40" />
      </div>
    </div>
  );
}
