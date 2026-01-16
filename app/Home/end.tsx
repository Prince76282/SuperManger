import Image from "next/image";

export default function SuperhumanSections() {
  return (
    <>
      {/* SECTION 1 */}
      <section className="bg-[#0b3d3b] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left visual */}
          <div className="relative h-[400px] w-full max-w-md mx-auto lg:mx-0 flex items-center justify-center">
            <div className="absolute left-0 top-10 w-64 h-80 bg-red-900/40 text-[10px] text-red-300/30 leading-tight p-2 -rotate-3 rounded-sm select-none">
              collaborative collaborative intelligence intelligence AI AI flow
              flow superhuman superhuman agents agents context context help
              help...
            </div>

            <div className="absolute top-0 right-10 w-64 h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 opacity-90 mix-blend-screen rounded-sm border border-white/20 shadow-lg z-10" />

            <div className="absolute top-16 right-16 w-56 h-40 bg-white/10 backdrop-blur-sm border border-white/30 p-4 z-20 shadow-xl">
              <p className="text-white/90 text-xs italic opacity-80">
                The flow became distinct... waiting for the signal...
              </p>
            </div>

            <div className="absolute bottom-[-20px] left-10 z-30">
              <Image
                src=""
                alt="Woman Profile"
                width={256}
                height={320}
                className="rounded-lg shadow-2xl brightness-75 contrast-125 grayscale-[30%]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 80%, transparent 100%)",
                }}
              />
            </div>
          </div>

          {/* Right text */}
          <div className="z-10">
            <h2 className="text-4xl md:text-5xl font-sans font-medium mb-8">
              Becoming Superhuman.
            </h2>

            <div className="font-serif text-lg md:text-xl text-gray-200 leading-relaxed space-y-6 max-w-lg font-light">
              <p>
                When AI works everywhere you work, it starts to change{" "}
                <span className="italic">how</span> you work.
              </p>
              <p>
                Before you know it, you have the time to be more creative,
                strategic, and impactful.
              </p>
            </div>

            <div className="mt-10">
              <button className="border border-white/80 rounded px-6 py-3 text-sm font-sans hover:bg-white hover:text-[#0b3d3b] transition">
                Read our announcement
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="relative bg-gradient-to-r from-[#fce7f3] via-[#e0e7ff] to-[#60a5fa] overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.15] flex flex-col justify-center text-blue-900 font-mono text-sm leading-loose select-none z-0">
          <div className="whitespace-nowrap">
            human: a suite that all-in-one workspace, Superhuman Go
          </div>
          <div className="whitespace-nowrap ml-10">
            learned to Grammarly because we made it our mission
          </div>
          <div className="whitespace-nowrap ml-20">
            collaborative intelligence... flow state...
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-pink-100/40 to-transparent z-0" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 z-10 flex flex-col md:flex-row items-end md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-6xl font-sans font-medium text-[#1a0b10] leading-[1.1] tracking-tight">
              AI that works <br />
              everywhere <br />
              you work
            </h2>
          </div>

          <button className="bg-white text-black font-sans font-medium px-6 py-3 rounded shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition">
            Get Superhuman
          </button>
        </div>
      </section>
    </>
  );
}
