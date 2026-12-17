import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between gap-12 overflow-hidden bg-black px-6 py-10 text-white sm:p-16 lg:p-24">
      <Image
        src="/logo.png"
        alt="Loong.Academy logo"
        width={120}
        height={120}
        className="self-start"
      />

      <h1 className="w-full bg-gradient-radial from-[#A51C30] to-transparent py-10 text-center text-[clamp(1.5rem,7vw,3.75rem)] font-bold">
        Loong.Academy
      </h1>

      <div className="mb-32 grid text-center lg:mb-0 lg:w-full lg:max-w-6xl lg:grid-cols-3 lg:text-left">
        <a
          href="https://planmycourses.com"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-neutral-900 focus-visible:outline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className="mb-11 text-2xl font-semibold text-white">
            PlanMyCourses{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[50ch] text-sm text-gray-300">
            Your Ultimate Guide for Harvard Course Planning, AI-Powered Recommendations, and Peer Collaboration
          </p>
        </a>

        <div
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors"
        >
          <h2 className="mb-3 text-2xl font-semibold text-white">
            Networking Assistant
            <div>(Coming Soon)</div>
          </h2>
          <p className="m-0 max-w-[50ch] text-sm text-gray-300">
            AI agents recommend the best people to follow up with.
          </p>
        </div>

        <div
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors"
        >
          <h2 className="mb-3 text-2xl font-semibold text-white">
            AI Learning Assistant
            <div>(Coming Soon)</div>
          </h2>
          <p className="m-0 max-w-[50ch] text-sm text-gray-300">
            The AI tutor personalizes learning, combating the one-size-fits-all problem in education.
          </p>
        </div>
      </div>
    </main>
  );
}
