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

export default function HomePage() {
  return (
    <main className="bg-white text-gray-900">
      {/* ================= HERO ================= */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
          Designed for humans.
          <br />
          Built for enterprises.
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-lg">
          Superhuman is a suite of apps and agents that helps your team focus,
          write with confidence, collaborate more effectively, and save hours
          every week.
        </p>

        <button className="mt-10 inline-flex items-center justify-center rounded-md bg-[#6d56a8] px-6 py-3 text-sm font-medium text-white hover:bg-[#5a4691] transition">
          Request early access
        </button>
      </section>

      {/* ================= TRUSTED BY ================= */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <p className="text-center text-lg text-gray-500 mb-6">
          Trusted by teams at
        </p>

        <div className="relative h-[120px] overflow-hidden border-gray-200 rounded-md">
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
      </section>

      {/* ================= FEATURES ================= */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold">
            Solutions built for
            <br />
            highly productive teams
          </h2>
          <p className="mt-4 text-gray-600">
            Give your team superpowers everywhere they work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
          {/* Feature 1 */}
          <Feature
            title="Go: Intelligence that limits context switching"
            description="Give your team proactive AI assistance that travels with them, adapting to unique work styles so everyone can stay in flow."
            icon={
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
            }
          />

          {/* Feature 2 */}
          <Feature
            title="Grammarly: Agent-powered clarity in your writing"
            description="Create better team alignment through clearer, faster communication with a writing partner trusted by 40M+ users daily."
            icon={
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 14v-4m0-4h.01" />
            }
          />

          {/* Feature 3 */}
          <Feature
            title="Coda: The all-in-one collaborative workspace"
            description="Organize your scattered docs, data, and teams in one workspace that offers powerful project management capabilities."
            icon={<rect x="3" y="3" width="18" height="18" rx="2" />}
          />

          {/* Feature 4 */}
          <Feature
            title="Mail: The most productive mail app ever made"
            description="Save your team four hours per week by helping them move through their inbox faster."
            icon={<path d="M4 4h16v12H4zM22 6 12 13 2 6" />}
          />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-5xl mx-auto px-6 pb-24 text-center">
        <button className="inline-flex items-center justify-center rounded-md bg-[#6d56a8] px-6 py-3 text-sm font-medium text-white hover:bg-[#5a4691] transition">
          Request early access
        </button>
      </section>
    </main>
  );
}

/* ================= FEATURE COMPONENT ================= */

function Feature({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="h-5 w-5 text-gray-900"
        >
          {icon}
        </svg>
      </div>

      <h3 className="text-lg font-medium mb-3">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
