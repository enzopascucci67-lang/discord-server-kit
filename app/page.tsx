const gumroadLink = "https://getfit1.gumroad.com/l/discordtemp";

const includedItems = [
  {
    title: "Complete Channel Structure",
    description:
      "A refined layout that looks professional the moment you import it.",
  },
  {
    title: "Advanced Role System",
    description:
      "Owner, staff, and member tiers with permissions already mapped.",
  },
  {
    title: "Bot Setup Guide",
    description:
      "Clear steps for moderation, ticketing, and engagement automation.",
  },
  {
    title: "Monetization Framework",
    description:
      "VIP roles, premium channels, and upgrade paths built in.",
  },
  {
    title: "Onboarding System",
    description:
      "A guided flow that welcomes new members and sets expectations fast.",
  },
  {
    title: "Engagement Channels",
    description:
      "Layouts that keep members talking, returning, and contributing.",
  },
];

const audience = [
  "Existing Discord Server Owners",
  "New Server Founders",
  "Community Managers",
  "Gaming Community Leaders",
  "Competitive Team Operators",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(60%_40%_at_50%_0%,rgba(124,58,237,0.22),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(180deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:100%_48px]" />

        {/* HERO */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <div className="w-full max-w-5xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/70 font-mono">
              Premium Discord Server Kit
            </span>

            <h1 className="mt-8 text-4xl sm:text-5xl md:text-7xl font-semibold leading-tight">
              A Premium Discord Server, Engineered and Ready to Import
            </h1>

            <p className="mt-6 text-base sm:text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
              A refined, owner-first kit that delivers a polished structure,
              elegant roles, and a community that feels premium from day one.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4">
              <a
                href={gumroadLink}
                target="_blank"
                rel="noreferrer"
                className="bg-purple-600 hover:bg-purple-500 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-[0_20px_60px_-20px_rgba(124,58,237,0.6)]"
              >
                Get The Premium Kit
              </a>
              <p className="text-sm text-white/55">
                Instant access. One-time payment. Lifetime license.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 text-left">
              {[
                {
                  label: "30-minute launch",
                  detail: "Import, assign roles, and go live in one focused session.",
                },
                {
                  label: "Member-ready",
                  detail: "Onboarding and engagement flow built for retention.",
                },
                {
                  label: "Premium presence",
                  detail: "A refined structure that communicates authority instantly.",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/60 p-5"
                >
                  <p className="text-sm uppercase tracking-[0.18em] text-white/50 font-mono">
                    {item.label}
                  </p>
                  <p className="mt-3 text-base text-white/75">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="py-24 px-6 bg-zinc-950/80 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold">
              Most Discord Servers Look Messy and Forgettable
            </h2>
            <p className="mt-6 text-white/70 text-lg">
              Cluttered channels. Unclear roles. No onboarding. No engagement
              strategy. The result is a server that feels amateur and loses
              momentum fast.
            </p>
          </div>
        </section>

        {/* SOLUTION */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold">
              The Premium Shortcut for Server Owners Who Want It Done Right
            </h2>
            <p className="mt-6 text-white/70 text-lg">
              Skip the guesswork. Import a refined layout, apply a clear role
              hierarchy, and follow the bot guide to launch a server that feels
              premium immediately.
            </p>
          </div>
        </section>

        {/* WHAT'S INCLUDED */}
        <section className="py-24 px-6 bg-zinc-950/80">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-center">
              What's Included
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mt-16">
              {includedItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-black/60 p-6"
                >
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-white/70 mt-3">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO IT'S FOR */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold">
              Built for Discord Server Owners
            </h2>
            <div className="mt-10 grid gap-4 text-lg text-white/70">
              {audience.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-5 py-3"
                >
                  <span className="h-2 w-2 rounded-full bg-purple-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-24 px-6 bg-zinc-950/80 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold">One Premium Price</h2>
            <p className="mt-6 text-5xl md:text-6xl font-semibold">$29</p>
            <div className="mt-10">
              <a
                href={gumroadLink}
                target="_blank"
                rel="noreferrer"
                className="bg-purple-600 hover:bg-purple-500 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-[0_20px_60px_-20px_rgba(124,58,237,0.6)]"
              >
                Claim Instant Access
              </a>
            </div>
            <p className="mt-4 text-white/55">
              Lifetime access. Instant download. Free updates. No subscription.
            </p>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold">
              Stop Wasting Hours on a Server That Still Looks Average.
            </h2>
            <p className="mt-6 text-white/70 text-lg">
              Launch a premium community today and make it effortless for
              members to join, engage, and upgrade.
            </p>
            <div className="mt-10">
              <a
                href={gumroadLink}
                target="_blank"
                rel="noreferrer"
                className="bg-purple-600 hover:bg-purple-500 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-[0_20px_60px_-20px_rgba(124,58,237,0.6)]"
              >
                Get Premium Access
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
