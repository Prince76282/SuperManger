export default function EnterprisePartTwoColorful() {
  return (
    <main>
      {/* ================= TRUST ================= */}
      <section className="relative py-24 bg-gradient-to-br from-[#1b0f3a] via-[#221245] to-[#2f1b6a] text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">
            Experience in building trust
          </h2>

          <p className="max-w-3xl mx-auto text-indigo-200 leading-relaxed mb-14">
            Enterprise-grade security, privacy, and compliance — built into
            everything we ship.
          </p>

          {/* Security Table */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-4 px-6 py-4 bg-white/10 text-sm font-semibold">
              <div />
              <div className="text-center text-indigo-200">Grammarly</div>
              <div className="text-center text-indigo-200">Coda</div>
              <div className="text-center text-indigo-200">Mail</div>
            </div>

            <SecurityRow label="GDPR (Law)" g c m />
            <SecurityRow label="SOC 2" g c m />
            <SecurityRow label="SOC 2 (Type 2)" g c m />
            <SecurityRow label="ISO 27001" g c />
            <SecurityRow label="PCI DSS" g c />
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 bg-gradient-to-b from-[#f3f0fa] to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-4xl font-semibold mb-20">
            Why enterprises love Superhuman
          </h2>

          <div className="grid md:grid-cols-2 gap-20">
            <Testimonial
              brand="_zapier"
              brandColor="text-[#FF4F00]"
              quote="It’s about feeling like you have a trusted partner — not just a tool."
              author="Brandon Sammuels"
              role="Chief People Officer · Zapier"
              avatar="BS"
              avatarBg="bg-[#FF4F00]"
            />

            <Testimonial
              brand="Brex"
              brandColor="text-black font-serif tracking-tight"
              quote="Superhuman for email is the best tool for the job in an over-complicated world."
              author="Ben Terrill"
              role="Senior Director, Customer Success · Brex"
              avatar="BT"
              avatarBg="bg-gradient-to-br from-gray-800 to-black"
            />
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-center text-4xl font-semibold mb-14">
            Frequently asked questions
          </h2>

          <div className="space-y-4">
            <FAQ q="What is included in Superhuman Enterprise?" />
            <FAQ q="Is Superhuman Enterprise secure?" />
            <FAQ q="Does it support Single Sign-On (SSO)?" />
            <FAQ q="Where is data stored?" />
            <FAQ q="Can it integrate with our tools?" />
            <FAQ q="How does enterprise pricing work?" />
          </div>
        </div>
      </section>
    </main>
  );
}

/* ================= COMPONENTS ================= */

function SecurityRow({ label, g, c, m }: any) {
  return (
    <div className="grid grid-cols-4 items-center px-6 py-4 border-t border-white/10 text-sm hover:bg-white/5 transition">
      <div className="text-indigo-100">{label}</div>
      <Check active={g} />
      <Check active={c} />
      <Check active={m} />
    </div>
  );
}

function Check({ active }: { active?: boolean }) {
  return (
    <div className="flex justify-center">
      {active ? (
        <span className="h-6 w-6 rounded-full bg-emerald-500/90 text-white flex items-center justify-center text-xs shadow-md">
          ✓
        </span>
      ) : (
        <span className="h-[2px] w-3 bg-white/40" />
      )}
    </div>
  );
}

function Testimonial({
  brand,
  brandColor,
  quote,
  author,
  role,
  avatar,
  avatarBg,
}: any) {
  return (
    <div className="relative">
      <div className={`text-2xl font-black mb-6 ${brandColor}`}>{brand}</div>

      <p className="font-serif text-lg text-gray-700 leading-relaxed mb-10">
        “{quote}”
      </p>

      <div className="flex items-center gap-4">
        <div
          className={`h-12 w-12 rounded-full flex items-center justify-center text-white font-semibold ${avatarBg}`}
        >
          {avatar}
        </div>
        <div>
          <div className="font-medium">{author}</div>
          <div className="text-sm text-gray-600">{role}</div>
        </div>
      </div>
    </div>
  );
}

function FAQ({ q }: { q: string }) {
  return (
    <details className="group rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition">
      <summary className="cursor-pointer px-6 py-5 flex justify-between items-center font-medium">
        {q}
        <span className="text-xl text-indigo-500 group-open:hidden">+</span>
        <span className="text-xl text-indigo-500 hidden group-open:block">
          −
        </span>
      </summary>
      <div className="px-6 pb-5 pt-2 text-gray-600 text-sm border-t">
        This answer can be customized per enterprise requirement.
      </div>
    </details>
  );
}
