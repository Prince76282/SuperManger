export default function ContactPage() {
  return (
    <main className="font-sans text-[#1a1a1a] leading-relaxed">
      {/* ================= HERO / CONTACT ================= */}
      <section className="bg-[#EBE5FF] min-h-screen px-5 flex flex-col justify-center text-center">
        <h1 className="font-serif text-5xl font-medium mb-4">Get in touch</h1>

        <p className="text-sm text-gray-600 max-w-[600px] mx-auto mb-16">
          Looking for help or information on Mail, Grammarly, Coda, or Go?
          Here's how to reach out.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[1100px] mx-auto text-left">
          {/* SALES */}
          <ContactCard
            title="Sales"
            desc="Register for early access to the Superhuman suite for Enterprise"
            links={["Request early access"]}
          />

          {/* SUPPORT */}
          <ContactCard
            title="Help & Support"
            desc="Questions about Superhuman's products? Our support team has answers."
            links={["Contact Support"]}
          />

          {/* PRESS */}
          <ContactCard
            title="Press"
            desc="Looking for a quote, interview, or more info? Reach out, we're happy to help."
            links={["press@superhuman.com", "Media assets"]}
            globe
          />
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white px-5 py-20">
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-serif text-4xl text-center font-medium mb-14">
            Frequently asked questions
          </h2>

          <FAQ
            q="What is Superhuman?"
            a="Superhuman is the fastest email experience ever made."
          />
          <FAQ
            q="Which products are part of Superhuman?"
            a="Currently, our flagship product is Superhuman for Email."
          />
          <FAQ
            q="How do I know which product to contact for help?"
            a="You can reach out to our general support line and we will direct you."
          />
          <FAQ
            q="Are Grammarly, Coda, and Superhuman still available separately?"
            a="Yes, all products operate independently."
          />
          <FAQ
            q="Do I need separate accounts for each product?"
            a="It depends on your enterprise setup. Please contact sales."
          />
          <FAQ
            q="Where can I find your media kit or brand assets?"
            a='Check the "Media assets" link in the section above.'
          />
          <FAQ
            q="Where can I read the Terms of Service and Privacy Policy?"
            a="Links can be found in the footer of our website."
          />
        </div>
      </section>
    </main>
  );
}

/* ================= CONTACT CARD ================= */

function ContactCard({
  title,
  desc,
  links,
  globe,
}: {
  title: string;
  desc: string;
  links: string[];
  globe?: boolean;
}) {
  return (
    <div className="p-2">
      <div className="w-[50px] h-[50px] bg-white rounded-xl flex items-center justify-center mb-5 shadow-sm">
        {globe ? (
          <svg
            className="w-5 h-5 text-[#6B37E8]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" />
          </svg>
        ) : (
          <svg
            className="w-5 h-5 text-[#6B37E8]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
            <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        )}
      </div>

      <h2 className="text-2xl font-medium mb-4">{title}</h2>
      <p className="text-sm text-gray-600 mb-5 min-h-[45px]">{desc}</p>

      <div className="flex flex-col gap-2">
        {links.map((link, i) => (
          <a
            key={i}
            href="#"
            className="inline-flex items-center gap-2 font-semibold text-sm hover:opacity-80"
          >
            <svg
              className="w-4 h-4 text-[#6B37E8]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.293 15.707a1 1 0 010-1.414L13.586 11H3a1 1 0 110-2h10.586l-3.293-3.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" />
            </svg>
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ================= FAQ ================= */

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <details className="border border-gray-300 rounded-lg mb-3 overflow-hidden transition hover:border-gray-400">
      <summary className="px-6 py-5 cursor-pointer text-sm font-medium text-gray-700 flex justify-between items-center list-none">
        {q}
        <span className="text-gray-400">▼</span>
      </summary>
      <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">{a}</div>
    </details>
  );
}
