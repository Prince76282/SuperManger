export default function PlansPage() {
  return (
    <main className="font-sans text-[#111] bg-white">
      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-[#004B76] text-white px-6 py-20 text-center">
        <h1 className="text-2xl font-medium mb-16">
          Trusted by over 40 million people and 50,000 teams
        </h1>

        <div className="grid gap-10 max-w-[1200px] mx-auto md:grid-cols-3 text-left">
          <Testimonial
            avatar="https://i.pravatar.cc/150?img=5"
            company="go nimbly"
            quote="I trust how Superhuman designs the overall experience. It’s the speed, thoughtfulness, and quality that make it a no-brainer for high-performing teams."
            name="Jen Igartua"
            role="CEO, Go Nimbly"
          />

          <Testimonial
            avatar="https://i.pravatar.cc/150?img=11"
            company="_zapier"
            quote="Working with Grammarly and Coda is more than the technology. It’s about feeling like you have a trusted partner."
            name="Brandon Sammut"
            role="Chief People Officer, Zapier"
          />

          <Testimonial
            avatar="https://i.pravatar.cc/150?img=3"
            company="DISPEL"
            quote="Superhuman and Grammarly accelerate my communication while giving me confidence and control of my voice."
            name="Dean Macris"
            role="CISO, Dispel"
          />
        </div>
      </section>

      {/* ================= PLANS & FEATURES ================= */}
      <section className="px-6 py-20 max-w-[1200px] mx-auto">
        <h2 className="font-serif text-5xl font-medium mb-14">
          Plans and features
        </h2>

        {/* Header Row */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] border-b border-black pb-4 mb-2 text-sm font-bold">
          <div>Feature</div>
          <div className="text-center">Free</div>
          <div className="text-center">Pro</div>
          <div className="text-center">Business</div>
          <div className="text-center">Enterprise</div>
        </div>

        {/* ================= ACCORDION ================= */}

        <FeatureGroup title="Go (Beta)" open>
          <FeatureRow
            name="AI chat"
            free="Unlimited while in beta"
            pro="Unlimited"
            business="Unlimited"
            enterprise="Early access opens February 2026"
          />

          <FeatureRow
            name="Inline suggestions"
            free="✓"
            pro="✓"
            business="✓"
            enterprise="Early access opens February 2026"
          />

          <FeatureRow
            name="Connector and partner agents"
            free="Unlimited access while in beta"
            pro="Unlimited access while in beta"
            business="Unlimited access while in beta"
            enterprise="Early access opens February 2026"
          />
        </FeatureGroup>

        <FeatureGroup title="Grammarly">
          <div className="pl-3 text-sm text-gray-600">
            Grammarly feature details go here.
          </div>
        </FeatureGroup>

        <FeatureGroup title="Mail">
          <div className="pl-3 text-sm text-gray-600">
            Mail feature details go here.
          </div>
        </FeatureGroup>

        <FeatureGroup title="Coda">
          <div className="pl-3 text-sm text-gray-600">
            Coda feature details go here.
          </div>
        </FeatureGroup>

        <FeatureGroup title="Across the suite">
          <div className="pl-3 text-sm text-gray-600">
            Suite-wide features go here.
          </div>
        </FeatureGroup>
      </section>
    </main>
  );
}

/* ================= COMPONENTS ================= */

function Testimonial({ avatar, company, quote, name, role }: any) {
  return (
    <div>
      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-12 h-12 rounded-full bg-gray-300 bg-cover bg-center"
          style={{ backgroundImage: `url(${avatar})` }}
        />
        <div className="font-bold">{company}</div>
      </div>

      <p className="font-serif text-lg opacity-90 mb-6">“{quote}”</p>

      <div>
        <h4 className="font-bold text-sm">{name}</h4>
        <p className="text-xs opacity-80">{role}</p>
      </div>
    </div>
  );
}

function FeatureGroup({
  title,
  children,
  open,
}: {
  title: string;
  children: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details className="border-b border-gray-300" open={open}>
      <summary className="cursor-pointer list-none py-6 font-serif text-2xl flex justify-between items-center">
        {title}
        <span className="text-gray-500 text-sm">▼</span>
      </summary>

      <div className="pb-6 space-y-4">{children}</div>
    </details>
  );
}

function FeatureRow({ name, free, pro, business, enterprise }: any) {
  return (
    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] text-sm py-3 border-t border-gray-200">
      <div className="pl-3 flex items-center gap-2">
        {name}
        <span className="text-gray-400 cursor-help">?</span>
      </div>
      <div className="text-center">{free}</div>
      <div className="text-center">{pro}</div>
      <div className="text-center">{business}</div>
      <div className="text-center text-xs text-gray-500 leading-snug">
        {enterprise}
      </div>
    </div>
  );
}
