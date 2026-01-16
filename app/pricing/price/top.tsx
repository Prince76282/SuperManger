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

export default function PricingPage() {
  return (
    <main className="bg-[#f7f5f2] text-[#111] font-sans pb-20">
      <div className="max-w-[1200px] mx-auto px-5">
        {/* ================= HEADER ================= */}
        <header className="text-center pt-20 pb-10">
          <h1 className="text-5xl font-semibold mb-10">
            Your Superhuman suite
          </h1>

          <div className="inline-flex flex-wrap justify-center gap-10 bg-white px-8 py-4 rounded-xl shadow-sm mb-12">
            {[
              ["✉️", "Mail", "The most productive email app ever made"],
              ["G", "Grammarly", "Everyone's favorite AI writing partner"],
              ["C", "Coda", "The all-in-one AI workspace for teams"],
              ["🚶", "Go", "AI that works in every app you use"],
            ].map(([icon, title, desc], i) => (
              <div key={i} className="flex items-center gap-3 text-left">
                <div className="text-lg font-bold">{icon}</div>
                <div>
                  <h4 className="text-sm font-semibold">{title}</h4>
                  <p className="text-xs text-gray-600 max-w-[160px] leading-snug">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* ================= PRICING GRID ================= */}
        <section className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 items-stretch">
          <Plan
            audience="For individuals"
            name="Free"
            desc="Get started with AI assistance in all your favorite apps."
            price="₹0"
            button="Get Superhuman Free"
            outline
            features={[
              "Chat with AI that works in every application and tab",
              "Write without mistakes in 6 languages",
              "Write with AI that adapts to your voice and tone",
              "Create collaborative docs with tables, charts, Kanban boards, and forms",
              "Speed up workflows in docs with formulas and automations",
            ]}
          />

          <Plan
            audience="For professionals and small teams"
            name="Pro"
            desc="Stay ahead with proactive AI that works everywhere you do."
            price="₹983"
            subPrice={`per member / month, billed annually
₹2499 when billed monthly`}
            button="Get Superhuman Pro"
            outline
            features={[
              "Unlimited paragraph rewrites and translations in 19 languages",
              "Spot AI-generated text and fix accidental plagiarism",
              "Ensure your writing is always on brand",
              "Publish docs to custom domains with your team's branding",
              "Unlimited doc size with 30-day version history",
              "AI templates and insights",
            ]}
          />

          <Plan
            highlight
            audience="For growing businesses"
            name="Business"
            desc="Grow faster with AI that understands your business."
            price="₹2700"
            subPrice={`per member / month, billed annually
₹3299 when billed monthly`}
            button="Get Superhuman Business"
            filled
            features={[
              "Save 4 hours every single week with email productivity",
              "AI-powered inbox organization",
              "Personalized AI email writing",
              "HubSpot, Salesforce, Pipedrive inbox integrations",
              "Unlimited automations and version history",
              "Sync Jira, GitHub, Figma, and more",
            ]}
          />

          <Plan
            audience="For organizations"
            name="Enterprise"
            desc="Scale enterprise-grade AI with advanced security and controls."
            price="Custom"
            button="Request early access"
            outline
            features={[
              "Analytics and reporting",
              "Advanced security and admin controls",
              "SAML single sign-on",
              "Custom roles and permissions",
              "Data loss prevention",
              "BYOK encryption",
              "Dedicated support team",
            ]}
          />
        </section>

        {/* ================= LOGO LOOP ================= */}
        <div className="pt-16 pb-8">
          <p className="text-center text-gray-600 text-lg mb-8 font-medium">
            Trusted by the most innovative companies in the world
          </p>

          <div className="relative h-[120px] overflow-hidden rounded-md ">
            <LogoLoop
              logos={techLogos}
              speed={120}
              direction="left"
              logoHeight={48}
              gap={48}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor="bg-[#f7f5f2]"
              ariaLabel="Technology partners"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

/* ================= PLAN CARD ================= */

function Plan({
  audience,
  name,
  desc,
  price,
  subPrice,
  button,
  features,
  filled,
  highlight,
}: any) {
  return (
    <div
      className={`relative bg-white rounded-lg p-7 flex flex-col border transition-all duration-300 ease-out
      hover:-translate-y-1 hover:shadow-xl
      ${
        highlight
          ? "border-black shadow-xl z-10"
          : "border-transparent hover:border-gray-300"
      }`}
    >
      {highlight && (
        <div className="absolute -top-7 left-0 w-full bg-[#222] text-white text-center text-xs font-bold py-1 rounded-t">
          Best value
        </div>
      )}

      <span className="text-xs text-gray-500 mb-2">{audience}</span>
      <h2 className="text-3xl font-medium mb-4">{name}</h2>

      <p className="text-sm text-gray-600 mb-8 min-h-[72px]">{desc}</p>

      <div className="text-3xl font-medium mb-1">{price}</div>

      {subPrice && (
        <span className="text-xs text-gray-500 mb-8 whitespace-pre-line">
          {subPrice}
        </span>
      )}

      <a
        className={`w-full text-center py-3 rounded-md text-sm font-medium mb-8 transition ${
          filled
            ? "bg-[#7b61c4] text-white hover:bg-[#654fa3]"
            : "border border-[#7b61c4] text-[#7b61c4] hover:bg-purple-50"
        }`}
      >
        {button}
      </a>

      <ul className="space-y-3 text-sm text-gray-700 mt-auto pt-6">
        {features.map((f: string, i: number) => (
          <li key={i} className="flex gap-2 leading-relaxed">
            <span className="text-gray-400">✓</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
